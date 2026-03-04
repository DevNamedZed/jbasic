// QBRuntime — standalone runtime for compiled QBasic programs.
// Provides all built-in functions, I/O, and QBasic semantics
// that compiled JS code calls into.

export interface QBRuntimeIO {
    screen?(mode: number): void;
    color?(fg: number, bg?: number): void;
    locate?(row: number, col: number): void;
    pset?(x: number, y: number, c: number): void;
    line?(x1: number, y1: number, x2: number, y2: number, c: number, style?: string): void;
    circle?(x: number, y: number, r: number, c: number, start?: number, end?: number, aspect?: number): void;
    paint?(x: number, y: number, c: number, borderColor?: number): void;
    palette?(attr: number, c: number): void;
    getSprite?(x1: number, y1: number, x2: number, y2: number): number[];
    putSprite?(x: number, y: number, data: number[], action: string): void;
    sound?(freq: number, duration: number): void;
    play?(cmd: string): void;
    beep?(): void;
    draw?(cmd: string): void;
    inkey?(): string;
    point?(x: number, y: number): number;
    viewPrint?(top?: number, bottom?: number): void;
    width?(cols: number, rows?: number): void;
    window?(x1: number, y1: number, x2: number, y2: number): void;
    preset?(x: number, y: number, c?: number): void;
    screenRead?(row: number, col: number): number;
    cls?(mode?: number): void;
}

interface FileChannel {
    filename: string;
    mode: string;
    data: string;
    position: number;
    recordLength: number;
    binaryData: Uint8Array;
    fields: { width: number; varName: string }[];
}

interface TypeDef {
    name: string;
    fields: { name: string; typeName: string }[];
}

export class QBRuntime {
    // Variables & arrays
    vars: Record<string, number | string> = {};
    arrays: Record<string, { data: (number | string)[]; dimensions: number[]; lowerBounds: number[] }> = {};
    optionBase = 0;

    // DATA/READ
    private dataValues: (string | number)[] = [];
    private dataPointer = 0;

    // GOSUB stack
    private gosubStack: number[] = [];

    // DEF FN storage
    private defFns: Record<string, (...args: number[]) => number> = {};

    // Error handling
    errCode = 0;
    errLine = 0;

    // Cursor tracking
    cursorRow = 1;
    cursorCol = 1;

    // RNG
    private rngSeed = 0;
    private rngInitialized = false;

    // I/O callbacks
    private printFn: (text: string) => void;
    private inputFn: (prompt: string) => Promise<string>;
    private clsFn: () => void;
    private io: QBRuntimeIO;

    // TYPE registry
    private types: Record<string, TypeDef> = {};

    // File I/O
    virtualFiles: Map<string, string> = new Map();
    private channels: Map<number, FileChannel> = new Map();
    private nextFreeFile = 1;

    // Scoping
    private scopeStack: Map<string, number | string>[] = [];
    private sharedVars: Set<string> = new Set();
    private dimSharedVars: Set<string> = new Set();

    // STATIC variables (scopeKey → variable map)
    private staticVars: Map<string, Map<string, number | string>> = new Map();

    // $DYNAMIC / $STATIC array allocation mode
    private arrayAllocMode: 'static' | 'dynamic' = 'dynamic';
    private dynamicArrays: Set<string> = new Set();

    // WINDOW coordinate mapping
    private windowCoords: { x1: number; y1: number; x2: number; y2: number } | null = null;
    private screenWidth = 640;
    private screenHeight = 400;

    // Event handlers
    private timerHandler: { interval: number; target: string; lastFired: number } | null = null;
    private timerEnabled = false;
    private keyHandlers: Map<number, { target: string }> = new Map();
    private keyEnabled = false;

    constructor(
        printFn?: (text: string) => void,
        inputFn?: (prompt: string) => Promise<string>,
        clsFn?: () => void,
        io?: QBRuntimeIO,
    ) {
        this.printFn = printFn ?? ((text) => process.stdout.write(text));
        this.inputFn = inputFn ?? (async (prompt) => {
            this.printFn(prompt);
            const readline = require('readline');
            const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
            return new Promise<string>((resolve) => {
                rl.question('', (answer: string) => { rl.close(); resolve(answer); });
            });
        });
        this.clsFn = clsFn ?? (() => { this.printFn('\x1Bc'); });
        this.io = io ?? {};
    }

    // ── I/O ──────────────────────────────────────────────────

    print(text: string): void {
        this.printFn(text);
        // Track cursor position
        for (const ch of text) {
            if (ch === '\n') {
                this.cursorRow++;
                this.cursorCol = 1;
            } else {
                this.cursorCol++;
            }
        }
    }

    async input(prompt: string, suppressQuestion: boolean = false): Promise<string> {
        const fullPrompt = prompt + (suppressQuestion ? '' : '? ');
        return this.inputFn(fullPrompt);
    }

    cls(mode?: number): void {
        if (this.io?.cls) {
            this.io.cls(mode);
        } else {
            this.clsFn();
        }
        if (mode !== 1) {
            this.cursorRow = 1;
            this.cursorCol = 1;
        }
    }

    // ── Variable Access ──────────────────────────────────────

    getVar(name: string): number | string {
        const key = name.toUpperCase();
        if (this.scopeStack.length > 0) {
            // SHARED bypass — go straight to global
            if (this.sharedVars.has(key) || this.dimSharedVars.has(key)) {
                return key in this.vars ? this.vars[key] : (key.endsWith('$') ? '' : 0);
            }
            // Check local scope
            const local = this.scopeStack[this.scopeStack.length - 1];
            if (local.has(key)) return local.get(key)!;
            // Fall through to global for compound keys (TYPE.FIELD) and unknown vars
        }
        if (key in this.vars) return this.vars[key];
        return key.endsWith('$') ? '' : 0;
    }

    setVar(name: string, value: number | string): void {
        const key = name.toUpperCase();
        if (this.scopeStack.length > 0) {
            // SHARED bypass — write to global
            if (this.sharedVars.has(key) || this.dimSharedVars.has(key)) {
                this.vars[key] = value;
                return;
            }
            // Write to local scope
            this.scopeStack[this.scopeStack.length - 1].set(key, value);
            return;
        }
        this.vars[key] = value;
    }

    // ── Array Operations ─────────────────────────────────────

    dimArray(name: string, dimensions: number[], lowerBounds?: number[]): void {
        const upper = name.toUpperCase();
        const lb = lowerBounds ?? dimensions.map(() => this.optionBase);
        const totalSize = dimensions.reduce((a, b) => a * b, 1);
        const defaultVal = upper.endsWith('$') ? '' : 0;
        this.arrays[upper] = {
            data: new Array(totalSize).fill(defaultVal),
            dimensions,
            lowerBounds: lb,
        };
        if (this.arrayAllocMode === 'dynamic') {
            this.dynamicArrays.add(upper);
        }
    }

    private computeArrayIndex(name: string, indices: number[]): number {
        const upper = name.toUpperCase();
        let arr = this.arrays[upper];
        if (!arr) {
            // Auto-dimension
            const dims = indices.map(i => Math.max(i + 1, 11));
            this.dimArray(upper, dims);
            arr = this.arrays[upper];
        }
        let index = 0;
        let multiplier = 1;
        for (let i = arr.dimensions.length - 1; i >= 0; i--) {
            const idx = indices[i] - arr.lowerBounds[i];
            if (idx < 0 || idx >= arr.dimensions[i]) {
                throw new Error('Subscript out of range');
            }
            index += idx * multiplier;
            multiplier *= arr.dimensions[i];
        }
        return index;
    }

    getArray(name: string, indices: number[]): number | string {
        const upper = name.toUpperCase();
        const idx = this.computeArrayIndex(upper, indices);
        return this.arrays[upper].data[idx];
    }

    setArray(name: string, indices: number[], value: number | string): void {
        const upper = name.toUpperCase();
        const idx = this.computeArrayIndex(upper, indices);
        this.arrays[upper].data[idx] = value;
    }

    eraseArray(name: string): void {
        const upper = name.toUpperCase();
        if (this.dynamicArrays.has(upper)) {
            // Dynamic array: delete entirely
            delete this.arrays[upper];
            this.dynamicArrays.delete(upper);
        } else {
            // Static array: zero/empty all elements but keep structure
            const arr = this.arrays[upper];
            if (arr) {
                const isString = upper.endsWith('$');
                arr.data.fill(isString ? '' : 0);
            }
        }
    }

    setAllocMode(mode: 'static' | 'dynamic'): void {
        this.arrayAllocMode = mode;
    }

    lbound(name: string, dim: number = 1): number {
        const arr = this.arrays[name.toUpperCase()];
        if (!arr) return this.optionBase;
        return arr.lowerBounds[dim - 1] ?? this.optionBase;
    }

    ubound(name: string, dim: number = 1): number {
        const arr = this.arrays[name.toUpperCase()];
        if (!arr) return 0;
        return arr.lowerBounds[dim - 1] + arr.dimensions[dim - 1] - 1;
    }

    // ── DATA/READ ────────────────────────────────────────────

    setData(values: (string | number)[]): void {
        this.dataValues = values;
        this.dataPointer = 0;
    }

    read(): string | number {
        if (this.dataPointer >= this.dataValues.length) {
            throw new Error('Out of DATA');
        }
        return this.dataValues[this.dataPointer++];
    }

    restore(): void {
        this.dataPointer = 0;
    }

    // ── DEF FN ───────────────────────────────────────────────

    defFn(name: string, fn: (...args: number[]) => number): void {
        this.defFns[name.toUpperCase()] = fn;
    }

    callDefFn(name: string, ...args: number[]): number {
        const fn = this.defFns[name.toUpperCase()];
        if (!fn) throw new Error(`Undefined function: ${name}`);
        return fn(...args);
    }

    // ── String Functions ─────────────────────────────────────

    len(s: string): number { return s.length; }
    left$(s: string, n: number): string { return s.substring(0, n); }
    right$(s: string, n: number): string { return s.substring(s.length - n); }
    mid$(s: string, start: number, length?: number): string {
        if (length === undefined) return s.substring(start - 1);
        return s.substring(start - 1, start - 1 + length);
    }
    midAssign(varName: string, start: number, length: number, replacement: string): void {
        const s = String(this.getVar(varName));
        const before = s.substring(0, start - 1);
        const after = s.substring(start - 1 + length);
        const rep = replacement.substring(0, length);
        this.setVar(varName, before + rep + after);
    }
    ucase$(s: string): string { return s.toUpperCase(); }
    lcase$(s: string): string { return s.toLowerCase(); }
    chr$(n: number): string { return String.fromCharCode(n); }
    asc(s: string): number { return s.charCodeAt(0); }
    str$(n: number): string { return n >= 0 ? ' ' + String(n) : String(n); }
    val(s: string): number { const n = parseFloat(s.trim()); return isNaN(n) ? 0 : n; }
    instr(startOrStr: number | string, strOrSearch: string, search?: string): number {
        let start: number, str: string, srch: string;
        if (search !== undefined) {
            start = startOrStr as number;
            str = strOrSearch;
            srch = search;
        } else {
            start = 1;
            str = startOrStr as string;
            srch = strOrSearch;
        }
        const idx = str.indexOf(srch, start - 1);
        return idx === -1 ? 0 : idx + 1;
    }
    ltrim$(s: string): string { return s.replace(/^ +/, ''); }
    rtrim$(s: string): string { return s.replace(/ +$/, ''); }
    string$(n: number, charOrCode: string | number): string {
        const ch = typeof charOrCode === 'number' ? String.fromCharCode(charOrCode) : charOrCode[0];
        return ch.repeat(n);
    }
    space$(n: number): string { return ' '.repeat(Math.max(0, n)); }
    hex$(n: number): string { return Math.trunc(n).toString(16).toUpperCase(); }
    oct$(n: number): string { return Math.trunc(n).toString(8); }

    // ── Math Functions ───────────────────────────────────────

    abs(n: number): number { return Math.abs(n); }
    int(n: number): number { return Math.floor(n); }
    fix(n: number): number { return Math.trunc(n); }
    sgn(n: number): number { return n > 0 ? 1 : n < 0 ? -1 : 0; }
    sqr(n: number): number { return Math.sqrt(n); }
    sin(n: number): number { return Math.sin(n); }
    cos(n: number): number { return Math.cos(n); }
    tan(n: number): number { return Math.tan(n); }
    atn(n: number): number { return Math.atan(n); }
    log(n: number): number { return Math.log(n); }
    exp(n: number): number { return Math.exp(n); }
    cint(n: number): number { return Math.round(n); }
    clng(n: number): number { return Math.round(n); }
    csng(n: number): number { return n; }
    cdbl(n: number): number { return n; }

    rnd(n?: number): number {
        if (!this.rngInitialized) {
            this.rngSeed = Date.now() & 0x7fffffff;
            this.rngInitialized = true;
        }
        if (n !== undefined && n === 0) {
            // Return the last random number
        }
        // LCG
        this.rngSeed = (this.rngSeed * 1103515245 + 12345) & 0x7fffffff;
        return this.rngSeed / 0x80000000;
    }

    randomize(seed?: number): void {
        if (seed !== undefined) {
            this.rngSeed = seed & 0x7fffffff;
        } else {
            this.rngSeed = Date.now() & 0x7fffffff;
        }
        this.rngInitialized = true;
    }

    peek(address: number): number { return 0; }

    timer(): number {
        const now = new Date();
        return now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds() + now.getMilliseconds() / 1000;
    }

    date$(): string {
        const d = new Date();
        const mm = String(d.getMonth() + 1).padStart(2, '0');
        const dd = String(d.getDate()).padStart(2, '0');
        const yyyy = d.getFullYear();
        return `${mm}-${dd}-${yyyy}`;
    }

    time$(): string {
        const d = new Date();
        return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}`;
    }

    // ── Bitwise operators ────────────────────────────────────

    bitwiseAnd(a: number, b: number): number { return Math.trunc(a) & Math.trunc(b); }
    bitwiseOr(a: number, b: number): number { return Math.trunc(a) | Math.trunc(b); }
    bitwiseXor(a: number, b: number): number { return Math.trunc(a) ^ Math.trunc(b); }
    bitwiseNot(a: number): number { return ~Math.trunc(a); }
    bitwiseEqv(a: number, b: number): number { return ~(Math.trunc(a) ^ Math.trunc(b)); }
    bitwiseImp(a: number, b: number): number { return (~Math.trunc(a)) | Math.trunc(b); }

    // ── PRINT formatting ─────────────────────────────────────

    formatNumber(n: number): string {
        if (n >= 0) return ' ' + String(n) + ' ';
        return String(n) + ' ';
    }

    printTab(col: number): string {
        const spaces = Math.max(0, col - this.cursorCol);
        return ' '.repeat(spaces);
    }

    printSpc(n: number): string {
        return ' '.repeat(Math.max(0, n));
    }

    printCommaTab(): string {
        const zone = 14;
        const col = ((this.cursorCol - 1) % zone);
        return ' '.repeat(zone - col);
    }

    // ── SWAP ─────────────────────────────────────────────────

    swap(a: string, b: string): void {
        const av = this.getVar(a);
        const bv = this.getVar(b);
        this.setVar(a, bv);
        this.setVar(b, av);
    }

    // ── Sleep ────────────────────────────────────────────────

    async sleep(seconds: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, seconds * 1000));
    }

    // ── Event handlers ──────────────────────────────────────

    onTimerSet(interval: number, target: string): void {
        this.timerHandler = { interval, target, lastFired: this.timer() };
    }

    onKeySet(keyNum: number, target: string): void {
        this.keyHandlers.set(keyNum, { target });
    }

    timerOn(): void { this.timerEnabled = true; }
    timerOff(): void { this.timerEnabled = false; }
    timerStop(): void { this.timerEnabled = false; }
    keyOn(): void { this.keyEnabled = true; }
    keyOff(): void { this.keyEnabled = false; }
    keyStop(): void { this.keyEnabled = false; }

    checkTimerEvent(): string | null {
        if (!this.timerEnabled || !this.timerHandler) return null;
        const now = this.timer();
        if (now - this.timerHandler.lastFired >= this.timerHandler.interval) {
            this.timerHandler.lastFired = now;
            return this.timerHandler.target;
        }
        return null;
    }

    // ── Misc ─────────────────────────────────────────────────

    csrlin(): number { return this.cursorRow; }
    pos(n: number): number { return this.cursorCol; }

    clearAll(): void {
        this.vars = {};
        this.arrays = {};
        this.dataPointer = 0;
        this.defFns = {};
        this.cursorRow = 1;
        this.cursorCol = 1;
    }

    // ── Scoping ────────────────────────────────────────────

    pushScope(): void {
        this.scopeStack.push(new Map());
        this.sharedVars.clear();
    }

    popScope(writebacks?: ({ param: string; caller: string } | null)[]): void {
        const scope = this.scopeStack[this.scopeStack.length - 1];
        // Collect writeback values from local scope before popping
        const wbValues: { caller: string; value: number | string }[] = [];
        if (writebacks && scope) {
            for (const wb of writebacks) {
                if (!wb) continue;
                const key = wb.param.toUpperCase();
                const val = scope.has(key) ? scope.get(key)! : (key.endsWith('$') ? '' : 0);
                wbValues.push({ caller: wb.caller, value: val });
            }
        }
        this.scopeStack.pop();
        this.sharedVars.clear();
        // Write back to the (now current) scope
        for (const { caller, value } of wbValues) {
            this.setVar(caller, value);
        }
    }

    addShared(name: string): void {
        this.sharedVars.add(name.toUpperCase());
    }

    addDimShared(name: string): void {
        this.dimSharedVars.add(name.toUpperCase());
    }

    // ── STATIC variables ──────────────────────────────────

    declareStatic(scopeKey: string, varName: string): void {
        const sk = scopeKey.toUpperCase();
        const vk = varName.toUpperCase();
        if (!this.staticVars.has(sk)) this.staticVars.set(sk, new Map());
        const statics = this.staticVars.get(sk)!;
        if (!statics.has(vk)) {
            statics.set(vk, vk.endsWith('$') ? '' : 0);
        }
        // Also set in current local scope
        if (this.scopeStack.length > 0) {
            const local = this.scopeStack[this.scopeStack.length - 1];
            if (!local.has(vk)) local.set(vk, statics.get(vk)!);
        }
    }

    loadStatics(scopeKey: string): void {
        const statics = this.staticVars.get(scopeKey.toUpperCase());
        if (!statics || this.scopeStack.length === 0) return;
        const local = this.scopeStack[this.scopeStack.length - 1];
        for (const [k, v] of statics) {
            local.set(k, v);
        }
    }

    saveStatics(scopeKey: string): void {
        const statics = this.staticVars.get(scopeKey.toUpperCase());
        if (!statics || this.scopeStack.length === 0) return;
        const local = this.scopeStack[this.scopeStack.length - 1];
        for (const k of statics.keys()) {
            if (local.has(k)) statics.set(k, local.get(k)!);
        }
    }

    // ── Array aliasing (pass-by-ref) ──────────────────────

    aliasArray(fromName: string, toName: string): void {
        const from = fromName.toUpperCase();
        const to = toName.toUpperCase();
        if (from === to) return;
        // Alias plain array
        if (this.arrays[from]) {
            this.arrays[to] = this.arrays[from];
        }
        // Alias compound TYPE arrays (FROM.FIELD → TO.FIELD)
        const prefix = from + '.';
        for (const key of Object.keys(this.arrays)) {
            if (key.startsWith(prefix)) {
                this.arrays[to + '.' + key.substring(prefix.length)] = this.arrays[key];
            }
        }
    }

    removeAlias(name: string): void {
        const upper = name.toUpperCase();
        delete this.arrays[upper];
        // Remove compound aliases
        const prefix = upper + '.';
        for (const key of Object.keys(this.arrays)) {
            if (key.startsWith(prefix)) delete this.arrays[key];
        }
    }

    // ── Graphics/Audio/Keyboard forwarding ─────────────────

    screen(mode: number): void {
        // Update screen dimensions based on mode
        const modeDims: Record<number, [number, number]> = {
            0: [640, 400], 1: [320, 200], 2: [640, 200], 7: [320, 200],
            9: [640, 350], 12: [640, 480], 13: [320, 200],
        };
        const dims = modeDims[mode];
        if (dims) { this.screenWidth = dims[0]; this.screenHeight = dims[1]; }
        this.windowCoords = null;
        this.io.screen?.(mode);
    }
    color(fg: number, bg?: number): void { this.io.color?.(fg, bg); }
    locate(row: number, col?: number): void {
        if (row !== undefined && row !== 0) this.cursorRow = row;
        if (col !== undefined && col !== 0) this.cursorCol = col;
        this.io.locate?.(this.cursorRow, this.cursorCol);
    }
    pset(x: number, y: number, c: number): void { this.io.pset?.(this.mapX(x), this.mapY(y), c); }
    preset(x: number, y: number, c?: number): void { this.io.preset?.(this.mapX(x), this.mapY(y), c); }
    lineDraw(x1: number, y1: number, x2: number, y2: number, c: number, style?: string): void {
        this.io.line?.(this.mapX(x1), this.mapY(y1), this.mapX(x2), this.mapY(y2), c, style);
    }
    circleDraw(x: number, y: number, r: number, c: number, start?: number, end?: number, aspect?: number): void {
        const mr = this.windowCoords
            ? Math.abs(r / (this.windowCoords.x2 - this.windowCoords.x1) * this.screenWidth)
            : r;
        this.io.circle?.(this.mapX(x), this.mapY(y), mr, c, start, end, aspect);
    }
    paintFill(x: number, y: number, c: number, borderColor?: number): void {
        this.io.paint?.(this.mapX(x), this.mapY(y), c, borderColor);
    }
    paletteSetting(attr: number, c: number): void { this.io.palette?.(attr, c); }
    getSpriteData(x1: number, y1: number, x2: number, y2: number): number[] {
        return this.io.getSprite?.(x1, y1, x2, y2) ?? [];
    }
    putSpriteData(x: number, y: number, data: number[], action: string): void {
        this.io.putSprite?.(x, y, data, action);
    }
    soundPlay(freq: number, duration: number): void { this.io.sound?.(freq, duration); }
    playMusic(cmd: string): void { this.io.play?.(cmd); }
    beepSound(): void { this.io.beep?.(); }
    drawCmd(cmd: string): void { this.io.draw?.(cmd); }
    inkeyRead(): string { return this.io.inkey?.() ?? ''; }
    pointRead(x: number, y: number): number { return this.io.point?.(x, y) ?? 0; }
    screenRead(row: number, col: number): number { return this.io.screenRead?.(row, col) ?? 32; }
    viewPrintCmd(top?: number, bottom?: number): void { this.io.viewPrint?.(top, bottom); }
    widthCmd(cols: number, rows?: number): void { this.io.width?.(cols, rows); }
    windowCmd(x1: number, y1: number, x2: number, y2: number): void {
        this.windowCoords = { x1, y1, x2, y2 };
        this.io.window?.(x1, y1, x2, y2);
    }

    // ── WINDOW coordinate mapping ─────────────────────────────

    private mapX(x: number): number {
        if (!this.windowCoords) return x;
        const { x1, x2 } = this.windowCoords;
        return Math.round((x - x1) / (x2 - x1) * (this.screenWidth - 1));
    }

    private mapY(y: number): number {
        if (!this.windowCoords) return y;
        const { y1, y2 } = this.windowCoords;
        // Y is inverted: logical y1 (bottom) → physical bottom, y2 (top) → physical top
        return Math.round((1 - (y - y1) / (y2 - y1)) * (this.screenHeight - 1));
    }

    // ── TYPE support ─────────────────────────────────────────

    registerType(name: string, fields: { name: string; typeName: string }[]): void {
        this.types[name.toUpperCase()] = { name: name.toUpperCase(), fields };
    }

    dimTypeVar(name: string, typeName: string): void {
        const upper = name.toUpperCase();
        const td = this.types[typeName.toUpperCase()];
        if (!td) throw new Error(`Type not defined: ${typeName}`);
        for (const f of td.fields) {
            const key = upper + '.' + f.name.toUpperCase();
            this.vars[key] = f.typeName.toUpperCase() === 'STRING' ? '' : 0;
        }
    }

    dimTypeArray(name: string, typeName: string, dimensions: number[], lowerBounds?: number[]): void {
        const upper = name.toUpperCase();
        const td = this.types[typeName.toUpperCase()];
        if (!td) throw new Error(`Type not defined: ${typeName}`);
        // Create a compound field array for each field in the type
        for (const f of td.fields) {
            const key = upper + '.' + f.name.toUpperCase();
            const defaultVal = f.typeName.toUpperCase() === 'STRING' ? '' : 0;
            const lb = lowerBounds ?? dimensions.map(() => this.optionBase);
            const totalSize = dimensions.reduce((a, b) => a * b, 1);
            this.arrays[key] = {
                data: new Array(totalSize).fill(defaultVal),
                dimensions,
                lowerBounds: lb,
            };
        }
    }

    // ── File I/O ─────────────────────────────────────────────

    setVirtualFile(name: string, content: string): void {
        this.virtualFiles.set(name.toUpperCase(), content);
    }

    getVirtualFile(name: string): string | undefined {
        return this.virtualFiles.get(name.toUpperCase());
    }

    openFile(filename: string, mode: string, channel: number, recordLength?: number): void {
        const upper = filename.toUpperCase();
        const m = mode.toUpperCase();
        let data = '';
        if (m === 'INPUT') {
            data = this.virtualFiles.get(upper) ?? '';
        } else if (m === 'APPEND') {
            data = this.virtualFiles.get(upper) ?? '';
        }
        const ch: FileChannel = {
            filename: upper, mode: m, data, position: m === 'APPEND' ? data.length : 0,
            recordLength: recordLength ?? 128,
            binaryData: new Uint8Array(0),
            fields: [],
        };
        if (m === 'RANDOM' || m === 'BINARY') {
            const existing = this.virtualFiles.get(upper);
            if (existing !== undefined) {
                const encoder = new TextEncoder();
                ch.binaryData = encoder.encode(existing);
            }
        }
        this.channels.set(channel, ch);
        if (m === 'OUTPUT') {
            this.virtualFiles.set(upper, '');
        }
    }

    closeFile(channel?: number): void {
        if (channel !== undefined) {
            const ch = this.channels.get(channel);
            if (ch) this.flushChannel(ch);
            this.channels.delete(channel);
        } else {
            for (const [, ch] of this.channels) this.flushChannel(ch);
            this.channels.clear();
        }
    }

    private flushChannel(ch: FileChannel): void {
        if (ch.mode === 'OUTPUT' || ch.mode === 'APPEND') {
            this.virtualFiles.set(ch.filename, ch.data);
        } else if (ch.mode === 'RANDOM' || ch.mode === 'BINARY') {
            const decoder = new TextDecoder();
            this.virtualFiles.set(ch.filename, decoder.decode(ch.binaryData));
        }
    }

    printFile(channel: number, text: string): void {
        const ch = this.channels.get(channel);
        if (!ch) throw new Error(`File not open: #${channel}`);
        ch.data += text;
        ch.position += text.length;
    }

    writeFile(channel: number, values: (string | number)[]): void {
        const parts = values.map(v => typeof v === 'string' ? '"' + v + '"' : String(v));
        this.printFile(channel, parts.join(',') + '\n');
    }

    inputFile(channel: number): string {
        const ch = this.channels.get(channel);
        if (!ch) throw new Error(`File not open: #${channel}`);
        // Read until comma or newline
        let result = '';
        while (ch.position < ch.data.length) {
            const c = ch.data[ch.position];
            if (c === ',' || c === '\n') {
                ch.position++;
                break;
            }
            if (c === '\r') { ch.position++; continue; }
            result += c;
            ch.position++;
        }
        // Strip surrounding quotes
        if (result.startsWith('"') && result.endsWith('"')) {
            result = result.slice(1, -1);
        }
        return result;
    }

    lineInputFile(channel: number): string {
        const ch = this.channels.get(channel);
        if (!ch) throw new Error(`File not open: #${channel}`);
        let result = '';
        while (ch.position < ch.data.length) {
            const c = ch.data[ch.position];
            ch.position++;
            if (c === '\n') break;
            if (c === '\r') continue;
            result += c;
        }
        return result;
    }

    eof(channel: number): number {
        const ch = this.channels.get(channel);
        if (!ch) return -1;
        return ch.position >= ch.data.length ? -1 : 0;
    }

    freefile(): number {
        let n = 1;
        while (this.channels.has(n)) n++;
        return n;
    }

    lof(channel: number): number {
        const ch = this.channels.get(channel);
        if (!ch) return 0;
        if (ch.mode === 'RANDOM' || ch.mode === 'BINARY') return ch.binaryData.length;
        const fileData = this.virtualFiles.get(ch.filename) ?? ch.data;
        return fileData.length;
    }

    killFile(filename: string): void {
        this.virtualFiles.delete(filename.toUpperCase());
    }

    nameFile(oldName: string, newName: string): void {
        const data = this.virtualFiles.get(oldName.toUpperCase());
        if (data !== undefined) {
            this.virtualFiles.set(newName.toUpperCase(), data);
            this.virtualFiles.delete(oldName.toUpperCase());
        }
    }

    // ── RANDOM file I/O ─────────────────────────────────────────

    fieldCmd(channel: number, ...widthVarPairs: (number | string)[]): void {
        const ch = this.channels.get(channel);
        if (!ch) throw new Error(`File not open: #${channel}`);
        if (ch.mode !== 'RANDOM') throw new Error('FIELD requires RANDOM mode');
        ch.fields = [];
        for (let i = 0; i < widthVarPairs.length; i += 2) {
            const width = Number(widthVarPairs[i]);
            const varName = String(widthVarPairs[i + 1]).toUpperCase();
            ch.fields.push({ width, varName });
            // Initialize the variable with spaces
            this.setVar(varName, ' '.repeat(width));
        }
    }

    getFileRecord(channel: number, recNum?: number): void {
        const ch = this.channels.get(channel);
        if (!ch) throw new Error(`File not open: #${channel}`);
        if (ch.mode === 'RANDOM') {
            const rec = recNum ?? ch.position + 1;
            const offset = (rec - 1) * ch.recordLength;
            ch.position = rec;
            for (const field of ch.fields) {
                let value = '';
                const foff = this.fieldOffset(ch, field.varName);
                for (let i = 0; i < field.width; i++) {
                    const byteIndex = offset + foff + i;
                    value += byteIndex < ch.binaryData.length
                        ? String.fromCharCode(ch.binaryData[byteIndex]) : ' ';
                }
                this.setVar(field.varName, value);
            }
        }
    }

    putFileRecord(channel: number, recNum?: number): void {
        const ch = this.channels.get(channel);
        if (!ch) throw new Error(`File not open: #${channel}`);
        if (ch.mode === 'RANDOM') {
            const rec = recNum ?? ch.position + 1;
            const offset = (rec - 1) * ch.recordLength;
            ch.position = rec;
            const neededSize = offset + ch.recordLength;
            if (ch.binaryData.length < neededSize) {
                const newData = new Uint8Array(neededSize);
                newData.set(ch.binaryData);
                for (let i = ch.binaryData.length; i < neededSize; i++) newData[i] = 32;
                ch.binaryData = newData;
            }
            for (const field of ch.fields) {
                const value = String(this.getVar(field.varName));
                const foff = this.fieldOffset(ch, field.varName);
                for (let i = 0; i < field.width; i++) {
                    ch.binaryData[offset + foff + i] = i < value.length ? value.charCodeAt(i) : 32;
                }
            }
        }
    }

    lset(varName: string, value: string): void {
        const current = String(this.getVar(varName));
        const len = current.length;
        this.setVar(varName, value.substring(0, len).padEnd(len));
    }

    rset(varName: string, value: string): void {
        const current = String(this.getVar(varName));
        const len = current.length;
        this.setVar(varName, value.substring(0, len).padStart(len));
    }

    private fieldOffset(ch: FileChannel, varName: string): number {
        let offset = 0;
        for (const field of ch.fields) {
            if (field.varName === varName) return offset;
            offset += field.width;
        }
        return 0;
    }

    // ── Binary conversion functions ─────────────────────────────

    'mki$'(n: number): string {
        const v = Math.trunc(n);
        return String.fromCharCode(v & 0xFF, (v >> 8) & 0xFF);
    }
    'mkl$'(n: number): string {
        const v = Math.trunc(n);
        return String.fromCharCode(v & 0xFF, (v >> 8) & 0xFF, (v >> 16) & 0xFF, (v >> 24) & 0xFF);
    }
    'mks$'(n: number): string {
        const buf = new ArrayBuffer(4);
        new Float32Array(buf)[0] = n;
        const bytes = new Uint8Array(buf);
        return String.fromCharCode(bytes[0], bytes[1], bytes[2], bytes[3]);
    }
    'mkd$'(n: number): string {
        const buf = new ArrayBuffer(8);
        new Float64Array(buf)[0] = n;
        const bytes = new Uint8Array(buf);
        let s = '';
        for (let i = 0; i < 8; i++) s += String.fromCharCode(bytes[i]);
        return s;
    }
    cvi(s: string): number {
        const lo = s.charCodeAt(0) || 0;
        const hi = s.charCodeAt(1) || 0;
        const v = lo | (hi << 8);
        return v > 32767 ? v - 65536 : v;
    }
    cvl(s: string): number {
        let v = 0;
        for (let i = 0; i < 4; i++) v |= ((s.charCodeAt(i) || 0) << (i * 8));
        return v | 0;
    }
    cvs(s: string): number {
        const buf = new Uint8Array(4);
        for (let i = 0; i < 4; i++) buf[i] = s.charCodeAt(i) || 0;
        return new Float32Array(buf.buffer)[0];
    }
    cvd(s: string): number {
        const buf = new Uint8Array(8);
        for (let i = 0; i < 8; i++) buf[i] = s.charCodeAt(i) || 0;
        return new Float64Array(buf.buffer)[0];
    }

    // PRINT USING (simplified)
    formatUsing(fmt: string, values: (number | string)[]): string {
        // Simplified format: # for digit, & for full string, ! for first char
        let result = '';
        let vi = 0;
        let i = 0;
        while (i < fmt.length) {
            if (fmt[i] === '#' || fmt[i] === '+' || fmt[i] === '$') {
                // Numeric format
                let numFmt = '';
                while (i < fmt.length && '#.+-$*,^'.includes(fmt[i])) {
                    numFmt += fmt[i]; i++;
                }
                if (vi < values.length) {
                    const n = Number(values[vi++]);
                    const width = numFmt.replace(/[^#]/g, '').length + (numFmt.includes('.') ? numFmt.split('.')[1].replace(/[^#]/g, '').length : 0);
                    const decimals = numFmt.includes('.') ? numFmt.split('.')[1].replace(/[^#]/g, '').length : 0;
                    result += n.toFixed(decimals).padStart(width + (numFmt.includes('.') ? 1 : 0));
                }
            } else if (fmt[i] === '&') {
                if (vi < values.length) result += String(values[vi++]);
                i++;
            } else if (fmt[i] === '!') {
                if (vi < values.length) result += String(values[vi++])[0] ?? '';
                i++;
            } else if (fmt[i] === '\\') {
                // Fixed-width string: count spaces between backslashes
                let width = 2;
                i++;
                while (i < fmt.length && fmt[i] !== '\\') { width++; i++; }
                if (i < fmt.length) i++; // skip closing backslash
                if (vi < values.length) {
                    const s = String(values[vi++]);
                    result += s.substring(0, width).padEnd(width);
                }
            } else if (fmt[i] === '_') {
                // Literal escape
                i++;
                if (i < fmt.length) result += fmt[i++];
            } else {
                result += fmt[i++];
            }
        }
        return result;
    }
}
