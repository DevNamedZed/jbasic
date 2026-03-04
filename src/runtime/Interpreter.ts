import ModuleDeclaration from '../language/syntax/ModuleDeclaration';
import Statement from '../language/syntax/Statement';
import Expression from '../language/syntax/Expression';
import SyntaxType from '../language/syntax/SyntaxType';
import PrintStatement from '../language/syntax/PrintStatement';
import LetStatement from '../language/syntax/LetStatement';
import DimStatement from '../language/syntax/DimStatement';
import IfStatement from '../language/syntax/IfStatement';
import SelectStatement, { CaseTest } from '../language/syntax/SelectStatement';
import ForLoopStatement from '../language/syntax/ForLoopStatement';
import LoopStatement from '../language/syntax/LoopStatement';
import LoopStatementType from '../language/syntax/LoopStatementType';
import GotoStatement from '../language/syntax/GotoStatement';
import GosubStatement from '../language/syntax/GosubStatement';
import ReturnStatement from '../language/syntax/ReturnStatement';
import CallStatement from '../language/syntax/CallStatement';
import InputStatement from '../language/syntax/InputStatement';
import DataStatement from '../language/syntax/DataStatement';
import ReadStatement from '../language/syntax/ReadStatement';
import EndStatement from '../language/syntax/EndStatement';
import ClearScreenStatement from '../language/syntax/ClearScreenStatement';
import LabelStatement from '../language/syntax/LabelStatement';
import SystemCommand from '../language/syntax/SystemCommand';
import SystemCommandType from '../language/syntax/SystemCommandType';
import LiteralExpression from '../language/syntax/LiteralExpression';
import VariableExpression from '../language/syntax/VariableExpression';
import BinaryExpression from '../language/syntax/BinaryExpression';
import BinaryOperationType from '../language/syntax/BinaryOperationType';
import UnaryExpression from '../language/syntax/UnaryExpression';
import CallExpression from '../language/syntax/CallExpression';
import SubRoutineDeclaration from '../language/syntax/SubRoutineDeclaration';
import FunctionDeclaration from '../language/syntax/FunctionDeclaration';
import OnGotoStatement from '../language/syntax/OnGotoStatement';
import WriteStatement from '../language/syntax/WriteStatement';
import DefFnStatement from '../language/syntax/DefFnStatement';
import OnErrorStatement from '../language/syntax/OnErrorStatement';
import ResumeStatement from '../language/syntax/ResumeStatement';
import OpenFileStatement from '../language/syntax/OpenFileStatement';
import CloseFileStatement from '../language/syntax/CloseFileStatement';
import PrintFileStatement from '../language/syntax/PrintFileStatement';
import InputFileStatement from '../language/syntax/InputFileStatement';
import MathFunctions from './MathFunctions';
import StringFunctions from './StringFunctions';
import Debugger, { DebugState, DebugVariable, DebugArray, DebugFrame } from './Debugger';

// ── Control flow signals ───────────────────────────────────

class GotoSignal {
    constructor(public target: string | number) {}
}

class GosubSignal {
    constructor(public target: string | number) {}
}

class ReturnSignal {}

class EndSignal {}

class ExitSignal {
    constructor(public kind: string) {} // 'for', 'do', 'sub', 'function'
}

class ResumeSignal {
    constructor(public mode: 'current' | 'next' | 'label', public target: string | number | null) {}
}

// ── File I/O channel ──────────────────────────────────────

interface FileChannel {
    mode: 'INPUT' | 'OUTPUT' | 'APPEND' | 'RANDOM' | 'BINARY';
    name: string;
    data: string[];    // lines of data (text modes)
    position: number;  // current read position (line index or byte offset)
    output: string[];  // accumulated output lines (text modes)
    recordLength: number;  // record length for RANDOM mode (default 128)
    binaryData: Uint8Array;  // raw data buffer for RANDOM/BINARY
    fields: { width: number; varName: string }[];  // FIELD mappings
}

// ── Interpreter ────────────────────────────────────────────

export interface InterpreterIO {
    print(text: string): void;
    input(prompt: string): Promise<string>;
    cls(mode?: number): void;
    locate(row: number, col: number): void;
    color(fg: number, bg?: number): void;
    screen(mode: number): void;
    sound(freq: number, duration: number): void;
    play(musicString: string): void;
    beep(): void;
    sleep(seconds: number): Promise<void>;
    setPixel(x: number, y: number, c: number): void;
    line(x1: number, y1: number, x2: number, y2: number, c: number, style?: string): void;
    circle(x: number, y: number, r: number, c: number, start?: number, end?: number, aspect?: number): void;
    paint(x: number, y: number, c: number, borderColor?: number): void;
    pset(x: number, y: number, c: number): void;
    getSprite(x1: number, y1: number, x2: number, y2: number): number[];
    putSprite(x: number, y: number, data: number[], action: string): void;
    palette(attr: number, c: number): void;
    randomize(seed: number): void;
    inkey(): string;
    timer(): number;
    point(x: number, y: number): number;
    viewPrint(top?: number, bottom?: number): void;
    width(cols: number, rows?: number): void;
    getScreenWidth?(): number;
    getScreenHeight?(): number;
}

// TIMER is based on a simulated clock driven by statement/loop iteration counts.
// This simulates 486-era execution speed so that CalcDelay-style speed calibration
// loops (GORILLA.BAS, NIBBLES.BAS) produce reasonable values. Quantized to 18.2 Hz
// (QBasic PIT tick rate). The simulated speed constant determines how many interpreter
// "steps" correspond to one simulated second.
const SIMULATED_SPEED = 160000;  // steps per simulated second
const LOOP_OVERHEAD = 8;         // extra steps per loop iteration (simulates QBasic interpretive overhead)

export class ConsoleIO implements InterpreterIO {
    private outputBuffer: string = '';

    print(text: string): void {
        this.outputBuffer += text;
        if (text.endsWith('\n')) {
            process.stdout.write(this.outputBuffer);
            this.outputBuffer = '';
        }
    }

    async input(prompt: string): Promise<string> {
        process.stdout.write(prompt);
        // Synchronous stdin read for Node.js
        return new Promise((resolve) => {
            const stdin = process.stdin;
            stdin.resume();
            stdin.setEncoding('utf8');
            stdin.once('data', (data: string) => {
                resolve(data.trim());
            });
        });
    }

    cls(_mode?: number): void { process.stdout.write('\x1B[2J\x1B[H'); }
    locate(_row: number, _col: number): void {}
    color(_fg: number, _bg?: number): void {}
    screen(_mode: number): void {}
    sound(_freq: number, _duration: number): void {}
    play(_musicString: string): void {}
    beep(): void { process.stdout.write('\x07'); }
    async sleep(seconds: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, seconds * 1000));
    }
    setPixel(_x: number, _y: number, _c: number): void {}
    line(_x1: number, _y1: number, _x2: number, _y2: number, _c: number, _style?: string): void {}
    circle(_x: number, _y: number, _r: number, _c: number, _start?: number, _end?: number, _aspect?: number): void {}
    paint(_x: number, _y: number, _c: number, _borderColor?: number): void {}
    pset(_x: number, _y: number, _c: number): void {}
    getSprite(_x1: number, _y1: number, _x2: number, _y2: number): number[] { return []; }
    putSprite(_x: number, _y: number, _data: number[], _action: string): void {}
    palette(_attr: number, _c: number): void {}
    randomize(_seed: number): void {}
    inkey(): string { return ''; }
    timer(): number {
        // ConsoleIO: real wall-clock timer (not used for game calibration)
        const now = new Date();
        return now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds() + now.getMilliseconds() / 1000;
    }
    point(_x: number, _y: number): number { return 0; }
    viewPrint(_top?: number, _bottom?: number): void {}
    width(_cols: number, _rows?: number): void {}
}

export class TestIO implements InterpreterIO {
    output: string = '';
    inputQueue: string[] = [];
    graphicsCalls: { cmd: string; args: (number | string | undefined)[] }[] = [];
    screenMode: number = 0;
    pixels: Map<string, number> = new Map();
    lastPrompt: string = '';

    print(text: string): void {
        this.output += text;
    }

    async input(prompt: string): Promise<string> {
        this.lastPrompt = prompt;
        return this.inputQueue.shift() ?? '';
    }

    clsMode: number = -1;
    cls(mode?: number): void { this.clsMode = mode ?? 0; this.output = ''; this.pixels.clear(); }
    locate(row: number, col: number): void { this.graphicsCalls.push({ cmd: 'locate', args: [row, col] }); }
    color(fg: number, bg?: number): void { this.graphicsCalls.push({ cmd: 'color', args: [fg, bg] }); }
    screen(mode: number): void { this.screenMode = mode; this.graphicsCalls.push({ cmd: 'screen', args: [mode] }); }
    sound(_freq: number, _duration: number): void {}
    play(_musicString: string): void {}
    beep(): void {}
    async sleep(_seconds: number): Promise<void> {}
    setPixel(x: number, y: number, c: number): void {
        this.pixels.set(`${x},${y}`, c);
        this.graphicsCalls.push({ cmd: 'setPixel', args: [x, y, c] });
    }
    line(x1: number, y1: number, x2: number, y2: number, c: number, style?: string): void {
        this.graphicsCalls.push({ cmd: 'line', args: [x1, y1, x2, y2, c, style] });
    }
    circle(x: number, y: number, r: number, c: number, start?: number, end?: number, aspect?: number): void {
        this.graphicsCalls.push({ cmd: 'circle', args: [x, y, r, c, start, end, aspect] });
    }
    paint(x: number, y: number, c: number, borderColor?: number): void {
        this.graphicsCalls.push({ cmd: 'paint', args: [x, y, c, borderColor] });
    }
    pset(x: number, y: number, c: number): void {
        this.pixels.set(`${x},${y}`, c);
        this.graphicsCalls.push({ cmd: 'pset', args: [x, y, c] });
    }
    palette(attr: number, c: number): void { this.graphicsCalls.push({ cmd: 'palette', args: [attr, c] }); }
    randomize(_seed: number): void {}
    inkey(): string { return ''; }
    timer(): number {
        // TestIO: real wall-clock timer (not used for game calibration)
        const now = new Date();
        return now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds() + now.getMilliseconds() / 1000;
    }
    point(x: number, y: number): number { return this.pixels.get(`${x},${y}`) ?? 0; }
    getSprite(x1: number, y1: number, x2: number, y2: number): number[] {
        const w = Math.abs(x2 - x1) + 1;
        const h = Math.abs(y2 - y1) + 1;
        const data: number[] = [w, h];
        for (let py = Math.min(y1, y2); py <= Math.max(y1, y2); py++) {
            for (let px = Math.min(x1, x2); px <= Math.max(x1, x2); px++) {
                data.push(this.pixels.get(`${px},${py}`) ?? 0);
            }
        }
        this.graphicsCalls.push({ cmd: 'getSprite', args: [x1, y1, x2, y2] });
        return data;
    }
    putSprite(x: number, y: number, data: number[], action: string): void {
        if (data.length < 2) return;
        const w = data[0];
        const h = data[1];
        if (w <= 0 || h <= 0 || w > 2000 || h > 2000 || w * h + 2 !== data.length) return;
        for (let py = 0; py < h; py++) {
            for (let px = 0; px < w; px++) {
                const c = data[2 + py * w + px] ?? 0;
                const key = `${x + px},${y + py}`;
                if (action === 'XOR') {
                    const existing = this.pixels.get(key) ?? 0;
                    this.pixels.set(key, existing ^ c);
                } else {
                    this.pixels.set(key, c);
                }
            }
        }
        this.graphicsCalls.push({ cmd: 'putSprite', args: [x, y, action] });
    }
    viewPrint(top?: number, bottom?: number): void {
        this.graphicsCalls.push({ cmd: 'viewPrint', args: [top, bottom] });
    }
    width(cols: number, rows?: number): void {
        this.graphicsCalls.push({ cmd: 'width', args: [cols, rows] });
    }
}

type QBValue = number | string;
type QBArray = { dimensions: number[]; data: QBValue[]; lowerBounds?: number[] };

export default class Interpreter {
    private io: InterpreterIO;

    // Variables & scope
    private globalVars: Map<string, QBValue> = new Map();
    private localVarsStack: Map<string, QBValue>[] = [];
    private arrays: Map<string, QBArray> = new Map();

    // $DYNAMIC / $STATIC metacommand tracking
    // Default to 'dynamic' — matches jbasic's existing ERASE/REDIM behavior
    private arrayAllocMode: 'static' | 'dynamic' = 'dynamic';
    private dynamicArrays: Set<string> = new Set();

    // Subroutines & functions
    private subRoutines: Map<string, SubRoutineDeclaration> = new Map();
    private functions: Map<string, FunctionDeclaration> = new Map();

    // DATA / READ
    private dataValues: QBValue[] = [];
    private dataPointer: number = 0;
    private dataLabelMap: Map<string, number> = new Map();

    // Labels → statement index in the flat statement list
    private labels: Map<string | number, number> = new Map();

    // GOSUB return stack
    private gosubStack: number[] = [];

    // Flat module-level statements for GOTO support
    private moduleStatements: Statement[] = [];
    private pc: number = 0;

    // Built-in function registry
    private builtins: Map<string, (...args: QBValue[]) => QBValue>;

    // Random number generator
    private rngSeed: number = Date.now();

    // Current line being executed (for error reporting)
    private currentLine: number = 0;

    // Debugger support
    private debugger: Debugger | null = null;
    private callStack: string[] = ['<module>'];
    private callDepth: number = 0;

    // CONST enforcement
    private constants: Set<string> = new Set();

    // STATIC variable storage (SUB/FUNCTION name → variable map)
    private staticVars: Map<string, Map<string, QBValue>> = new Map();

    // SHARED variable names declared inside SUBs (per-call, reset on each SUB entry)
    private sharedVars: Set<string> = new Set();

    // DIM SHARED at module level — these variables are globally accessible from all SUBs
    private dimSharedVars: Set<string> = new Set();

    // DEF FN user-defined functions
    private defFns: Map<string, DefFnStatement> = new Map();

    // User-defined TYPE definitions
    private userTypes: Map<string, { fields: { name: string; typeName: string }[] }> = new Map();

    // File I/O channels and virtual filesystem
    private fileChannels: Map<number, FileChannel> = new Map();
    private virtualFiles: Map<string, string> = new Map();

    // ON ERROR GOTO support
    private errorHandler: { target: string | number; pc: number } | null = null;
    private lastError: { code: number; line: number; message: string } | null = null;
    private errorPc: number = -1; // PC where error occurred

    // Cursor position tracking (1-based, like QBasic)
    private cursorRow: number = 1;
    private cursorCol: number = 1;

    // OPTION BASE support (0 or 1)
    private optionBase: number = 0;

    // WINDOW coordinate mapping
    private windowCoords: { x1: number; y1: number; x2: number; y2: number } | null = null;

    // Screen character buffer for SCREEN(row,col) function
    private screenBuffer: { char: number; attr: number }[][] = [];
    private screenCols: number = 80;
    private screenRows: number = 25;
    private currentFgColor: number = 7;
    private currentBgColor: number = 0;

    // Event-driven interrupt handlers
    private timerHandler: { interval: number; target: string | number; lastFired: number } | null = null;
    private timerEnabled: boolean = false;
    private keyHandlers: Map<number, { target: string | number }> = new Map();
    private keyEnabled: boolean = false;

    // Periodic yield to prevent browser freeze in tight loops
    private lastYieldTime: number = 0;
    private static readonly YIELD_INTERVAL_MS = 16; // ~60fps

    // Cancellation flag — checked during yield to allow external stop
    private cancelled = false;

    // Statement counter for simulated TIMER (drives 486-era speed calibration)
    private statementCounter = 0;
    private timerBaseTime: number = 0;
    private executeStartTime: number = 0;  // Date.now() when execution began

    // DEFINT letter ranges — variables whose first letter is in this set are coerced to integer
    private defIntLetters: Set<string> = new Set();

    /** Signal the interpreter to stop execution at the next yield point. */
    cancel(): void { this.cancelled = true; }

    constructor(io?: InterpreterIO, dbg?: Debugger) {
        this.io = io ?? new ConsoleIO();
        this.builtins = this.createBuiltins();
        if (dbg) {
            this.debugger = dbg;
            dbg.setStateProvider(() => this.getDebugState());
            dbg.setImmediateEvaluator((source) => this.evaluateImmediate(source));
            dbg.setVariableSetter((name, value) => this.setVariableFromDebugger(name, value));
        }
    }

    // ── Virtual filesystem access ──

    setVirtualFile(name: string, content: string): void {
        this.virtualFiles.set(name, content);
    }

    getVirtualFile(name: string): string | undefined {
        return this.virtualFiles.get(name);
    }

    getVirtualFiles(): Map<string, string> {
        return this.virtualFiles;
    }

    // ── Immediate mode evaluation ──

    /**
     * Parse and execute a single statement in the current interpreter context.
     * Used by the immediate window during debugging.
     * Returns captured PRINT output.
     */
    async evaluateImmediate(source: string): Promise<string> {
        const Parser = (await import('../language/Parser')).default;
        const parser = new Parser(source);
        const module = parser.parse();

        // Capture output
        let output = '';
        const origPrint = this.io.print.bind(this.io);
        const printOverride = (text: string) => { output += text; };
        this.io.print = printOverride;

        try {
            // Execute statements without debugger interference
            const savedDebugger = this.debugger;
            this.debugger = null;
            for (const stmt of module.statements) {
                await this.executeStatement(stmt);
            }
            this.debugger = savedDebugger;
        } finally {
            this.io.print = origPrint;
        }

        return output;
    }

    // ── Debug state provider ──

    private getDebugState(): DebugState {
        const variables: DebugVariable[] = [];
        const arrays: DebugArray[] = [];

        // Global variables
        for (const [name, value] of this.globalVars) {
            variables.push({
                name,
                value,
                type: typeof value === 'string' ? 'string' : 'number',
            });
        }

        // Local variables (top of stack)
        if (this.localVarsStack.length > 0) {
            const locals = this.localVarsStack[this.localVarsStack.length - 1];
            for (const [name, value] of locals) {
                variables.push({
                    name: name + ' (local)',
                    value,
                    type: typeof value === 'string' ? 'string' : 'number',
                });
            }
        }

        // Arrays
        for (const [name, arr] of this.arrays) {
            arrays.push({
                name,
                dimensions: arr.dimensions,
                lowerBounds: arr.lowerBounds,
                values: arr.data,
            });
        }

        // Build call stack frames with per-frame variables
        const frames: DebugFrame[] = this.callStack.map((name, i) => {
            const frameVars: DebugVariable[] = [];
            if (i === 0) {
                // Module level — global variables
                for (const [n, v] of this.globalVars) {
                    frameVars.push({ name: n, value: v, type: typeof v === 'string' ? 'string' : 'number' });
                }
            } else if (i < this.localVarsStack.length + 1) {
                // SUB/FUNCTION frame — local variables
                const locals = this.localVarsStack[i - 1];
                if (locals) {
                    for (const [n, v] of locals) {
                        frameVars.push({ name: n, value: v, type: typeof v === 'string' ? 'string' : 'number' });
                    }
                }
            }
            return { name, line: this.currentLine, variables: frameVars };
        });

        return {
            line: this.currentLine,
            callStack: frames,
            variables,
            arrays,
            running: true,
            paused: false,
        };
    }

    private setVariableFromDebugger(name: string, value: QBValue): void {
        const upper = name.toUpperCase();
        // Check local scope first
        if (this.localVarsStack.length > 0) {
            const locals = this.localVarsStack[this.localVarsStack.length - 1];
            if (locals.has(upper)) {
                locals.set(upper, value);
                return;
            }
        }
        // Set in global scope
        this.globalVars.set(upper, value);
    }

    private labelKey(target: string | number): string | number {
        return typeof target === 'string' ? target.toUpperCase() : target;
    }

    private runtimeError(message: string, line?: number): Error {
        const ln = line ?? this.currentLine;
        if (ln > 0) {
            return new Error(`${message} at line ${ln}`);
        }
        return new Error(message);
    }

    async execute(module: ModuleDeclaration): Promise<void> {
        this.debugger?.onStarted();

        // Initialize simulated TIMER base from wall clock
        const now = new Date();
        this.timerBaseTime = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds() + now.getMilliseconds() / 1000;
        this.timerBaseTime = Math.round(this.timerBaseTime * 18.2) / 18.2;
        this.statementCounter = 0;
        this.executeStartTime = Date.now();

        // Register subs, functions
        for (const sub of module.subRoutines) {
            this.subRoutines.set(sub.name.toUpperCase(), sub);
        }
        for (const func of module.functions) {
            const funcName = func.name.toUpperCase();
            this.functions.set(funcName, func);
            // Also register under base name (without type suffix) so CalcDelay! can be called as CalcDelay
            const baseName = funcName.replace(/[\$%&!#]$/, '');
            if (baseName !== funcName) {
                this.functions.set(baseName, func);
            }
        }
        for (const typeDef of module.types) {
            this.userTypes.set(typeDef.name.toUpperCase(), {
                fields: typeDef.fields.map(f => ({ name: f.name.toUpperCase(), typeName: f.typeName.toUpperCase() })),
            });
        }

        // Collect DATA values from all statements
        this.collectData(module.statements);
        for (const sub of module.subRoutines) {
            this.collectData(sub.statements);
        }

        // Build label map
        this.moduleStatements = module.statements;
        for (let i = 0; i < this.moduleStatements.length; i++) {
            const stmt = this.moduleStatements[i];
            if (stmt.syntaxType === SyntaxType.Label) {
                const label = stmt as LabelStatement;
                const labelKey = typeof label.label === 'string' ? label.label.toUpperCase() : label.label;
                this.labels.set(labelKey, i);
            }
        }

        // Execute module-level statements with a program counter
        this.pc = 0;
        try {
            while (this.pc < this.moduleStatements.length) {
                const stmt = this.moduleStatements[this.pc];
                this.pc++;

                try {
                    await this.executeStatement(stmt);
                } catch (e) {
                    if (e instanceof GotoSignal) {
                        const target = e.target;
                        if (target === '__EXIT__') break;
                        const idx = this.labels.get(this.labelKey(target));
                        if (idx === undefined) {
                            throw this.runtimeError(`Label not found: ${target}`);
                        }
                        this.pc = idx;
                        continue;
                    }
                    if (e instanceof GosubSignal) {
                        this.gosubStack.push(this.pc);
                        const idx = this.labels.get(this.labelKey(e.target));
                        if (idx === undefined) {
                            throw this.runtimeError(`Label not found: ${e.target}`);
                        }
                        this.pc = idx;
                        continue;
                    }
                    if (e instanceof ReturnSignal) {
                        const returnPc = this.gosubStack.pop();
                        if (returnPc === undefined) {
                            throw this.runtimeError('RETURN without GOSUB');
                        }
                        this.pc = returnPc;
                        continue;
                    }
                    if (e instanceof ResumeSignal) {
                        if (e.mode === 'current' && this.errorPc >= 0) {
                            this.pc = this.errorPc;
                        } else if (e.mode === 'next' && this.errorPc >= 0) {
                            this.pc = this.errorPc + 1;
                        } else if (e.mode === 'label' && e.target !== null) {
                            const idx = this.labels.get(this.labelKey(e.target));
                            if (idx === undefined) {
                                throw this.runtimeError(`Label not found: ${e.target}`);
                            }
                            this.pc = idx;
                        }
                        this.lastError = null;
                        continue;
                    }
                    if (e instanceof EndSignal) {
                        return;
                    }
                    // ON ERROR GOTO handling
                    if (this.errorHandler && e instanceof Error) {
                        this.lastError = {
                            code: (e as any).errorCode ?? 5,
                            line: this.currentLine,
                            message: e.message,
                        };
                        this.errorPc = this.pc - 1;
                        const idx = this.labels.get(this.labelKey(this.errorHandler.target));
                        if (idx === undefined) {
                            throw e; // can't find handler, propagate
                        }
                        this.pc = idx;
                        continue;
                    }
                    throw e;
                }
            }
        } catch (e) {
            if (e instanceof EndSignal) {
                this.debugger?.onEnded();
                return;
            }
            this.debugger?.onEnded();
            throw e;
        }
        this.debugger?.onEnded();
    }

    // ── Statement execution ────────────────────────────────────

    /** Returns simulated TIMER value (seconds since midnight, quantized to 18.2 Hz). */
    getSimulatedTimer(): number {
        const simElapsed = this.statementCounter / SIMULATED_SPEED;
        let secs = this.timerBaseTime + simElapsed;
        secs = Math.round(secs * 18.2) / 18.2;
        return secs;
    }

    private async yieldIfNeeded(): Promise<void> {
        this.statementCounter++;

        // Pace execution: keep simulated time in sync with real wall-clock time.
        // Without this, tight loops complete in ~1ms real time but report ~55ms
        // simulated time, breaking programs like NIBBLES that calibrate speed via TIMER.
        const simElapsed = this.statementCounter / SIMULATED_SPEED;
        const realElapsed = (Date.now() - this.executeStartTime) / 1000;
        const ahead = simElapsed - realElapsed;

        if (ahead > 0.004) {
            // Interpreter is ahead of simulated clock — sleep to let real time catch up
            const sleepMs = Math.min(ahead * 1000, 50);
            await new Promise<void>(resolve => setTimeout(resolve, sleepMs));
            this.lastYieldTime = Date.now();
            if (this.cancelled) throw new Error('Program interrupted');
        } else {
            const now = Date.now();
            if (now - this.lastYieldTime >= Interpreter.YIELD_INTERVAL_MS) {
                this.lastYieldTime = now;
                if (this.cancelled) throw new Error('Program interrupted');
                await new Promise<void>(resolve => setTimeout(resolve, 0));
            }
        }
    }

    private async executeStatement(stmt: Statement): Promise<void> {
        // Periodic yield to keep browser responsive during tight loops
        await this.yieldIfNeeded();

        this.currentLine = stmt.line + 1; // Convert 0-based to 1-based

        // Check timer interrupt
        if (this.timerEnabled && this.timerHandler) {
            const currentTime = this.getSimulatedTimer();
            if (currentTime - this.timerHandler.lastFired >= this.timerHandler.interval) {
                this.timerHandler.lastFired = currentTime;
                const target = this.timerHandler.target;
                const targetKey = this.labelKey(target);
                const idx = this.labels.get(targetKey);
                if (idx !== undefined) {
                    this.gosubStack.push(this.pc);
                    this.pc = idx;
                }
            }
        }

        // Debug hook — pause before statement if needed
        if (this.debugger) {
            await this.debugger.onBeforeStatement(this.currentLine, this.callDepth);
        }
        switch (stmt.syntaxType) {
            case SyntaxType.PrintStatement:
                await this.executePrint(stmt as PrintStatement);
                break;
            case SyntaxType.LetStatement:
                await this.executeLet(stmt as LetStatement);
                break;
            case SyntaxType.DimStatement:
                await this.executeDim(stmt as DimStatement);
                break;
            case SyntaxType.IfStatement:
                await this.executeIf(stmt as IfStatement);
                break;
            case SyntaxType.SelectCase:
                await this.executeSelect(stmt as SelectStatement);
                break;
            case SyntaxType.ForLoop:
                await this.executeFor(stmt as ForLoopStatement);
                break;
            case SyntaxType.Loop:
                await this.executeLoop(stmt as LoopStatement);
                break;
            case SyntaxType.Goto:
                throw new GotoSignal((stmt as GotoStatement).target);
            case SyntaxType.Gosub:
                throw new GosubSignal((stmt as GosubStatement).target);
            case SyntaxType.Return:
                throw new ReturnSignal();
            case SyntaxType.Call:
                await this.executeCall(stmt as CallStatement);
                break;
            case SyntaxType.Input:
                await this.executeInput(stmt as InputStatement);
                break;
            case SyntaxType.Data:
                // Data is pre-collected; skip at runtime
                break;
            case SyntaxType.Read:
                await this.executeRead(stmt as ReadStatement);
                break;
            case SyntaxType.ClearScreen: {
                const clsStmt = stmt as ClearScreenStatement;
                const clsMode = clsStmt.mode ? Number(await this.evaluateAsync(clsStmt.mode)) : 0;
                this.io.cls(clsMode);
                if (clsMode !== 1) {
                    this.cursorRow = 1;
                    this.cursorCol = 1;
                    this.cursorPendingWrap = false;
                }
                if (clsMode !== 2) {
                    this.initScreenBuffer();
                }
                break;
            }
            case SyntaxType.End:
                throw new EndSignal();
            case SyntaxType.Label:
                // Labels are just markers; no action needed
                break;
            case SyntaxType.SystemCommand:
                await this.executeSystemCommand(stmt as SystemCommand);
                break;
            case SyntaxType.OnGoto:
                await this.executeOnGoto(stmt as OnGotoStatement);
                break;
            case SyntaxType.Write:
                await this.executeWrite(stmt as WriteStatement);
                break;
            case SyntaxType.DefFn:
                this.registerDefFn(stmt as DefFnStatement);
                break;
            case SyntaxType.OnError:
                this.executeOnError(stmt as OnErrorStatement);
                break;
            case SyntaxType.Resume:
                this.executeResume(stmt as ResumeStatement);
                break;
            case SyntaxType.OpenFile:
                await this.executeOpenFile(stmt as OpenFileStatement);
                break;
            case SyntaxType.CloseFile:
                await this.executeCloseFile(stmt as CloseFileStatement);
                break;
            case SyntaxType.PrintFile:
                await this.executePrintFile(stmt as PrintFileStatement);
                break;
            case SyntaxType.InputFile:
                await this.executeInputFile(stmt as InputFileStatement);
                break;
            case SyntaxType.LineInputFile:
                await this.executeInputFile(stmt as InputFileStatement);
                break;
            default:
                break;
        }
    }

    private async executeStatements(stmts: Statement[]): Promise<void> {
        for (const stmt of stmts) {
            await this.executeStatement(stmt);
        }
    }

    private async executePrint(stmt: PrintStatement): Promise<void> {
        if (stmt.formatString) {
            await this.executePrintUsing(stmt);
            return;
        }
        let output = '';
        for (const expr of stmt.expressions) {
            const value = await this.evaluateAsync(expr);
            if (typeof value === 'number') {
                // QBasic prints a space before and after positive numbers
                output += (value >= 0 ? ' ' : '') + value.toString() + ' ';
            } else if (value === '\t') {
                // Tab separator (from comma in PRINT)
                const tabWidth = 14;
                const col = (this.cursorCol - 1) + output.length;
                const spaces = tabWidth - (col % tabWidth);
                output += ' '.repeat(spaces);
            } else {
                output += value.toString();
            }
        }

        if (stmt.newline) {
            output += '\n';
        }

        this.io.print(output);
        this.updateCursorFromPrint(output);
    }

    private cursorPendingWrap = false;

    private updateCursorFromPrint(text: string): void {
        for (const ch of text) {
            if (ch === '\n') {
                this.cursorPendingWrap = false;
                this.cursorRow++;
                this.cursorCol = 1;
            } else {
                // Execute deferred wrap from previous character at last column
                if (this.cursorPendingWrap) {
                    this.cursorPendingWrap = false;
                    this.cursorCol = 1;
                    this.cursorRow++;
                }
                this.writeToScreenBuffer(this.cursorRow, this.cursorCol, ch.charCodeAt(0));
                this.cursorCol++;
                if (this.cursorCol > this.screenCols) {
                    this.cursorPendingWrap = true;
                }
            }
        }
    }

    private async executePrintUsing(stmt: PrintStatement): Promise<void> {
        const format = String(await this.evaluateAsync(stmt.formatString!));
        const values = await this.evaluateAllAsync(stmt.expressions);
        const output = this.formatUsing(format, values);
        if (stmt.newline) this.io.print(output + '\n'); else this.io.print(output);
        this.updateCursorFromPrint(output + (stmt.newline ? '\n' : ''));
    }

    private formatUsing(format: string, values: (string | number | boolean)[]): string {
        let output = '';
        let valueIdx = 0;
        let i = 0;

        while (i < format.length) {
            const ch = format[i];

            // Literal escape: _ makes next character literal
            if (ch === '_' && i + 1 < format.length) {
                output += format[i + 1];
                i += 2;
                continue;
            }

            // Check for numeric format field starters: #, +, -, $$, **
            if (ch === '#' || ch === '+' ||
                (ch === '-' && i + 1 < format.length && format[i + 1] === '#') ||
                (ch === '$' && i + 1 < format.length && format[i + 1] === '$') ||
                (ch === '*' && i + 1 < format.length && format[i + 1] === '*')) {

                let fieldWidth = 0;
                let decimals = -1;
                let hasLeadingMinus = false;
                let hasLeadingPlus = false;
                let hasTrailingPlus = false;
                let hasTrailingMinus = false;
                let hasDollar = false;
                let hasAsteriskFill = false;
                let hasCommas = false;
                let commaCount = 0;
                let hasExponent = false;
                let exponentDigits = 0;

                // Leading + or -
                if (ch === '+') {
                    hasLeadingPlus = true;
                    i++;
                } else if (ch === '-' && format[i + 1] === '#') {
                    hasLeadingMinus = true;
                    i++;
                }

                // ** (asterisk fill)
                if (i < format.length && format[i] === '*' && i + 1 < format.length && format[i + 1] === '*') {
                    hasAsteriskFill = true;
                    fieldWidth += 2;
                    i += 2;
                    // **$ (asterisk fill + dollar)
                    if (i < format.length && format[i] === '$') {
                        hasDollar = true;
                        i++;
                    }
                }
                // $$ (floating dollar)
                else if (i < format.length && format[i] === '$' && i + 1 < format.length && format[i + 1] === '$') {
                    hasDollar = true;
                    fieldWidth += 2;
                    i += 2;
                }

                // # and , characters
                while (i < format.length && (format[i] === '#' || format[i] === ',')) {
                    if (format[i] === ',') { hasCommas = true; commaCount++; }
                    else { fieldWidth++; }
                    i++;
                }

                // Decimal point and fractional #s
                if (i < format.length && format[i] === '.') {
                    decimals = 0; i++;
                    while (i < format.length && format[i] === '#') { decimals++; i++; }
                }

                // ^^^^ (scientific notation)
                if (i < format.length && format[i] === '^') {
                    hasExponent = true;
                    while (i < format.length && format[i] === '^') { exponentDigits++; i++; }
                }

                // Trailing + or -
                if (i < format.length && format[i] === '+' && !hasLeadingPlus) {
                    hasTrailingPlus = true;
                    i++;
                } else if (i < format.length && format[i] === '-' && !hasLeadingMinus) {
                    hasTrailingMinus = true;
                    i++;
                }

                const val = valueIdx < values.length ? Number(values[valueIdx++]) : 0;
                let formatted: string;

                if (hasExponent) {
                    // Scientific notation: e.g., "##.##^^^^" → " 1.23E+02"
                    const totalIntWidth = fieldWidth;
                    const expStr = val.toExponential(decimals >= 0 ? decimals : 0);
                    // Parse exponent parts
                    const expMatch = expStr.match(/^([+-]?\d+\.?\d*)e([+-]\d+)$/i);
                    if (expMatch) {
                        let mantissa = expMatch[1];
                        const exp = expMatch[2];
                        const expFormatted = 'E' + (exp.startsWith('-') ? exp : '+' + exp.replace('+', ''));
                        if (decimals >= 0) {
                            mantissa = Number(mantissa).toFixed(decimals);
                        }
                        formatted = mantissa.padStart(totalIntWidth + (decimals >= 0 ? 1 + decimals : 0)) + expFormatted;
                    } else {
                        formatted = expStr;
                    }
                } else if (decimals >= 0) {
                    formatted = val.toFixed(decimals);
                } else {
                    formatted = Math.round(val).toString();
                }

                if (hasCommas && !hasExponent) {
                    const parts = formatted.split('.');
                    let intPart = parts[0];
                    const isNeg = intPart.startsWith('-');
                    if (isNeg) intPart = intPart.substring(1);
                    let withCommas = '';
                    for (let j = intPart.length - 1, count = 0; j >= 0; j--, count++) {
                        if (count > 0 && count % 3 === 0) withCommas = ',' + withCommas;
                        withCommas = intPart[j] + withCommas;
                    }
                    if (isNeg) withCommas = '-' + withCommas;
                    formatted = parts.length > 1 ? withCommas + '.' + parts[1] : withCommas;
                }

                // Calculate total field width for padding
                let totalWidth = (hasLeadingMinus || hasLeadingPlus ? 1 : 0) + fieldWidth + commaCount +
                    (decimals >= 0 ? 1 + decimals : 0) +
                    (hasExponent ? exponentDigits : 0) +
                    (hasTrailingPlus || hasTrailingMinus ? 1 : 0);

                // Handle sign characters
                const isNeg = val < 0;
                let absFormatted = formatted.startsWith('-') ? formatted.substring(1) : formatted;

                if (hasLeadingPlus) {
                    absFormatted = (isNeg ? '-' : '+') + absFormatted.padStart(totalWidth - 1);
                } else if (hasTrailingPlus) {
                    absFormatted = absFormatted.padStart(totalWidth - 1) + (isNeg ? '-' : '+');
                } else if (hasTrailingMinus) {
                    absFormatted = absFormatted.padStart(totalWidth - 1) + (isNeg ? '-' : ' ');
                } else {
                    // Default: sign is part of the number, pad to total width
                    absFormatted = formatted.padStart(totalWidth);
                }

                if (hasAsteriskFill) {
                    // Replace leading spaces with asterisks
                    let result = '';
                    let leadingDone = false;
                    for (const c of absFormatted) {
                        if (!leadingDone && c === ' ') {
                            result += '*';
                        } else {
                            leadingDone = true;
                            result += c;
                        }
                    }
                    absFormatted = result;
                }

                if (hasDollar && !hasAsteriskFill) {
                    // Insert $ immediately before the first digit or sign
                    let result = absFormatted;
                    // Find rightmost leading space to replace with $
                    const firstNonSpace = result.search(/\S/);
                    if (firstNonSpace > 0) {
                        result = result.substring(0, firstNonSpace - 1) + '$' + result.substring(firstNonSpace);
                    } else {
                        result = '$' + result;
                    }
                    absFormatted = result;
                } else if (hasDollar && hasAsteriskFill) {
                    // **$ — insert $ before first digit
                    const firstDigit = absFormatted.search(/[\d-]/);
                    if (firstDigit > 0) {
                        absFormatted = absFormatted.substring(0, firstDigit - 1) + '$' + absFormatted.substring(firstDigit);
                    }
                }

                output += absFormatted;
                continue;
            }

            // String field: & = entire string, ! = first character
            if (ch === '&') {
                const val = valueIdx < values.length ? String(values[valueIdx++]) : '';
                output += val;
                i++;
                continue;
            }
            if (ch === '!') {
                const val = valueIdx < values.length ? String(values[valueIdx++]) : '';
                output += val.charAt(0);
                i++;
                continue;
            }

            // String field: \  \ (backslash-space-backslash) = fixed-width string
            if (ch === '\\') {
                let width = 2; // minimum
                i++;
                while (i < format.length && format[i] === ' ') { width++; i++; }
                if (i < format.length && format[i] === '\\') { i++; } // consume closing backslash
                const val = valueIdx < values.length ? String(values[valueIdx++]) : '';
                output += val.substring(0, width).padEnd(width);
                continue;
            }

            // Literal character
            output += ch;
            i++;
        }

        return output;
    }

    private async executeLet(stmt: LetStatement): Promise<void> {
        const value = await this.evaluateAsync(stmt.value);
        const key = stmt.variableName.toUpperCase();

        if (stmt.isConst) {
            this.constants.add(key);
            this.globalVars.set(key, value);
            return;
        }

        if (this.constants.has(key)) {
            throw this.runtimeError(`Cannot reassign constant: ${stmt.variableName}`);
        }

        if (stmt.arrayIndices) {
            // MID$ assignment: MID$(s$, start [, len]) = replacement$
            if (key === 'MID$') {
                const args = stmt.arrayIndices;
                if (args.length >= 2) {
                    const targetVar = (args[0] as VariableExpression).name;
                    const start = await this.evaluateNumberAsync(args[1]) - 1;
                    const replacement = String(value);
                    const original = String(this.getVariable(targetVar));
                    const maxLen = args.length >= 3 ? await this.evaluateNumberAsync(args[2]) : replacement.length;
                    const replLen = Math.min(maxLen, replacement.length, original.length - start);
                    const result = original.substring(0, start) + replacement.substring(0, replLen) + original.substring(start + replLen);
                    this.setVariable(targetVar, result);
                }
                return;
            }
            const indices = await this.evaluateAllNumberAsync(stmt.arrayIndices);
            this.setArrayElement(stmt.variableName, indices, value);
        } else {
            this.setVariable(stmt.variableName, value);
        }
    }

    private executeLetSync(stmt: LetStatement): void {
        const value = this.evaluate(stmt.value);
        const key = stmt.variableName.toUpperCase();

        if (stmt.isConst) {
            this.constants.add(key);
            this.globalVars.set(key, value);
            return;
        }

        if (this.constants.has(key)) {
            throw this.runtimeError(`Cannot reassign constant: ${stmt.variableName}`);
        }

        if (stmt.arrayIndices) {
            if (key === 'MID$') {
                const args = stmt.arrayIndices;
                if (args.length >= 2) {
                    const targetVar = (args[0] as VariableExpression).name;
                    const start = this.evaluateNumber(args[1]) - 1;
                    const replacement = String(value);
                    const original = String(this.getVariable(targetVar));
                    const maxLen = args.length >= 3 ? this.evaluateNumber(args[2]) : replacement.length;
                    const replLen = Math.min(maxLen, replacement.length, original.length - start);
                    const result = original.substring(0, start) + replacement.substring(0, replLen) + original.substring(start + replLen);
                    this.setVariable(targetVar, result);
                }
                return;
            }
            const indices = stmt.arrayIndices.map(e => this.evaluateNumber(e));
            this.setArrayElement(stmt.variableName, indices, value);
        } else {
            this.setVariable(stmt.variableName, value);
        }
    }

    private executeDim(stmt: DimStatement): void {
        // SHARED inside a SUB — register variable as shared (accesses global scope)
        if (stmt.isShared && this.localVarsStack.length > 0) {
            this.sharedVars.add(stmt.name.toUpperCase());
            return;
        }

        // DIM SHARED at module level — register as globally shared with all SUBs
        if (stmt.isShared && this.localVarsStack.length === 0) {
            this.dimSharedVars.add(stmt.name.toUpperCase());
            // Also register compound TYPE field names if applicable
            if (stmt.typeName && stmt.dimensions.length === 0) {
                const typeDef = this.userTypes.get(stmt.typeName.toUpperCase());
                if (typeDef) {
                    for (const field of typeDef.fields) {
                        this.dimSharedVars.add(stmt.name.toUpperCase() + '.' + field.name);
                    }
                }
            }
            // Fall through to actually create the variable/array
        }

        // STATIC inside a SUB/FUNCTION — register variable in static storage
        if (stmt.isStatic && this.callStack.length > 1) {
            const scopeKey = this.callStack[this.callStack.length - 1].split(' ')[1]?.toUpperCase();
            if (scopeKey) {
                if (!this.staticVars.has(scopeKey)) {
                    this.staticVars.set(scopeKey, new Map());
                }
                const statics = this.staticVars.get(scopeKey)!;
                const varKey = stmt.name.toUpperCase();
                if (!statics.has(varKey)) {
                    const defaultValue: QBValue = stmt.typeName?.toUpperCase() === 'STRING' ? '' : 0;
                    statics.set(varKey, defaultValue);
                }
                // Also set in current local scope
                if (this.localVarsStack.length > 0) {
                    const scope = this.localVarsStack[this.localVarsStack.length - 1];
                    if (!scope.has(varKey)) {
                        scope.set(varKey, statics.get(varKey)!);
                    }
                }
            }
            return;
        }

        if (stmt.dimensions.length > 0) {
            const arrayKey = stmt.name.toUpperCase();

            // DIM on an already-dimensioned array is an error; REDIM is fine
            // Under $STATIC mode, REDIM is only allowed for dynamic arrays
            if (!stmt.isRedim && this.arrays.has(arrayKey)) {
                throw this.runtimeError('Array already dimensioned');
            }

            // Compute lower bounds and storage dimensions
            const hasExplicitLower = stmt.lowerBounds.some(lb => lb !== null);
            const lowerBnds: number[] = stmt.lowerBounds.map(lb =>
                lb !== null ? this.evaluateNumber(lb) : this.optionBase
            );
            const dims: number[] = stmt.dimensions.map((e, i) => {
                const upper = this.evaluateNumber(e);
                return upper - lowerBnds[i] + 1;
            });
            const storedLowerBounds = hasExplicitLower ? lowerBnds : undefined;

            // TYPE array: DIM arr(N) AS TypeName → create compound field arrays
            if (stmt.typeName && this.userTypes.has(stmt.typeName.toUpperCase())) {
                const typeDef = this.userTypes.get(stmt.typeName.toUpperCase())!;
                for (const field of typeDef.fields) {
                    const compoundKey = arrayKey + '.' + field.name;
                    let totalSize = 1;
                    for (const d of dims) totalSize *= d;
                    const defaultValue: QBValue = field.typeName === 'STRING' ? '' : 0;
                    this.arrays.set(compoundKey, {
                        dimensions: dims,
                        data: new Array(totalSize).fill(defaultValue),
                        lowerBounds: storedLowerBounds,
                    });
                }
            } else {
                let totalSize = 1;
                for (const d of dims) totalSize *= d;

                const isString = stmt.typeName?.toUpperCase() === 'STRING' || this.isStringVariable(stmt.name);
                const defaultValue: QBValue = isString ? '' : 0;
                this.arrays.set(arrayKey, {
                    dimensions: dims,
                    data: new Array(totalSize).fill(defaultValue),
                    lowerBounds: storedLowerBounds,
                });
            }
            // Track allocation mode
            if (this.arrayAllocMode === 'dynamic' || stmt.isRedim) {
                this.dynamicArrays.add(arrayKey);
            }
        } else if (stmt.typeName && this.userTypes.has(stmt.typeName.toUpperCase())) {
            // User-defined TYPE — create compound variables for each field
            const typeDef = this.userTypes.get(stmt.typeName.toUpperCase())!;
            const varName = stmt.name.toUpperCase();
            for (const field of typeDef.fields) {
                const key = varName + '.' + field.name;
                const defaultValue: QBValue = field.typeName === 'STRING' ? '' : 0;
                this.setVariable(key, defaultValue);
            }
        } else {
            // Scalar declaration
            const isString = stmt.typeName?.toUpperCase() === 'STRING' || this.isStringVariable(stmt.name);
            const defaultValue: QBValue = isString ? '' : 0;
            this.setVariable(stmt.name, defaultValue);
        }
    }

    private async executeIf(stmt: IfStatement): Promise<void> {
        const condValue = await this.evaluateAsync(stmt.condition);
        if (this.isTruthy(condValue)) {
            await this.executeStatements(stmt.thenStatements);
            return;
        }

        for (const clause of stmt.elseIfClauses) {
            if (this.isTruthy(await this.evaluateAsync(clause.condition))) {
                await this.executeStatements(clause.statements);
                return;
            }
        }

        if (stmt.elseStatements.length > 0) {
            await this.executeStatements(stmt.elseStatements);
        }
    }

    private async executeSelect(stmt: SelectStatement): Promise<void> {
        const value = await this.evaluateAsync(stmt.expression);

        for (const caseClause of stmt.cases) {
            if (caseClause.isElse) {
                await this.executeStatements(caseClause.statements);
                return;
            }

            if (await this.matchCaseTestsAsync(value, caseClause.tests)) {
                await this.executeStatements(caseClause.statements);
                return;
            }
        }
    }

    private async executeFor(stmt: ForLoopStatement): Promise<void> {
        const startVal = await this.evaluateNumberAsync(stmt.start);
        const endVal = await this.evaluateNumberAsync(stmt.end);
        const stepVal = stmt.step ? await this.evaluateNumberAsync(stmt.step) : 1;

        if (stepVal === 0) throw this.runtimeError('Illegal function call', stmt.line);
        this.setVariable(stmt.variable, startVal);

        while (true) {
            // Yield on every iteration (critical for empty-body loops like delay loops)
            await this.yieldIfNeeded();
            this.statementCounter += LOOP_OVERHEAD; // Simulate QBasic loop overhead

            const current = this.getVariable(stmt.variable) as number;

            if (stepVal > 0 && current > endVal) break;
            if (stepVal < 0 && current < endVal) break;

            try {
                await this.executeStatements(stmt.statements);
            } catch (e) {
                if (e instanceof GotoSignal && e.target === '__EXIT_FOR__') break;
                throw e;
            }

            const updated = (this.getVariable(stmt.variable) as number) + stepVal;
            this.setVariable(stmt.variable, updated);
        }
    }

    private async executeLoop(stmt: LoopStatement): Promise<void> {
        switch (stmt.loopType) {
            case LoopStatementType.While:
            case LoopStatementType.DoWhile:
                while (this.isTruthy(await this.evaluateAsync(stmt.condition))) {
                    await this.yieldIfNeeded();
                    this.statementCounter += LOOP_OVERHEAD;
                    try {
                        await this.executeStatements(stmt.statements);
                    } catch (e) {
                        if (e instanceof GotoSignal && e.target === '__EXIT_DO__') break;
                        throw e;
                    }
                }
                break;

            case LoopStatementType.DoUntil:
                while (!this.isTruthy(await this.evaluateAsync(stmt.condition))) {
                    await this.yieldIfNeeded();
                    this.statementCounter += LOOP_OVERHEAD;
                    try {
                        await this.executeStatements(stmt.statements);
                    } catch (e) {
                        if (e instanceof GotoSignal && e.target === '__EXIT_DO__') break;
                        throw e;
                    }
                }
                break;

            case LoopStatementType.LoopWhile:
                do {
                    await this.yieldIfNeeded();
                    this.statementCounter += LOOP_OVERHEAD;
                    try {
                        await this.executeStatements(stmt.statements);
                    } catch (e) {
                        if (e instanceof GotoSignal && e.target === '__EXIT_DO__') break;
                        throw e;
                    }
                } while (this.isTruthy(await this.evaluateAsync(stmt.condition)));
                break;

            case LoopStatementType.LoopUntil:
                do {
                    await this.yieldIfNeeded();
                    this.statementCounter += LOOP_OVERHEAD;
                    try {
                        await this.executeStatements(stmt.statements);
                    } catch (e) {
                        if (e instanceof GotoSignal && e.target === '__EXIT_DO__') break;
                        throw e;
                    }
                } while (!this.isTruthy(await this.evaluateAsync(stmt.condition)));
                break;
        }
    }

    private async executeCall(stmt: CallStatement): Promise<void> {
        const name = stmt.name.toUpperCase();

        // Special built-in statements
        if (name === '__RESTORE__') {
            if (stmt.args.length > 0) {
                const label = String(await this.evaluateAsync(stmt.args[0])).toUpperCase();
                const pos = this.dataLabelMap.get(label);
                if (pos !== undefined) {
                    this.dataPointer = pos;
                } else {
                    this.dataPointer = 0;
                }
            } else {
                this.dataPointer = 0;
            }
            return;
        }
        if (name === '__ERROR__') {
            const code = Number(await this.evaluateAsync(stmt.args[0]));
            const err = this.runtimeError(`Error ${code}`);
            (err as any).errorCode = code;
            throw err;
        }
        if (name === '__NAME__') {
            const oldName = String(await this.evaluateAsync(stmt.args[0])).toUpperCase();
            const newName = String(await this.evaluateAsync(stmt.args[1])).toUpperCase();
            const content = this.virtualFiles.get(oldName);
            if (content === undefined) {
                throw this.runtimeError(`File not found: ${oldName}`);
            }
            this.virtualFiles.delete(oldName);
            this.virtualFiles.set(newName, content);
            return;
        }
        if (name === '__DRAW__') {
            const cmdString = String(await this.evaluateAsync(stmt.args[0]));
            this.executeDraw(cmdString);
            return;
        }
        if (name === '__KILL__') {
            const fileName = String(await this.evaluateAsync(stmt.args[0])).toUpperCase();
            if (!this.virtualFiles.has(fileName)) {
                throw this.runtimeError(`File not found: ${fileName}`);
            }
            this.virtualFiles.delete(fileName);
            return;
        }
        if (name === '__$DYNAMIC__') {
            this.arrayAllocMode = 'dynamic';
            return;
        }
        if (name === '__$STATIC__') {
            this.arrayAllocMode = 'static';
            return;
        }
        if (name === '__OPTION_BASE__') {
            this.optionBase = Number(await this.evaluateAsync(stmt.args[0])) === 1 ? 1 : 0;
            return;
        }
        if (name === '__DEFINT__') {
            // Process letter range pairs: [startChar, endChar, startChar2, endChar2, ...]
            for (let i = 0; i < stmt.args.length - 1; i += 2) {
                const startCode = Number(await this.evaluateAsync(stmt.args[i]));
                const endCode = Number(await this.evaluateAsync(stmt.args[i + 1]));
                for (let c = startCode; c <= endCode; c++) {
                    this.defIntLetters.add(String.fromCharCode(c));
                }
            }
            return;
        }
        if (name === '__ERASE__') {
            for (const arg of stmt.args) {
                if (arg.syntaxType === SyntaxType.Variable) {
                    const arrName = (arg as VariableExpression).name.toUpperCase();
                    if (this.dynamicArrays.has(arrName)) {
                        // Dynamic array: delete entirely (can be re-DIMmed)
                        this.arrays.delete(arrName);
                        this.dynamicArrays.delete(arrName);
                    } else {
                        // Static array: zero/empty all elements but keep structure
                        const arr = this.arrays.get(arrName);
                        if (arr) {
                            const isString = arrName.endsWith('$');
                            arr.data.fill(isString ? '' : 0);
                        }
                    }
                }
            }
            return;
        }
        if (name === '__SWAP__') {
            if (stmt.args.length === 2 &&
                stmt.args[0].syntaxType === SyntaxType.Variable &&
                stmt.args[1].syntaxType === SyntaxType.Variable) {
                const v1 = (stmt.args[0] as VariableExpression).name;
                const v2 = (stmt.args[1] as VariableExpression).name;
                const tmp = this.getVariable(v1);
                this.setVariable(v1, this.getVariable(v2));
                this.setVariable(v2, tmp);
            }
            return;
        }

        if (name === '__CLEAR__') {
            this.globalVars.clear();
            this.arrays.clear();
            this.defFns.clear();
            this.dataPointer = 0;
            this.cursorRow = 1;
            this.cursorCol = 1;
            return;
        }
        if (name === '__ON_TIMER__') {
            const interval = await this.evaluateNumberAsync(stmt.args[0]);
            const target = await this.evaluateAsync(stmt.args[1]);
            this.timerHandler = {
                interval,
                target: typeof target === 'number' ? target : String(target),
                lastFired: this.io.timer(),
            };
            return;
        }
        if (name === '__ON_KEY__') {
            const keyNum = await this.evaluateNumberAsync(stmt.args[0]);
            const target = await this.evaluateAsync(stmt.args[1]);
            this.keyHandlers.set(keyNum, {
                target: typeof target === 'number' ? target : String(target),
            });
            return;
        }
        if (name === '__TIMER_ON__') { this.timerEnabled = true; return; }
        if (name === '__TIMER_OFF__') { this.timerEnabled = false; return; }
        if (name === '__TIMER_STOP__') { this.timerEnabled = false; return; }
        if (name === '__KEY_ON__') { this.keyEnabled = true; return; }
        if (name === '__KEY_OFF__') { this.keyEnabled = false; return; }
        if (name === '__KEY_STOP__') { this.keyEnabled = false; return; }
        if (name === '__FIELD__') {
            this.executeField(stmt.args);
            return;
        }
        if (name === '__GET_FILE__') {
            this.executeGetFile(stmt.args);
            return;
        }
        if (name === '__PUT_FILE__') {
            this.executePutFile(stmt.args);
            return;
        }
        if (name === '__LSET__' || name === '__RSET__') {
            const varName = String(await this.evaluateAsync(stmt.args[0]));
            const value = String(await this.evaluateAsync(stmt.args[1]));
            const current = String(this.getVariable(varName));
            const len = current.length;
            if (name === '__LSET__') {
                this.setVariable(varName, value.substring(0, len).padEnd(len));
            } else {
                this.setVariable(varName, value.substring(0, len).padStart(len));
            }
            return;
        }

        // User-defined SUB
        const sub = this.subRoutines.get(name);
        if (sub) {
            const args = await this.evaluateAllAsync(stmt.args);
            await this.callSubRoutine(sub, args, stmt.args);
            return;
        }

        // Try as a system command name
        throw this.runtimeError(`Unknown subroutine: ${stmt.name}`);
    }

    private async executeInput(stmt: InputStatement): Promise<void> {
        let displayPrompt: string;
        if (stmt.isLineInput) {
            displayPrompt = stmt.prompt ?? '';
        } else if (stmt.suppressQuestion) {
            displayPrompt = stmt.prompt ?? '';
        } else {
            displayPrompt = stmt.prompt ? stmt.prompt + '? ' : '? ';
        }
        const response = await this.io.input(displayPrompt);

        // LINE INPUT: assign entire line to single variable, no comma splitting
        if (stmt.isLineInput) {
            const varName = stmt.variables[0];
            if (this.isStringVariable(varName)) {
                this.setVariable(varName, response);
            } else {
                this.setVariable(varName, parseFloat(response) || 0);
            }
            return;
        }

        if (stmt.variables.length === 1) {
            const varName = stmt.variables[0];
            if (this.isStringVariable(varName)) {
                this.setVariable(varName, response);
            } else {
                this.setVariable(varName, parseFloat(response) || 0);
            }
        } else {
            const parts = response.split(',');
            for (let i = 0; i < stmt.variables.length; i++) {
                const varName = stmt.variables[i];
                const val = (parts[i] ?? '').trim();
                if (this.isStringVariable(varName)) {
                    this.setVariable(varName, val);
                } else {
                    this.setVariable(varName, parseFloat(val) || 0);
                }
            }
        }
    }

    private executeRead(stmt: ReadStatement): void {
        for (const target of stmt.targets) {
            if (this.dataPointer >= this.dataValues.length) {
                throw this.runtimeError('READ: Out of DATA');
            }
            const rawValue = this.dataValues[this.dataPointer++];
            const value = this.isStringVariable(target.name)
                ? String(rawValue)
                : (typeof rawValue === 'number' ? rawValue : parseFloat(rawValue as string) || 0);

            if (target.indices) {
                const indices = target.indices.map(e => Math.trunc(this.evaluateNumber(e)));
                this.setArrayElement(target.name, indices, value);
            } else {
                this.setVariable(target.name, value);
            }
        }
    }

    private async executeSystemCommand(cmd: SystemCommand): Promise<void> {
        const args = await this.evaluateAllAsync(cmd.args);

        switch (cmd.commandType) {
            case SystemCommandType.Screen:
                this.io.screen(Number(args[0]) || 0);
                break;
            case SystemCommandType.Color: {
                const fgArg = args[0];
                const bgArg = args.length > 1 ? args[1] : undefined;
                if (fgArg !== undefined && fgArg !== null) this.currentFgColor = Number(fgArg);
                if (bgArg !== undefined && bgArg !== null) this.currentBgColor = Number(bgArg);
                this.io.color(this.currentFgColor, bgArg !== undefined && bgArg !== null ? this.currentBgColor : undefined);
                break;
            }
            case SystemCommandType.Locate: {
                const row = args.length >= 1 && args[0] !== undefined && args[0] !== null ? Math.round(Number(args[0])) : this.cursorRow;
                const col = args.length >= 2 && args[1] !== undefined && args[1] !== null ? Math.round(Number(args[1])) : this.cursorCol;
                this.io.locate(row, col);
                this.cursorRow = row;
                this.cursorCol = col;
                this.cursorPendingWrap = false;
                break;
            }
            case SystemCommandType.Sound:
                this.io.sound(Number(args[0]) || 440, Number(args[1]) || 1);
                break;
            case SystemCommandType.Play:
                this.io.play(String(args[0]));
                break;
            case SystemCommandType.Beep:
                this.io.beep();
                break;
            case SystemCommandType.Sleep:
                if (args.length === 0) {
                    // SLEEP with no args: wait for keypress
                    await this.io.sleep(0);
                } else {
                    await this.io.sleep(Number(args[0]) || 1);
                }
                break;
            case SystemCommandType.Randomize:
                this.rngSeed = Number(args[0]) || Date.now();
                MathFunctions.setSeed(this.rngSeed);
                this.io.randomize(this.rngSeed);
                break;
            case SystemCommandType.Line: {
                if (args.length >= 5) {
                    const style = args.length >= 6 ? String(args[5]) : undefined;
                    this.io.line(this.mapX(Number(args[0])), this.mapY(Number(args[1])),
                        this.mapX(Number(args[2])), this.mapY(Number(args[3])), Number(args[4]), style);
                }
                break;
            }
            case SystemCommandType.Circle: {
                if (args.length >= 4) {
                    const rawStart = args.length >= 5 ? args[4] : undefined;
                    const rawEnd = args.length >= 6 ? args[5] : undefined;
                    const rawAspect = args.length >= 7 ? args[6] : undefined;
                    // Treat undefined/null placeholders as "not specified" (full circle)
                    const start = (rawStart !== undefined && rawStart !== null) ? Number(rawStart) : undefined;
                    const end = (rawEnd !== undefined && rawEnd !== null) ? Number(rawEnd) : undefined;
                    const aspect = (rawAspect !== undefined && rawAspect !== null) ? Number(rawAspect) : undefined;
                    const cx = this.mapX(Number(args[0]));
                    const cy = this.mapY(Number(args[1]));
                    // Map radius through X scale
                    const r = this.windowCoords
                        ? Math.abs(Number(args[2]) / (this.windowCoords.x2 - this.windowCoords.x1) * (this.io.getScreenWidth?.() ?? 640))
                        : Number(args[2]);
                    this.io.circle(cx, cy, r, Number(args[3]), start, end, aspect);
                }
                break;
            }
            case SystemCommandType.Paint:
                if (args.length >= 3) {
                    const borderC = args.length >= 4 ? Number(args[3]) : undefined;
                    this.io.paint(this.mapX(Number(args[0])), this.mapY(Number(args[1])), Number(args[2]), borderC);
                }
                break;
            case SystemCommandType.Pset:
                if (args.length >= 3) {
                    this.io.pset(this.mapX(Number(args[0])), this.mapY(Number(args[1])), Number(args[2]));
                }
                break;
            case SystemCommandType.Preset:
                // PRESET draws in background color (0) when no color specified
                this.io.pset(this.mapX(Number(args[0])), this.mapY(Number(args[1])), args.length >= 3 ? Number(args[2]) : 0);
                break;
            case SystemCommandType.Palette:
                if (args.length >= 2) {
                    this.io.palette(Number(args[0]), Number(args[1]));
                }
                break;
            case SystemCommandType.Poke:
                // POKE is a no-op in the browser
                break;
            case SystemCommandType.Get: {
                // GET (x1,y1)-(x2,y2), arrayName
                // args: [x1, y1, x2, y2, arrayNameExpr]
                if (cmd.args.length >= 5) {
                    const x1 = Number(args[0]);
                    const y1 = Number(args[1]);
                    const x2 = Number(args[2]);
                    const y2 = Number(args[3]);
                    const arrayExpr = cmd.args[4];
                    const arrayName = (arrayExpr as VariableExpression).name ?? String(args[4]);
                    const spriteData = this.io.getSprite(x1, y1, x2, y2);
                    // Store sprite data into the array (1D)
                    const key = arrayName.toUpperCase();
                    const arr: QBArray = { dimensions: [spriteData.length], data: spriteData };
                    this.arrays.set(key, arr);
                }
                break;
            }
            case SystemCommandType.Put: {
                // PUT (x,y), arrayName [, action]
                // args: [x, y, arrayNameExpr, action?]
                if (cmd.args.length >= 3) {
                    const px = Number(args[0]);
                    const py = Number(args[1]);
                    const arrayExpr = cmd.args[2];
                    const arrayName = (arrayExpr as VariableExpression).name ?? String(args[2]);
                    const action = cmd.args.length >= 4 ? String(args[3]) : 'XOR';
                    const key = arrayName.toUpperCase();
                    const arr = this.arrays.get(key);
                    if (arr) {
                        this.io.putSprite(px, py, arr.data.map(Number), action);
                    }
                }
                break;
            }
            case SystemCommandType.Width:
                if (args.length >= 1) {
                    this.io.width(Number(args[0]), args.length >= 2 ? Number(args[1]) : undefined);
                }
                break;
            case SystemCommandType.View:
                if (args.length >= 2) {
                    this.io.viewPrint(Number(args[0]), Number(args[1]));
                } else if (args.length === 0) {
                    this.io.viewPrint(); // reset viewport
                }
                break;
            case SystemCommandType.Window:
                if (args.length >= 4) {
                    this.windowCoords = {
                        x1: Number(args[0]), y1: Number(args[1]),
                        x2: Number(args[2]), y2: Number(args[3]),
                    };
                } else {
                    this.windowCoords = null; // reset to physical coordinates
                }
                break;
        }
    }

    // ── ON GOTO/GOSUB ──────────────────────────────────────────

    private async executeOnGoto(stmt: OnGotoStatement): Promise<void> {
        const value = Math.trunc(await this.evaluateNumberAsync(stmt.expression));
        if (value < 1 || value > stmt.targets.length) return; // out of range: no-op in QBasic
        const target = stmt.targets[value - 1];
        if (stmt.isGosub) {
            throw new GosubSignal(target);
        } else {
            throw new GotoSignal(target);
        }
    }

    // ── WRITE statement ──────────────────────────────────────────

    private async executeWrite(stmt: WriteStatement): Promise<void> {
        const parts: string[] = [];
        for (const expr of stmt.expressions) {
            const value = await this.evaluateAsync(expr);
            if (typeof value === 'string') {
                parts.push(`"${value}"`);
            } else {
                parts.push(String(value));
            }
        }
        const output = parts.join(',');

        if (stmt.fileNumber) {
            const fileNum = Math.trunc(Number(await this.evaluateAsync(stmt.fileNumber)));
            const channel = this.fileChannels.get(fileNum);
            if (!channel) throw this.runtimeError(`File #${fileNum} is not open`);
            if (channel.mode === 'INPUT') throw this.runtimeError(`Cannot write to file opened for INPUT`);
            channel.output.push(output);
        } else {
            this.io.print(output + '\n');
        }
    }

    // ── DEF FN ───────────────────────────────────────────────────

    private registerDefFn(stmt: DefFnStatement): void {
        this.defFns.set(stmt.name.toUpperCase(), stmt);
    }

    private callDefFn(name: string, args: QBValue[]): QBValue {
        const fn = this.defFns.get(name.toUpperCase());
        if (!fn) throw this.runtimeError(`Undefined function: ${name}`);

        // Push params into a temporary scope
        const scope = new Map<string, QBValue>();
        for (let i = 0; i < fn.parameters.length; i++) {
            scope.set(fn.parameters[i].toUpperCase(), args[i] ?? 0);
        }
        this.localVarsStack.push(scope);
        try {
            return this.evaluate(fn.body);
        } finally {
            this.localVarsStack.pop();
        }
    }

    // ── ON ERROR GOTO ────────────────────────────────────────────

    private executeOnError(stmt: OnErrorStatement): void {
        if (stmt.target === 0) {
            // ON ERROR GOTO 0 — disable error handler
            this.errorHandler = null;
        } else {
            this.errorHandler = { target: stmt.target, pc: this.pc };
        }
    }

    private executeResume(stmt: ResumeStatement): void {
        throw new ResumeSignal(stmt.mode, stmt.target);
    }

    // ── Expression evaluation ──────────────────────────────────

    evaluate(expr: Expression): QBValue {
        switch (expr.syntaxType) {
            case SyntaxType.Literal:
                return (expr as LiteralExpression).value;

            case SyntaxType.Variable: {
                const varName = (expr as VariableExpression).name;
                // Check if it's a zero-arg builtin function (DATE$, TIME$, TIMER, INKEY$, etc.)
                const key = varName.toUpperCase();
                const builtin = this.builtins.get(key) ?? this.builtins.get(key.replace(/[\$%&!#]$/, ''));
                if (builtin) {
                    return builtin();
                }
                // Zero-arg user FUNCTION called without parentheses (e.g., x = CalcDelay)
                const zeroArgFunc = this.functions.get(key) || this.functions.get(key.replace(/[\$%&!#]$/, ''));
                if (zeroArgFunc && zeroArgFunc.parameters.length === 0) {
                    return this.callFunction(zeroArgFunc, [], []);
                }
                return this.getVariable(varName);
            }

            case SyntaxType.BinaryExpression:
                return this.evaluateBinary(expr as BinaryExpression);

            case SyntaxType.UnaryExpression: {
                const unary = expr as UnaryExpression;
                const operand = this.evaluate(unary.operand);
                if (unary.operator === 'negate') {
                    return -(operand as number);
                }
                // NOT — bitwise NOT in QBasic (same as ~ in JS, truncates to integer first)
                return ~Math.trunc(operand as number);
            }

            case SyntaxType.CallExpression:
                return this.evaluateCallExpr(expr as CallExpression);

            default:
                throw this.runtimeError(`Cannot evaluate expression of type: ${expr.syntaxType}`);
        }
    }

    private evaluateNumber(expr: Expression): number {
        const val = this.evaluate(expr);
        if (typeof val === 'number') return val;
        return parseFloat(val) || 0;
    }

    private evaluateBinary(expr: BinaryExpression): QBValue {
        return this.computeBinary(this.evaluate(expr.left), this.evaluate(expr.right), expr);
    }

    private computeBinary(left: QBValue, right: QBValue, expr: BinaryExpression): QBValue {
        // String concatenation
        if (expr.operator === BinaryOperationType.Add &&
            (typeof left === 'string' || typeof right === 'string')) {
            return String(left) + String(right);
        }

        // String comparison
        if (typeof left === 'string' && typeof right === 'string') {
            switch (expr.operator) {
                case BinaryOperationType.Equal: return left === right ? -1 : 0;
                case BinaryOperationType.NotEqual: return left !== right ? -1 : 0;
                case BinaryOperationType.LessThan: return left < right ? -1 : 0;
                case BinaryOperationType.GreaterThan: return left > right ? -1 : 0;
                case BinaryOperationType.LessThanOrEqual: return left <= right ? -1 : 0;
                case BinaryOperationType.GreaterThanOrEqual: return left >= right ? -1 : 0;
                case BinaryOperationType.Add: return left + right;
                default: throw this.runtimeError(`Cannot perform ${expr.operator} on strings`);
            }
        }

        const l = typeof left === 'number' ? left : parseFloat(left) || 0;
        const r = typeof right === 'number' ? right : parseFloat(right) || 0;

        switch (expr.operator) {
            case BinaryOperationType.Add: return l + r;
            case BinaryOperationType.Subtract: return l - r;
            case BinaryOperationType.Multiply: return l * r;
            case BinaryOperationType.Divide:
                if (r === 0) throw this.runtimeError('Division by zero');
                return l / r;
            case BinaryOperationType.IntegerDivide: {
                const li = Math.round(l);
                const ri = Math.round(r);
                if (ri === 0) throw this.runtimeError('Division by zero');
                return Math.trunc(li / ri);
            }
            case BinaryOperationType.Modulo:
                if (r === 0) throw this.runtimeError('Division by zero');
                return l % r;
            case BinaryOperationType.Exponent: return Math.pow(l, r);
            case BinaryOperationType.Equal: return l === r ? -1 : 0;
            case BinaryOperationType.NotEqual: return l !== r ? -1 : 0;
            case BinaryOperationType.LessThan: return l < r ? -1 : 0;
            case BinaryOperationType.GreaterThan: return l > r ? -1 : 0;
            case BinaryOperationType.LessThanOrEqual: return l <= r ? -1 : 0;
            case BinaryOperationType.GreaterThanOrEqual: return l >= r ? -1 : 0;
            case BinaryOperationType.And: return Math.trunc(l) & Math.trunc(r);
            case BinaryOperationType.Or: return Math.trunc(l) | Math.trunc(r);
            case BinaryOperationType.Xor: return Math.trunc(l) ^ Math.trunc(r);
            case BinaryOperationType.Eqv: return ~(Math.trunc(l) ^ Math.trunc(r));
            case BinaryOperationType.Imp: return (~Math.trunc(l)) | Math.trunc(r);
            case BinaryOperationType.StringConcat: return String(left) + String(right);
            default:
                throw this.runtimeError(`Unknown operator: ${expr.operator}`);
        }
    }

    private evaluateCallExpr(expr: CallExpression): QBValue {
        const name = expr.name.toUpperCase();

        // TYPE array field access: arr(i).field → lookup compound key "arr.field" at index i
        if (expr.field) {
            const compoundName = expr.name + '.' + expr.field;
            const indices = expr.args.map(a => this.evaluateNumber(a));
            return this.getArrayElement(compoundName, indices);
        }

        // Special array-name functions: UBOUND/LBOUND need the name, not the value
        if (name === 'UBOUND' || name === 'LBOUND') {
            const builtin = this.builtins.get(name)!;
            // First arg is the array name (pass as string), rest are evaluated normally
            const arrName = expr.args.length > 0 && expr.args[0].syntaxType === SyntaxType.Variable
                ? (expr.args[0] as VariableExpression).name
                : String(this.evaluate(expr.args[0]));
            const restArgs = expr.args.slice(1).map(a => this.evaluate(a));
            return builtin(arrName, ...restArgs);
        }

        // SCREEN(row, col [, flag]) function — returns char code or attribute
        if (name === 'SCREEN') {
            if (expr.args.length >= 2) {
                const row = this.evaluateNumber(expr.args[0]) - 1;
                const col = this.evaluateNumber(expr.args[1]) - 1;
                const flag = expr.args.length >= 3 ? this.evaluateNumber(expr.args[2]) : 0;
                if (!this.screenBuffer.length) this.initScreenBuffer();
                if (row >= 0 && row < this.screenRows && col >= 0 && col < this.screenCols) {
                    return flag ? this.screenBuffer[row][col].attr : this.screenBuffer[row][col].char;
                }
            }
            return 32;
        }

        // Check for array access first
        const arr = this.arrays.get(name);
        if (arr) {
            const indices = expr.args.map(a => this.evaluateNumber(a));
            return this.getArrayElement(expr.name, indices);
        }

        // Built-in functions
        const builtin = this.builtins.get(name);
        if (builtin) {
            const args = expr.args.map(a => this.evaluate(a));
            return builtin(...args);
        }

        // Also check with $ suffix removed
        const nameNoSuffix = name.replace(/[\$%&!#]$/, '');
        const builtinAlt = this.builtins.get(nameNoSuffix);
        if (builtinAlt) {
            const args = expr.args.map(a => this.evaluate(a));
            return builtinAlt(...args);
        }

        // User-defined FUNCTION
        const func = this.functions.get(name) || this.functions.get(name.replace(/[\$%&!#]$/, ''));
        if (func) {
            const args = expr.args.map(a => this.evaluate(a));
            return this.callFunction(func, args, expr.args);
        }

        // DEF FN user-defined functions
        if (this.defFns.has(name)) {
            const args = expr.args.map(a => this.evaluate(a));
            return this.callDefFn(name, args);
        }

        // TYPE field access: name.field with no args → variable lookup
        if (expr.args.length === 0 && name.includes('.')) {
            return this.getVariable(name);
        }

        // Auto-create array (QBasic auto-dimensions on first use)
        if (expr.args.length > 0) {
            const indices = expr.args.map(a => this.evaluateNumber(a));
            return this.getArrayElement(expr.name, indices);
        }

        // Array pass-by-reference: name() with 0 args is how QBasic passes
        // entire arrays to SUBs/FUNCTIONs. Return 0 as placeholder; the actual
        // array data is accessed via global arrays inside the SUB.
        // Also covers TYPE arrays where only compound keys (NAME.FIELD) exist.
        if (expr.args.length === 0) {
            // Check if any compound arrays exist for this name (TYPE array)
            const prefix = name + '.';
            for (const key of this.arrays.keys()) {
                if (key.startsWith(prefix)) return 0;
            }
            // Return default value — this may be a variable reference with ()
            return this.getVariable(name);
        }

        throw this.runtimeError(`Unknown function or array: ${expr.name}`);
    }

    // ── Async evaluation (used by async execution path for yielding) ──

    // Sequential evaluation helpers — avoid Promise.all which causes concurrent
    // function calls to corrupt the shared localVarsStack
    private async evaluateAllAsync(exprs: Expression[]): Promise<QBValue[]> {
        const results: QBValue[] = [];
        for (const e of exprs) results.push(await this.evaluateAsync(e));
        return results;
    }

    private async evaluateAllNumberAsync(exprs: Expression[]): Promise<number[]> {
        const results: number[] = [];
        for (const e of exprs) results.push(await this.evaluateNumberAsync(e));
        return results;
    }

    async evaluateAsync(expr: Expression): Promise<QBValue> {
        switch (expr.syntaxType) {
            case SyntaxType.Literal:
                return (expr as LiteralExpression).value;
            case SyntaxType.Variable: {
                const varName = (expr as VariableExpression).name;
                const key = varName.toUpperCase();
                const builtin = this.builtins.get(key) ?? this.builtins.get(key.replace(/[\$%&!#]$/, ''));
                if (builtin) return builtin();
                // Zero-arg user FUNCTION called without parentheses (e.g., x = CalcDelay)
                const zeroArgFunc = this.functions.get(key) || this.functions.get(key.replace(/[\$%&!#]$/, ''));
                if (zeroArgFunc && zeroArgFunc.parameters.length === 0) {
                    return this.callFunctionAsync(zeroArgFunc, [], []);
                }
                return this.getVariable(varName);
            }
            case SyntaxType.BinaryExpression: {
                const bexpr = expr as BinaryExpression;
                const left = await this.evaluateAsync(bexpr.left);
                const right = await this.evaluateAsync(bexpr.right);
                return this.computeBinary(left, right, bexpr);
            }
            case SyntaxType.UnaryExpression: {
                const unary = expr as UnaryExpression;
                const operand = await this.evaluateAsync(unary.operand);
                if (unary.operator === 'negate') return -(operand as number);
                return ~Math.trunc(operand as number);
            }
            case SyntaxType.CallExpression:
                return this.evaluateCallExprAsync(expr as CallExpression);
            default:
                throw this.runtimeError(`Cannot evaluate expression of type: ${expr.syntaxType}`);
        }
    }

    private async evaluateNumberAsync(expr: Expression): Promise<number> {
        const val = await this.evaluateAsync(expr);
        if (typeof val === 'number') return val;
        return parseFloat(val as string) || 0;
    }

    private async evaluateCallExprAsync(expr: CallExpression): Promise<QBValue> {
        const name = expr.name.toUpperCase();

        // TYPE array field access
        if (expr.field) {
            const compoundName = expr.name + '.' + expr.field;
            const indices = await this.evaluateAllNumberAsync(expr.args);
            return this.getArrayElement(compoundName, indices);
        }

        // UBOUND/LBOUND
        if (name === 'UBOUND' || name === 'LBOUND') {
            const builtin = this.builtins.get(name)!;
            const arrName = expr.args.length > 0 && expr.args[0].syntaxType === SyntaxType.Variable
                ? (expr.args[0] as VariableExpression).name
                : String(await this.evaluateAsync(expr.args[0]));
            const restArgs = await this.evaluateAllAsync(expr.args.slice(1));
            return builtin(arrName, ...restArgs);
        }

        // SCREEN function
        if (name === 'SCREEN') {
            if (expr.args.length >= 2) {
                const row = await this.evaluateNumberAsync(expr.args[0]) - 1;
                const col = await this.evaluateNumberAsync(expr.args[1]) - 1;
                const flag = expr.args.length >= 3 ? await this.evaluateNumberAsync(expr.args[2]) : 0;
                if (!this.screenBuffer.length) this.initScreenBuffer();
                if (row >= 0 && row < this.screenRows && col >= 0 && col < this.screenCols) {
                    return flag ? this.screenBuffer[row][col].attr : this.screenBuffer[row][col].char;
                }
            }
            return 32;
        }

        // Array access
        const arr = this.arrays.get(name);
        if (arr) {
            const indices = await this.evaluateAllNumberAsync(expr.args);
            return this.getArrayElement(expr.name, indices);
        }

        // Built-in functions
        const builtin = this.builtins.get(name);
        if (builtin) {
            const args = await this.evaluateAllAsync(expr.args);
            return builtin(...args);
        }
        const nameNoSuffix = name.replace(/[\$%&!#]$/, '');
        const builtinAlt = this.builtins.get(nameNoSuffix);
        if (builtinAlt) {
            const args = await this.evaluateAllAsync(expr.args);
            return builtinAlt(...args);
        }

        // User-defined FUNCTION — async path with yielding
        const func = this.functions.get(name) || this.functions.get(name.replace(/[\$%&!#]$/, ''));
        if (func) {
            const args = await this.evaluateAllAsync(expr.args);
            return this.callFunctionAsync(func, args, expr.args);
        }

        // DEF FN
        if (this.defFns.has(name)) {
            const args = await this.evaluateAllAsync(expr.args);
            return this.callDefFnAsync(name, args);
        }

        // TYPE field access
        if (expr.args.length === 0 && name.includes('.')) {
            return this.getVariable(name);
        }

        // Auto-create array
        if (expr.args.length > 0) {
            const indices = await this.evaluateAllNumberAsync(expr.args);
            return this.getArrayElement(expr.name, indices);
        }

        // Array pass-by-reference
        if (expr.args.length === 0) {
            const prefix = name + '.';
            for (const key of this.arrays.keys()) {
                if (key.startsWith(prefix)) return 0;
            }
            return this.getVariable(name);
        }

        throw this.runtimeError(`Unknown function or array: ${expr.name}`);
    }

    private async callFunctionAsync(func: FunctionDeclaration, args: QBValue[], argExprs?: Expression[]): Promise<QBValue> {
        const funcKey = func.name.toUpperCase();
        const scope = new Map<string, QBValue>();
        const statics = this.staticVars.get(funcKey);
        if (statics) {
            for (const [k, v] of statics) scope.set(k, v);
        }
        if (!scope.has(funcKey)) scope.set(funcKey, 0);
        for (let i = 0; i < func.parameters.length; i++) {
            scope.set(func.parameters[i].name.toUpperCase(), args[i] ?? 0);
        }
        this.localVarsStack.push(scope);
        this.callStack.push(`FUNCTION ${func.name}`);
        this.callDepth++;

        const prevShared = new Set(this.sharedVars);
        this.sharedVars.clear();

        try {
            // Use async executeStatements — yields every 16ms
            await this.executeStatements(func.statements);
        } catch (e) {
            if (e instanceof GotoSignal && e.target === '__EXIT_FUNCTION__') {
                // EXIT FUNCTION
            } else {
                throw e;
            }
        }

        const currentStatics = this.staticVars.get(funcKey);
        if (currentStatics) {
            for (const [k, v] of scope) {
                if (currentStatics.has(k)) currentStatics.set(k, v);
            }
        }

        const returnValue = scope.get(funcKey) ?? 0;
        this.localVarsStack.pop();
        this.callStack.pop();
        this.callDepth--;
        this.sharedVars = prevShared;
        if (argExprs) {
            this.writeBackByRef(func, scope, argExprs);
        }
        return returnValue;
    }

    private async callDefFnAsync(name: string, args: QBValue[]): Promise<QBValue> {
        const fn = this.defFns.get(name.toUpperCase());
        if (!fn) throw this.runtimeError(`Undefined function: ${name}`);
        const scope = new Map<string, QBValue>();
        for (let i = 0; i < fn.parameters.length; i++) {
            scope.set(fn.parameters[i].toUpperCase(), args[i] ?? 0);
        }
        this.localVarsStack.push(scope);
        try {
            return await this.evaluateAsync(fn.body);
        } finally {
            this.localVarsStack.pop();
        }
    }

    private async matchCaseTestsAsync(value: QBValue, tests: CaseTest[]): Promise<boolean> {
        for (const test of tests) {
            switch (test.kind) {
                case 'value':
                    if (value === await this.evaluateAsync(test.expression)) return true;
                    break;
                case 'range': {
                    const low = await this.evaluateAsync(test.low);
                    const high = await this.evaluateAsync(test.high);
                    if (typeof value === 'number' && typeof low === 'number' && typeof high === 'number') {
                        if (value >= low && value <= high) return true;
                    } else {
                        if (String(value) >= String(low) && String(value) <= String(high)) return true;
                    }
                    break;
                }
                case 'comparison': {
                    const caseVal = await this.evaluateAsync(test.expression);
                    const v = typeof value === 'number' ? value : String(value);
                    const c = typeof caseVal === 'number' ? caseVal : String(caseVal);
                    switch (test.operator) {
                        case '=': if (v === c) return true; break;
                        case '<>': if (v !== c) return true; break;
                        case '<': if (v < c) return true; break;
                        case '>': if (v > c) return true; break;
                        case '<=': if (v <= c) return true; break;
                        case '>=': if (v >= c) return true; break;
                    }
                    break;
                }
            }
        }
        return false;
    }

    // ── Subroutine / Function calls ────────────────────────────

    /**
     * Set up array aliases for array parameters passed by reference.
     * When `CALL MySub(BCoor())` maps to `SUB MySub(arr() AS XYPoint)`,
     * we alias compound arrays: arr.XCOOR → BCOOR.XCOOR, etc.
     * Also aliases plain (non-TYPE) arrays: arr → BCOOR.
     * Returns a list of alias keys to remove after the call.
     */
    private setupArrayAliases(
        sub: SubRoutineDeclaration | FunctionDeclaration,
        argExprs?: Expression[]
    ): string[] {
        const aliases: string[] = [];
        if (!argExprs) return aliases;

        for (let i = 0; i < sub.parameters.length && i < argExprs.length; i++) {
            const argExpr = argExprs[i];
            // Detect array pass-by-reference: CallExpression with 0 args (name())
            if (argExpr.syntaxType === SyntaxType.CallExpression) {
                const ce = argExpr as CallExpression;
                if (ce.args.length === 0) {
                    const callerName = ce.name.toUpperCase();
                    const paramName = sub.parameters[i].name.toUpperCase();
                    if (callerName === paramName) continue; // same name, no alias needed

                    // Alias plain array
                    const callerArr = this.arrays.get(callerName);
                    if (callerArr) {
                        this.arrays.set(paramName, callerArr);
                        aliases.push(paramName);
                    }

                    // Alias compound arrays (TYPE arrays: NAME.FIELD)
                    const callerPrefix = callerName + '.';
                    const paramPrefix = paramName + '.';
                    for (const [key, arr] of this.arrays.entries()) {
                        if (key.startsWith(callerPrefix)) {
                            const field = key.substring(callerPrefix.length);
                            const aliasKey = paramPrefix + field;
                            this.arrays.set(aliasKey, arr); // same object reference
                            aliases.push(aliasKey);
                        }
                    }
                }
            }
        }
        return aliases;
    }

    private removeArrayAliases(aliases: string[]): void {
        for (const key of aliases) {
            this.arrays.delete(key);
        }
    }

    private writeBackByRef(sub: SubRoutineDeclaration | FunctionDeclaration, scope: Map<string, QBValue>, argExprs: Expression[]): void {
        for (let i = 0; i < sub.parameters.length && i < argExprs.length; i++) {
            const argExpr = argExprs[i];
            // Only write back if the caller passed a simple variable reference
            if (argExpr.syntaxType === SyntaxType.Variable) {
                const callerVar = (argExpr as VariableExpression).name;
                const paramKey = sub.parameters[i].name.toUpperCase();
                const finalValue = scope.get(paramKey);
                if (finalValue !== undefined) {
                    this.setVariable(callerVar, finalValue);
                }
            }
        }
    }

    private async callSubRoutine(sub: SubRoutineDeclaration, args: QBValue[], argExprs?: Expression[]): Promise<void> {
        const subKey = sub.name.toUpperCase();

        // Set up array aliases for array parameters passed by reference
        const arrayAliases = this.setupArrayAliases(sub, argExprs);

        // Push new scope — populate with STATIC vars if they exist
        const scope = new Map<string, QBValue>();
        const statics = this.staticVars.get(subKey);
        if (statics) {
            for (const [k, v] of statics) scope.set(k, v);
        }
        for (let i = 0; i < sub.parameters.length; i++) {
            scope.set(sub.parameters[i].name.toUpperCase(), args[i] ?? 0);
        }
        this.localVarsStack.push(scope);
        this.callStack.push(`SUB ${sub.name}`);
        this.callDepth++;

        // Save and clear shared vars for this call
        const prevShared = new Set(this.sharedVars);
        this.sharedVars.clear();

        try {
            await this.executeStatements(sub.statements);
        } catch (e) {
            if (e instanceof GotoSignal && e.target === '__EXIT_SUB__') {
                // EXIT SUB
            } else {
                throw e;
            }
        } finally {
            // Save STATIC vars back (re-fetch in case STATIC was registered mid-call)
            const currentStatics = this.staticVars.get(subKey);
            if (currentStatics) {
                for (const [k, v] of scope) {
                    if (currentStatics.has(k)) currentStatics.set(k, v);
                }
            }
            this.localVarsStack.pop();
            this.callStack.pop();
            this.callDepth--;
            this.sharedVars = prevShared;
            // By-reference writeback: write parameter values back to caller's variables
            // Must happen after scope pop so setVariable writes to caller's scope
            if (argExprs) {
                this.writeBackByRef(sub, scope, argExprs);
            }
            // Remove array aliases
            this.removeArrayAliases(arrayAliases);
        }
    }

    private callFunction(func: FunctionDeclaration, args: QBValue[], argExprs?: Expression[]): QBValue {
        const funcKey = func.name.toUpperCase();

        // Push new scope — populate with STATIC vars if they exist
        const scope = new Map<string, QBValue>();
        const statics = this.staticVars.get(funcKey);
        if (statics) {
            for (const [k, v] of statics) scope.set(k, v);
        }
        // The function name itself is a variable (return value)
        if (!scope.has(funcKey)) scope.set(funcKey, 0);
        for (let i = 0; i < func.parameters.length; i++) {
            scope.set(func.parameters[i].name.toUpperCase(), args[i] ?? 0);
        }
        this.localVarsStack.push(scope);
        this.callStack.push(`FUNCTION ${func.name}`);
        this.callDepth++;

        // Save and clear shared vars
        const prevShared = new Set(this.sharedVars);
        this.sharedVars.clear();

        try {
            for (const stmt of func.statements) {
                this.executeStatementSync(stmt);
            }
        } catch (e) {
            if (e instanceof GotoSignal && e.target === '__EXIT_FUNCTION__') {
                // EXIT FUNCTION — return value already set via FuncName = value
            } else {
                throw e;
            }
        }

        // Save STATIC vars back (re-fetch in case STATIC was registered mid-call)
        const currentStatics = this.staticVars.get(funcKey);
        if (currentStatics) {
            for (const [k, v] of scope) {
                if (currentStatics.has(k)) currentStatics.set(k, v);
            }
        }

        const returnValue = scope.get(funcKey) ?? 0;
        this.localVarsStack.pop();
        this.callStack.pop();
        this.callDepth--;
        this.sharedVars = prevShared;
        // By-reference writeback after scope pop
        if (argExprs) {
            this.writeBackByRef(func, scope, argExprs);
        }
        return returnValue;
    }

    private executeStatementSync(stmt: Statement): void {
        switch (stmt.syntaxType) {
            case SyntaxType.PrintStatement:
                this.executePrintSync(stmt as PrintStatement);
                break;
            case SyntaxType.LetStatement:
                this.executeLetSync(stmt as LetStatement);
                break;
            case SyntaxType.DimStatement:
                this.executeDim(stmt as DimStatement);
                break;
            case SyntaxType.IfStatement:
                this.executeIfSync(stmt as IfStatement);
                break;
            case SyntaxType.ForLoop:
                this.executeForSync(stmt as ForLoopStatement);
                break;
            case SyntaxType.Loop:
                this.executeLoopSync(stmt as LoopStatement);
                break;
            case SyntaxType.Goto:
                throw new GotoSignal((stmt as GotoStatement).target);
            case SyntaxType.Return:
                throw new ReturnSignal();
            case SyntaxType.Call: {
                const callStmt = stmt as CallStatement;
                const subName = callStmt.name.toUpperCase();
                if (subName === '__RESTORE__') {
                    if (callStmt.args.length > 0) {
                        const label = String(this.evaluate(callStmt.args[0])).toUpperCase();
                        const pos = this.dataLabelMap.get(label);
                        this.dataPointer = pos !== undefined ? pos : 0;
                    } else {
                        this.dataPointer = 0;
                    }
                    return;
                }
                if (subName === '__ERROR__') {
                    const code = Number(this.evaluate(callStmt.args[0]));
                    const err = this.runtimeError(`Error ${code}`);
                    (err as any).errorCode = code;
                    throw err;
                }
                if (subName === '__NAME__') {
                    const oldName = String(this.evaluate(callStmt.args[0])).toUpperCase();
                    const newName = String(this.evaluate(callStmt.args[1])).toUpperCase();
                    const content = this.virtualFiles.get(oldName);
                    if (content === undefined) {
                        throw this.runtimeError(`File not found: ${oldName}`);
                    }
                    this.virtualFiles.delete(oldName);
                    this.virtualFiles.set(newName, content);
                    return;
                }
                if (subName === '__DRAW__') {
                    const cmdString = String(this.evaluate(callStmt.args[0]));
                    this.executeDraw(cmdString);
                    return;
                }
                if (subName === '__KILL__') {
                    const fileName = String(this.evaluate(callStmt.args[0])).toUpperCase();
                    if (!this.virtualFiles.has(fileName)) {
                        throw this.runtimeError(`File not found: ${fileName}`);
                    }
                    this.virtualFiles.delete(fileName);
                    return;
                }
                if (subName === '__$DYNAMIC__') {
                    this.arrayAllocMode = 'dynamic';
                    return;
                }
                if (subName === '__$STATIC__') {
                    this.arrayAllocMode = 'static';
                    return;
                }
                if (subName === '__OPTION_BASE__') {
                    this.optionBase = Number(this.evaluate(callStmt.args[0])) === 1 ? 1 : 0;
                    return;
                }
                if (subName === '__DEFINT__') {
                    for (let i = 0; i < callStmt.args.length - 1; i += 2) {
                        const startCode = Number(this.evaluate(callStmt.args[i]));
                        const endCode = Number(this.evaluate(callStmt.args[i + 1]));
                        for (let c = startCode; c <= endCode; c++) {
                            this.defIntLetters.add(String.fromCharCode(c));
                        }
                    }
                    return;
                }
                if (subName === '__ERASE__') {
                    for (const arg of callStmt.args) {
                        if (arg.syntaxType === SyntaxType.Variable) {
                            const arrName = (arg as VariableExpression).name.toUpperCase();
                            if (this.dynamicArrays.has(arrName)) {
                                this.arrays.delete(arrName);
                                this.dynamicArrays.delete(arrName);
                            } else {
                                const arr = this.arrays.get(arrName);
                                if (arr) {
                                    const isString = arrName.endsWith('$');
                                    arr.data.fill(isString ? '' : 0);
                                }
                            }
                        }
                    }
                    return;
                }
                if (subName === '__SWAP__') {
                    if (callStmt.args.length === 2) {
                        const v1 = (callStmt.args[0] as VariableExpression).name;
                        const v2 = (callStmt.args[1] as VariableExpression).name;
                        const tmp = this.getVariable(v1);
                        this.setVariable(v1, this.getVariable(v2));
                        this.setVariable(v2, tmp);
                    }
                    return;
                }
                if (subName === '__CLEAR__') {
                    this.globalVars.clear(); this.arrays.clear(); this.defFns.clear();
                    this.dataPointer = 0; this.cursorRow = 1; this.cursorCol = 1;
                    return;
                }
                if (subName === '__ON_TIMER__') {
                    const interval = this.evaluateNumber(callStmt.args[0]);
                    const target = this.evaluate(callStmt.args[1]);
                    this.timerHandler = { interval, target: typeof target === 'number' ? target : String(target), lastFired: this.io.timer() };
                    return;
                }
                if (subName === '__ON_KEY__') {
                    const keyNum = this.evaluateNumber(callStmt.args[0]);
                    const target = this.evaluate(callStmt.args[1]);
                    this.keyHandlers.set(keyNum, { target: typeof target === 'number' ? target : String(target) });
                    return;
                }
                if (subName === '__TIMER_ON__') { this.timerEnabled = true; return; }
                if (subName === '__TIMER_OFF__') { this.timerEnabled = false; return; }
                if (subName === '__TIMER_STOP__') { this.timerEnabled = false; return; }
                if (subName === '__KEY_ON__') { this.keyEnabled = true; return; }
                if (subName === '__KEY_OFF__') { this.keyEnabled = false; return; }
                if (subName === '__KEY_STOP__') { this.keyEnabled = false; return; }
                if (subName === '__FIELD__') { this.executeField(callStmt.args); return; }
                if (subName === '__GET_FILE__') { this.executeGetFile(callStmt.args); return; }
                if (subName === '__PUT_FILE__') { this.executePutFile(callStmt.args); return; }
                if (subName === '__LSET__' || subName === '__RSET__') {
                    const varName = String(this.evaluate(callStmt.args[0]));
                    const value = String(this.evaluate(callStmt.args[1]));
                    const current = String(this.getVariable(varName));
                    const len = current.length;
                    if (subName === '__LSET__') {
                        this.setVariable(varName, value.substring(0, len).padEnd(len));
                    } else {
                        this.setVariable(varName, value.substring(0, len).padStart(len));
                    }
                    return;
                }
                const sub = this.subRoutines.get(subName);
                if (sub) {
                    const args = callStmt.args.map(a => this.evaluate(a));
                    this.callSubRoutineSync(sub, args, callStmt.args);
                    return;
                }
                break;
            }
            case SyntaxType.Read:
                this.executeRead(stmt as ReadStatement);
                break;
            case SyntaxType.ClearScreen: {
                const clsStmtS = stmt as ClearScreenStatement;
                const clsModeS = clsStmtS.mode ? Number(this.evaluate(clsStmtS.mode)) : 0;
                this.io.cls(clsModeS);
                if (clsModeS !== 1) {
                    this.cursorRow = 1;
                    this.cursorCol = 1;
                    this.cursorPendingWrap = false;
                }
                if (clsModeS !== 2) {
                    this.initScreenBuffer();
                }
                break;
            }
            case SyntaxType.End:
                throw new EndSignal();
            case SyntaxType.Label:
                break;
            case SyntaxType.SystemCommand:
                this.executeSystemCommandSync(stmt as SystemCommand);
                break;
            case SyntaxType.OnGoto:
                this.executeOnGoto(stmt as OnGotoStatement);
                break;
            case SyntaxType.Write:
                this.executeWrite(stmt as WriteStatement);
                break;
            case SyntaxType.DefFn:
                this.registerDefFn(stmt as DefFnStatement);
                break;
            case SyntaxType.SelectCase:
                this.executeSelectSync(stmt as SelectStatement);
                break;
            case SyntaxType.OpenFile:
                this.executeOpenFile(stmt as OpenFileStatement);
                break;
            case SyntaxType.CloseFile:
                this.executeCloseFile(stmt as CloseFileStatement);
                break;
            case SyntaxType.PrintFile:
                this.executePrintFile(stmt as PrintFileStatement);
                break;
            case SyntaxType.InputFile:
            case SyntaxType.LineInputFile:
                this.executeInputFile(stmt as InputFileStatement);
                break;
            default:
                break;
        }
    }

    private executeSelectSync(stmt: SelectStatement): void {
        const value = this.evaluate(stmt.expression);
        for (const caseClause of stmt.cases) {
            if (caseClause.isElse) {
                this.executeStatementsSync(caseClause.statements);
                return;
            }
            if (this.matchCaseTests(value, caseClause.tests)) {
                this.executeStatementsSync(caseClause.statements);
                return;
            }
        }
    }

    private matchCaseTests(value: QBValue, tests: CaseTest[]): boolean {
        for (const test of tests) {
            switch (test.kind) {
                case 'value':
                    if (value === this.evaluate(test.expression)) return true;
                    break;
                case 'range': {
                    const low = this.evaluate(test.low);
                    const high = this.evaluate(test.high);
                    if (typeof value === 'number' && typeof low === 'number' && typeof high === 'number') {
                        if (value >= low && value <= high) return true;
                    } else {
                        if (String(value) >= String(low) && String(value) <= String(high)) return true;
                    }
                    break;
                }
                case 'comparison': {
                    const caseVal = this.evaluate(test.expression);
                    const v = typeof value === 'number' ? value : String(value);
                    const c = typeof caseVal === 'number' ? caseVal : String(caseVal);
                    switch (test.operator) {
                        case '=': if (v === c) return true; break;
                        case '<>': if (v !== c) return true; break;
                        case '<': if (v < c) return true; break;
                        case '>': if (v > c) return true; break;
                        case '<=': if (v <= c) return true; break;
                        case '>=': if (v >= c) return true; break;
                    }
                    break;
                }
            }
        }
        return false;
    }

    private executePrintSync(stmt: PrintStatement): void {
        if (stmt.formatString) {
            this.executePrintUsing(stmt);
            return;
        }
        let output = '';
        for (const expr of stmt.expressions) {
            const value = this.evaluate(expr);
            if (typeof value === 'number') {
                output += (value >= 0 ? ' ' : '') + value.toString() + ' ';
            } else if (value === '\t') {
                const tabWidth = 14;
                const col = (this.cursorCol - 1) + output.length;
                const spaces = tabWidth - (col % tabWidth);
                output += ' '.repeat(spaces);
            } else {
                output += value.toString();
            }
        }
        if (stmt.newline) output += '\n';
        this.io.print(output);
        this.updateCursorFromPrint(output);
    }

    private executeIfSync(stmt: IfStatement): void {
        if (this.isTruthy(this.evaluate(stmt.condition))) {
            this.executeStatementsSync(stmt.thenStatements);
            return;
        }
        for (const clause of stmt.elseIfClauses) {
            if (this.isTruthy(this.evaluate(clause.condition))) {
                this.executeStatementsSync(clause.statements);
                return;
            }
        }
        if (stmt.elseStatements.length > 0) {
            this.executeStatementsSync(stmt.elseStatements);
        }
    }

    private static readonly SYNC_LOOP_LIMIT = 10_000_000;

    private executeForSync(stmt: ForLoopStatement): void {
        const startVal = this.evaluateNumber(stmt.start);
        const endVal = this.evaluateNumber(stmt.end);
        const stepVal = stmt.step ? this.evaluateNumber(stmt.step) : 1;
        if (stepVal === 0) throw this.runtimeError('Illegal function call', stmt.line);
        this.setVariable(stmt.variable, startVal);

        let iterations = 0;
        while (true) {
            if (++iterations > Interpreter.SYNC_LOOP_LIMIT) {
                throw this.runtimeError('Loop limit exceeded', stmt.line);
            }
            this.statementCounter += LOOP_OVERHEAD;
            const current = this.getVariable(stmt.variable) as number;
            if (stepVal > 0 && current > endVal) break;
            if (stepVal < 0 && current < endVal) break;
            try {
                this.executeStatementsSync(stmt.statements);
            } catch (e) {
                if (e instanceof GotoSignal && e.target === '__EXIT_FOR__') break;
                throw e;
            }
            this.setVariable(stmt.variable, (this.getVariable(stmt.variable) as number) + stepVal);
        }
    }

    private executeLoopSync(stmt: LoopStatement): void {
        switch (stmt.loopType) {
            case LoopStatementType.While:
            case LoopStatementType.DoWhile:
                while (this.isTruthy(this.evaluate(stmt.condition))) {
                    try { this.executeStatementsSync(stmt.statements); }
                    catch (e) { if (e instanceof GotoSignal && e.target === '__EXIT_DO__') return; throw e; }
                }
                break;
            case LoopStatementType.DoUntil:
                while (!this.isTruthy(this.evaluate(stmt.condition))) {
                    try { this.executeStatementsSync(stmt.statements); }
                    catch (e) { if (e instanceof GotoSignal && e.target === '__EXIT_DO__') return; throw e; }
                }
                break;
            case LoopStatementType.LoopWhile:
                do {
                    try { this.executeStatementsSync(stmt.statements); }
                    catch (e) { if (e instanceof GotoSignal && e.target === '__EXIT_DO__') return; throw e; }
                } while (this.isTruthy(this.evaluate(stmt.condition)));
                break;
            case LoopStatementType.LoopUntil:
                do {
                    try { this.executeStatementsSync(stmt.statements); }
                    catch (e) { if (e instanceof GotoSignal && e.target === '__EXIT_DO__') return; throw e; }
                } while (!this.isTruthy(this.evaluate(stmt.condition)));
                break;
        }
    }

    private executeStatementsSync(stmts: Statement[]): void {
        for (const stmt of stmts) {
            this.executeStatementSync(stmt);
        }
    }

    private callSubRoutineSync(sub: SubRoutineDeclaration, args: QBValue[], argExprs?: Expression[]): void {
        const arrayAliases = this.setupArrayAliases(sub, argExprs);
        const scope = new Map<string, QBValue>();
        for (let i = 0; i < sub.parameters.length; i++) {
            scope.set(sub.parameters[i].name.toUpperCase(), args[i] ?? 0);
        }
        this.localVarsStack.push(scope);
        try {
            this.executeStatementsSync(sub.statements);
        } catch (e) {
            if (e instanceof GotoSignal && e.target === '__EXIT_SUB__') { /* ok */ } else throw e;
        } finally {
            this.localVarsStack.pop();
            if (argExprs) {
                this.writeBackByRef(sub, scope, argExprs);
            }
            this.removeArrayAliases(arrayAliases);
        }
    }

    private executeSystemCommandSync(cmd: SystemCommand): void {
        const args = cmd.args.map(a => this.evaluate(a));
        switch (cmd.commandType) {
            case SystemCommandType.Screen: this.io.screen(Number(args[0]) || 0); break;
            case SystemCommandType.Color: {
                const fgA = args[0], bgA = args.length > 1 ? args[1] : undefined;
                if (fgA !== undefined && fgA !== null) this.currentFgColor = Number(fgA);
                if (bgA !== undefined && bgA !== null) this.currentBgColor = Number(bgA);
                this.io.color(this.currentFgColor, bgA !== undefined && bgA !== null ? this.currentBgColor : undefined);
                break;
            }
            case SystemCommandType.Locate: {
                const row = args.length >= 1 && args[0] !== undefined && args[0] !== null ? Math.round(Number(args[0])) : this.cursorRow;
                const col = args.length >= 2 && args[1] !== undefined && args[1] !== null ? Math.round(Number(args[1])) : this.cursorCol;
                this.io.locate(row, col);
                this.cursorRow = row;
                this.cursorCol = col;
                this.cursorPendingWrap = false;
                break;
            }
            case SystemCommandType.Sound: this.io.sound(Number(args[0]) || 440, Number(args[1]) || 1); break;
            case SystemCommandType.Play: this.io.play(String(args[0])); break;
            case SystemCommandType.Beep: this.io.beep(); break;
            case SystemCommandType.Randomize: this.rngSeed = Number(args[0]) || Date.now(); MathFunctions.setSeed(this.rngSeed); break;
            case SystemCommandType.Line:
                if (args.length >= 5) {
                    const style = args.length >= 6 ? String(args[5]) : undefined;
                    this.io.line(this.mapX(Number(args[0])), this.mapY(Number(args[1])),
                        this.mapX(Number(args[2])), this.mapY(Number(args[3])), Number(args[4]), style);
                }
                break;
            case SystemCommandType.Circle: {
                if (args.length >= 4) {
                    const rawStart = args.length >= 5 ? args[4] : undefined;
                    const rawEnd = args.length >= 6 ? args[5] : undefined;
                    const rawAspect = args.length >= 7 ? args[6] : undefined;
                    const start = (rawStart !== undefined && rawStart !== null) ? Number(rawStart) : undefined;
                    const end = (rawEnd !== undefined && rawEnd !== null) ? Number(rawEnd) : undefined;
                    const aspect = (rawAspect !== undefined && rawAspect !== null) ? Number(rawAspect) : undefined;
                    const cx = this.mapX(Number(args[0]));
                    const cy = this.mapY(Number(args[1]));
                    const r = this.windowCoords
                        ? Math.abs(Number(args[2]) / (this.windowCoords.x2 - this.windowCoords.x1) * (this.io.getScreenWidth?.() ?? 640))
                        : Number(args[2]);
                    this.io.circle(cx, cy, r, Number(args[3]), start, end, aspect);
                }
                break;
            }
            case SystemCommandType.Paint: {
                if (args.length >= 3) {
                    const borderC = args.length >= 4 ? Number(args[3]) : undefined;
                    this.io.paint(this.mapX(Number(args[0])), this.mapY(Number(args[1])), Number(args[2]), borderC);
                }
                break;
            }
            case SystemCommandType.Pset:
                if (args.length >= 3) this.io.pset(this.mapX(Number(args[0])), this.mapY(Number(args[1])), Number(args[2]));
                break;
            case SystemCommandType.Preset:
                this.io.pset(this.mapX(Number(args[0])), this.mapY(Number(args[1])), args.length >= 3 ? Number(args[2]) : 0);
                break;
            case SystemCommandType.Palette:
                if (args.length >= 2) this.io.palette(Number(args[0]), Number(args[1]));
                break;
            case SystemCommandType.Poke: break;
            case SystemCommandType.Width:
                if (args.length >= 1) this.io.width(Number(args[0]), args.length >= 2 ? Number(args[1]) : undefined);
                break;
            case SystemCommandType.View:
                if (args.length >= 2) this.io.viewPrint(Number(args[0]), Number(args[1]));
                else if (args.length === 0) this.io.viewPrint();
                break;
            case SystemCommandType.Get: {
                if (cmd.args.length >= 5) {
                    const x1 = Number(args[0]);
                    const y1 = Number(args[1]);
                    const x2 = Number(args[2]);
                    const y2 = Number(args[3]);
                    const arrayExpr = cmd.args[4];
                    const arrayName = (arrayExpr as VariableExpression).name ?? String(args[4]);
                    const spriteData = this.io.getSprite(x1, y1, x2, y2);
                    const key = arrayName.toUpperCase();
                    const arr: QBArray = { dimensions: [spriteData.length], data: spriteData };
                    this.arrays.set(key, arr);
                }
                break;
            }
            case SystemCommandType.Put: {
                if (cmd.args.length >= 3) {
                    const px = Number(args[0]);
                    const py = Number(args[1]);
                    const arrayExpr = cmd.args[2];
                    const arrayName = (arrayExpr as VariableExpression).name ?? String(args[2]);
                    const action = cmd.args.length >= 4 ? String(args[3]) : 'XOR';
                    const key = arrayName.toUpperCase();
                    const arr = this.arrays.get(key);
                    if (arr) {
                        this.io.putSprite(px, py, arr.data.map(Number), action);
                    }
                }
                break;
            }
            case SystemCommandType.Sleep:
                // Can't truly sleep in sync context; no-op
                break;
            case SystemCommandType.Window:
                if (args.length >= 4) {
                    this.windowCoords = {
                        x1: Number(args[0]), y1: Number(args[1]),
                        x2: Number(args[2]), y2: Number(args[3]),
                    };
                } else {
                    this.windowCoords = null;
                }
                break;
            default: break;
        }
    }

    // ── Variable management ────────────────────────────────────

    private getVariable(name: string): QBValue {
        const key = name.toUpperCase();

        // SHARED variables bypass local scope (both per-SUB SHARED and module-level DIM SHARED)
        if (this.localVarsStack.length > 0 && (this.sharedVars.has(key) || this.dimSharedVars.has(key))) {
            if (this.globalVars.has(key)) return this.globalVars.get(key)!;
            return this.isStringVariable(name) ? '' : 0;
        }

        // Check local scopes (innermost first)
        for (let i = this.localVarsStack.length - 1; i >= 0; i--) {
            const scope = this.localVarsStack[i];
            if (scope.has(key)) {
                return scope.get(key)!;
            }
        }

        // Check global
        if (this.globalVars.has(key)) {
            return this.globalVars.get(key)!;
        }

        // Default values: 0 for numeric, "" for string
        return this.isStringVariable(name) ? '' : 0;
    }

    private setVariable(name: string, value: QBValue): void {
        const key = name.toUpperCase();

        // DEFINT coercion: if variable's first letter is in the DEFINT range
        // and it has no explicit type suffix, round numeric values to integer
        if (typeof value === 'number' && this.defIntLetters.size > 0) {
            const lastChar = key[key.length - 1];
            const hasTypeSuffix = lastChar === '$' || lastChar === '#' || lastChar === '!' || lastChar === '&' || lastChar === '%';
            if (!hasTypeSuffix) {
                // Check first letter of the base variable name (strip compound TYPE field prefix)
                const dotIdx = key.indexOf('.');
                const baseName = dotIdx >= 0 ? key.substring(dotIdx + 1) : key;
                const firstLetter = baseName[0];
                if (firstLetter && this.defIntLetters.has(firstLetter)) {
                    value = Math.round(value);
                }
            }
        }

        // SHARED variables bypass local scope (both per-SUB SHARED and module-level DIM SHARED)
        if (this.localVarsStack.length > 0 && (this.sharedVars.has(key) || this.dimSharedVars.has(key))) {
            this.globalVars.set(key, value);
            return;
        }

        // Set in local scope if it exists there
        for (let i = this.localVarsStack.length - 1; i >= 0; i--) {
            const scope = this.localVarsStack[i];
            if (scope.has(key)) {
                scope.set(key, value);
                return;
            }
        }

        // If we're in a local scope, set in the current local scope
        if (this.localVarsStack.length > 0) {
            this.localVarsStack[this.localVarsStack.length - 1].set(key, value);
            return;
        }

        // Set global
        this.globalVars.set(key, value);
    }

    private autoCreateArray(name: string, indices: number[]): QBArray {
        const key = name.toUpperCase();
        const dims = indices.map(i => Math.max(i + 1, 11));
        let totalSize = 1;
        for (const d of dims) totalSize *= d;
        const defaultValue: QBValue = this.isStringVariable(name) ? '' : 0;
        const arr: QBArray = { dimensions: dims, data: new Array(totalSize).fill(defaultValue) };
        this.arrays.set(key, arr);
        return arr;
    }

    private getArrayElement(name: string, indices: number[]): QBValue {
        const key = name.toUpperCase();
        const arr = this.arrays.get(key) ?? this.autoCreateArray(name, indices);
        return this.getArrayElementFromArr(arr, indices);
    }

    private getArrayElementFromArr(arr: QBArray, indices: number[]): QBValue {
        const idx = this.computeArrayIndex(arr, indices);
        return arr.data[idx] ?? 0;
    }

    private setArrayElement(name: string, indices: number[], value: QBValue): void {
        const key = name.toUpperCase();
        // DEFINT coercion for array elements
        if (typeof value === 'number' && this.defIntLetters.size > 0) {
            const lastChar = key[key.length - 1];
            const hasTypeSuffix = lastChar === '$' || lastChar === '#' || lastChar === '!' || lastChar === '&' || lastChar === '%';
            if (!hasTypeSuffix && key[0] && this.defIntLetters.has(key[0])) {
                value = Math.round(value);
            }
        }
        const arr = this.arrays.get(key) ?? this.autoCreateArray(name, indices);
        const idx = this.computeArrayIndex(arr, indices);
        arr.data[idx] = value;
    }

    private computeArrayIndex(arr: QBArray, indices: number[]): number {
        if (indices.length === 0) return 0; // whole-array reference (e.g., arr() in CALL)
        if (indices.length !== arr.dimensions.length) {
            throw this.runtimeError(`Wrong number of dimensions: expected ${arr.dimensions.length}, got ${indices.length}`);
        }
        let idx = 0;
        let multiplier = 1;
        for (let i = indices.length - 1; i >= 0; i--) {
            const lowerBound = arr.lowerBounds?.[i] ?? this.optionBase;
            const adjusted = indices[i] - lowerBound;
            if (adjusted < 0 || adjusted >= arr.dimensions[i]) {
                throw this.runtimeError(`Subscript out of range: index ${indices[i]} in dimension ${i + 1} (bounds ${lowerBound} to ${lowerBound + arr.dimensions[i] - 1})`);
            }
            idx += adjusted * multiplier;
            multiplier *= arr.dimensions[i];
        }
        return idx;
    }

    private isStringVariable(name: string): boolean {
        return name.endsWith('$');
    }

    private isTruthy(value: QBValue): boolean {
        if (typeof value === 'number') return value !== 0;
        if (typeof value === 'string') return value.length > 0;
        return false;
    }

    // ── DATA collection ────────────────────────────────────────

    private collectData(stmts: Statement[]): void {
        for (const stmt of stmts) {
            if (stmt.syntaxType === SyntaxType.Label) {
                const label = String((stmt as LabelStatement).label).toUpperCase();
                this.dataLabelMap.set(label, this.dataValues.length);
            }
            if (stmt.syntaxType === SyntaxType.Data) {
                this.dataValues.push(...(stmt as DataStatement).values);
            }
            // Recurse into structured statements
            if (stmt.syntaxType === SyntaxType.IfStatement) {
                const ifStmt = stmt as IfStatement;
                this.collectData(ifStmt.thenStatements);
                for (const clause of ifStmt.elseIfClauses) {
                    this.collectData(clause.statements);
                }
                this.collectData(ifStmt.elseStatements);
            }
            if (stmt.syntaxType === SyntaxType.ForLoop) {
                this.collectData((stmt as ForLoopStatement).statements);
            }
            if (stmt.syntaxType === SyntaxType.Loop) {
                this.collectData((stmt as LoopStatement).statements);
            }
        }
    }

    // ── File I/O ─────────────────────────────────────────────────

    private async executeOpenFile(stmt: OpenFileStatement): Promise<void> {
        const fileName = String(await this.evaluateAsync(stmt.fileName));
        const fileNum = await this.evaluateNumberAsync(stmt.fileNumber);
        const mode = stmt.mode;

        if (this.fileChannels.has(fileNum)) {
            throw this.runtimeError(`File #${fileNum} is already open`);
        }

        const recordLength = stmt.recordLength ? this.evaluateNumber(stmt.recordLength) : 128;

        const channel: FileChannel = {
            mode,
            name: fileName,
            data: [],
            position: 0,
            output: [],
            recordLength,
            binaryData: new Uint8Array(0),
            fields: [],
        };

        // For INPUT mode, try to load existing file data from the virtual filesystem
        if (mode === 'INPUT') {
            const existing = this.virtualFiles.get(fileName);
            if (existing !== undefined) {
                channel.data = existing.split('\n');
                // Remove trailing empty element from split (file ends with newline)
                if (channel.data.length > 0 && channel.data[channel.data.length - 1] === '') {
                    channel.data.pop();
                }
            }
        } else if (mode === 'APPEND') {
            const existing = this.virtualFiles.get(fileName);
            if (existing !== undefined) {
                channel.output = existing.split('\n');
                // Remove trailing empty element from split
                if (channel.output.length > 0 && channel.output[channel.output.length - 1] === '') {
                    channel.output.pop();
                }
            }
        } else if (mode === 'RANDOM' || mode === 'BINARY') {
            // Load existing binary data from virtual filesystem
            const existing = this.virtualFiles.get(fileName);
            if (existing !== undefined) {
                const encoder = new TextEncoder();
                channel.binaryData = encoder.encode(existing);
            }
        }

        this.fileChannels.set(fileNum, channel);
    }

    private executeCloseFile(stmt: CloseFileStatement): void {
        if (stmt.fileNumbers.length === 0) {
            // CLOSE with no args — close all files
            for (const [num, channel] of this.fileChannels) {
                this.flushFileChannel(channel);
            }
            this.fileChannels.clear();
            return;
        }

        for (const expr of stmt.fileNumbers) {
            const fileNum = this.evaluateNumber(expr);
            const channel = this.fileChannels.get(fileNum);
            if (channel) {
                this.flushFileChannel(channel);
                this.fileChannels.delete(fileNum);
            }
        }
    }

    private async executePrintFile(stmt: PrintFileStatement): Promise<void> {
        const fileNum = this.evaluateNumber(stmt.fileNumber);
        const channel = this.fileChannels.get(fileNum);
        if (!channel) throw this.runtimeError(`File #${fileNum} is not open`);
        if (channel.mode === 'INPUT') throw this.runtimeError(`File #${fileNum} is open for INPUT`);

        if (stmt.formatString) {
            const format = String(await this.evaluateAsync(stmt.formatString));
            const values = await this.evaluateAllAsync(stmt.expressions);
            channel.output.push(this.formatUsing(format, values));
        } else {
            let output = '';
            for (const expr of stmt.expressions) {
                const val = await this.evaluateAsync(expr);
                if (val === '\t') {
                    // Tab separator (comma in PRINT #): pad to 14-char zones
                    const tabWidth = 14;
                    const spaces = tabWidth - (output.length % tabWidth);
                    output += ' '.repeat(spaces);
                } else if (typeof val === 'number') {
                    output += (val >= 0 ? ' ' : '') + val.toString() + ' ';
                } else {
                    output += String(val);
                }
            }
            channel.output.push(output);
        }
    }

    private executeInputFile(stmt: InputFileStatement): void {
        const fileNum = this.evaluateNumber(stmt.fileNumber);
        const channel = this.fileChannels.get(fileNum);
        if (!channel) throw this.runtimeError(`File #${fileNum} is not open`);
        if (channel.mode !== 'INPUT') throw this.runtimeError(`File #${fileNum} is not open for INPUT`);

        if (stmt.isLineInput) {
            // LINE INPUT #n, var$ — read entire line
            if (channel.position >= channel.data.length) {
                throw this.runtimeError('Input past end of file');
            }
            const line = channel.data[channel.position++];
            this.setVariable(stmt.variables[0], this.isStringVariable(stmt.variables[0]) ? line : (parseFloat(line) || 0));
        } else {
            // INPUT #n, var1, var2 — read comma-delimited values from current line
            if (channel.position >= channel.data.length) {
                throw this.runtimeError('Input past end of file');
            }
            const line = channel.data[channel.position++];
            const parts = line.split(',');
            for (let i = 0; i < stmt.variables.length; i++) {
                const varName = stmt.variables[i];
                const val = (parts[i] ?? '').trim();
                if (this.isStringVariable(varName)) {
                    // Strip surrounding quotes if present
                    this.setVariable(varName, val.replace(/^"|"$/g, ''));
                } else {
                    this.setVariable(varName, parseFloat(val) || 0);
                }
            }
        }
    }

    private flushFileChannel(channel: FileChannel): void {
        if (channel.mode === 'OUTPUT' || channel.mode === 'APPEND') {
            this.virtualFiles.set(channel.name, channel.output.join('\n') + (channel.output.length > 0 ? '\n' : ''));
        } else if (channel.mode === 'RANDOM' || channel.mode === 'BINARY') {
            const decoder = new TextDecoder();
            this.virtualFiles.set(channel.name, decoder.decode(channel.binaryData));
        }
    }

    private executeField(args: Expression[]): void {
        // args: [fileNumber, width1, varName1, width2, varName2, ...]
        const fileNum = this.evaluateNumber(args[0]);
        const channel = this.fileChannels.get(fileNum);
        if (!channel) throw this.runtimeError(`File #${fileNum} is not open`);
        if (channel.mode !== 'RANDOM') throw this.runtimeError(`FIELD requires RANDOM mode`);

        channel.fields = [];
        for (let i = 1; i < args.length; i += 2) {
            const width = this.evaluateNumber(args[i]);
            const varName = String(this.evaluate(args[i + 1])).toUpperCase();
            channel.fields.push({ width, varName });
            // Initialize the field variable with spaces of the proper width
            this.setVariable(varName, ' '.repeat(width));
        }
    }

    private executeGetFile(args: Expression[]): void {
        // GET #n [, recnum]
        const fileNum = this.evaluateNumber(args[0]);
        const channel = this.fileChannels.get(fileNum);
        if (!channel) throw this.runtimeError(`File #${fileNum} is not open`);

        if (channel.mode === 'RANDOM') {
            const recNum = args.length > 1 ? this.evaluateNumber(args[1]) : channel.position + 1;
            const offset = (recNum - 1) * channel.recordLength;
            channel.position = recNum;

            // Read record from binary data into field variables
            for (const field of channel.fields) {
                let value = '';
                for (let i = 0; i < field.width; i++) {
                    const byteIndex = offset + this.fieldOffset(channel, field.varName) + i;
                    value += byteIndex < channel.binaryData.length
                        ? String.fromCharCode(channel.binaryData[byteIndex])
                        : ' ';
                }
                this.setVariable(field.varName, value);
            }
        } else if (channel.mode === 'BINARY') {
            const pos = args.length > 1 ? this.evaluateNumber(args[1]) : channel.position + 1;
            channel.position = pos;
        }
    }

    private executePutFile(args: Expression[]): void {
        // PUT #n [, recnum]
        const fileNum = this.evaluateNumber(args[0]);
        const channel = this.fileChannels.get(fileNum);
        if (!channel) throw this.runtimeError(`File #${fileNum} is not open`);

        if (channel.mode === 'RANDOM') {
            const recNum = args.length > 1 ? this.evaluateNumber(args[1]) : channel.position + 1;
            const offset = (recNum - 1) * channel.recordLength;
            channel.position = recNum;

            // Ensure buffer is large enough
            const neededSize = offset + channel.recordLength;
            if (channel.binaryData.length < neededSize) {
                const newData = new Uint8Array(neededSize);
                newData.set(channel.binaryData);
                // Fill new space with spaces (ASCII 32)
                for (let i = channel.binaryData.length; i < neededSize; i++) newData[i] = 32;
                channel.binaryData = newData;
            }

            // Write field variables into binary data
            for (const field of channel.fields) {
                const value = String(this.getVariable(field.varName));
                const fieldOffset = this.fieldOffset(channel, field.varName);
                for (let i = 0; i < field.width; i++) {
                    channel.binaryData[offset + fieldOffset + i] =
                        i < value.length ? value.charCodeAt(i) : 32;
                }
            }
        } else if (channel.mode === 'BINARY') {
            const pos = args.length > 1 ? this.evaluateNumber(args[1]) : channel.position + 1;
            channel.position = pos;
        }
    }

    // ── Screen buffer ──

    private initScreenBuffer(): void {
        this.screenBuffer = [];
        for (let r = 0; r < this.screenRows; r++) {
            const row: { char: number; attr: number }[] = [];
            for (let c = 0; c < this.screenCols; c++) {
                row.push({ char: 32, attr: 7 }); // space, default color
            }
            this.screenBuffer.push(row);
        }
    }

    private writeToScreenBuffer(row: number, col: number, charCode: number): void {
        if (!this.screenBuffer.length) this.initScreenBuffer();
        const r = row - 1; // 1-based to 0-based
        const c = col - 1;
        if (r >= 0 && r < this.screenRows && c >= 0 && c < this.screenCols) {
            const attr = (this.currentBgColor << 4) | this.currentFgColor;
            this.screenBuffer[r][c] = { char: charCode, attr };
        }
    }

    // ── WINDOW coordinate mapping ──

    private mapX(logicalX: number): number {
        if (!this.windowCoords) return logicalX;
        const { x1, x2 } = this.windowCoords;
        const physWidth = this.io.getScreenWidth?.() ?? 640;
        return Math.round((logicalX - x1) / (x2 - x1) * (physWidth - 1));
    }

    private mapY(logicalY: number): number {
        if (!this.windowCoords) return logicalY;
        const { y1, y2 } = this.windowCoords;
        const physHeight = this.io.getScreenHeight?.() ?? 400;
        // Y is inverted: logical y1 (bottom) → physical bottom, y2 (top) → physical top
        return Math.round((1 - (logicalY - y1) / (y2 - y1)) * (physHeight - 1));
    }

    private fieldOffset(channel: FileChannel, varName: string): number {
        let offset = 0;
        for (const field of channel.fields) {
            if (field.varName === varName) return offset;
            offset += field.width;
        }
        return 0;
    }

    // ── Built-in function registry ─────────────────────────────

    private createBuiltins(): Map<string, (...args: QBValue[]) => QBValue> {
        const fns = new Map<string, (...args: QBValue[]) => QBValue>();

        // Math functions
        fns.set('ABS', (n) => MathFunctions.abs(Number(n)));
        fns.set('ATN', (n) => MathFunctions.atn(Number(n)));
        fns.set('COS', (n) => MathFunctions.cos(Number(n)));
        fns.set('SIN', (n) => MathFunctions.sin(Number(n)));
        fns.set('TAN', (n) => MathFunctions.tan(Number(n)));
        fns.set('SQR', (n) => MathFunctions.sqr(Number(n)));
        fns.set('INT', (n) => MathFunctions.int(Number(n)));
        fns.set('FIX', (n) => MathFunctions.fix(Number(n)));
        fns.set('SGN', (n) => MathFunctions.sgn(Number(n)));
        fns.set('LOG', (n) => MathFunctions.log(Number(n)));
        fns.set('EXP', (n) => MathFunctions.exp(Number(n)));
        fns.set('RND', (n) => MathFunctions.rnd(Number(n ?? 1)));
        fns.set('CINT', (n) => MathFunctions.cint(Number(n)));
        fns.set('CLNG', (n) => Math.round(Number(n)));
        fns.set('CSNG', (n) => Number(n));
        fns.set('CDBL', (n) => Number(n));

        // String functions
        fns.set('LEN', (s) => StringFunctions.len(String(s)));
        fns.set('LEFT$', (s, n) => StringFunctions.left(String(s), Number(n)));
        fns.set('RIGHT$', (s, n) => StringFunctions.right(String(s), Number(n)));
        fns.set('MID$', (s, start, len) => {
            if (len !== undefined) {
                return StringFunctions.mid(String(s), Number(start), Number(len));
            }
            return StringFunctions.mid(String(s), Number(start));
        });
        fns.set('INSTR', (...args) => {
            if (args.length === 3) {
                return StringFunctions.instr(Number(args[0]), String(args[1]), String(args[2]));
            }
            return StringFunctions.instr(String(args[0]), String(args[1]));
        });
        fns.set('LTRIM$', (s) => StringFunctions.ltrim(String(s)));
        fns.set('RTRIM$', (s) => StringFunctions.rtrim(String(s)));
        fns.set('UCASE$', (s) => StringFunctions.ucase(String(s)));
        fns.set('LCASE$', (s) => StringFunctions.lcase(String(s)));
        fns.set('STR$', (n) => StringFunctions.str(Number(n)));
        fns.set('VAL', (s) => StringFunctions.val(String(s)));
        fns.set('CHR$', (n) => StringFunctions.chr(Number(n)));
        fns.set('ASC', (s) => StringFunctions.asc(String(s)));
        fns.set('STRING$', (n, c) => StringFunctions.string$(Number(n), typeof c === 'number' ? c : String(c)));
        fns.set('SPACE$', (n) => StringFunctions.space(Number(n)));

        // Also register without $ suffix for lookups
        fns.set('LEFT', fns.get('LEFT$')!);
        fns.set('RIGHT', fns.get('RIGHT$')!);
        fns.set('MID', fns.get('MID$')!);
        fns.set('LTRIM', fns.get('LTRIM$')!);
        fns.set('RTRIM', fns.get('RTRIM$')!);
        fns.set('UCASE', fns.get('UCASE$')!);
        fns.set('LCASE', fns.get('LCASE$')!);
        fns.set('STR', fns.get('STR$')!);
        fns.set('CHR', fns.get('CHR$')!);
        fns.set('STRING', fns.get('STRING$')!);
        fns.set('SPACE', fns.get('SPACE$')!);

        // System functions — TIMER uses simulated clock for 486-era calibration
        fns.set('TIMER', () => this.getSimulatedTimer());
        fns.set('INKEY$', () => this.io.inkey());
        fns.set('INKEY', () => this.io.inkey());
        fns.set('INPUT$', (n) => {
            // INPUT$(n) — read n characters from keyboard (non-blocking, reads from key queue)
            const count = Math.trunc(Number(n));
            let result = '';
            for (let i = 0; i < count; i++) {
                const ch = this.io.inkey();
                if (ch) result += ch; else break;
            }
            return result;
        });
        fns.set('POINT', (x, y) => this.io.point(Number(x), Number(y)));
        fns.set('PEEK', () => 0); // stub
        fns.set('LBOUND', (...args) => {
            const name = String(args[0]).toUpperCase();
            const arr = this.arrays.get(name);
            if (!arr) return this.optionBase;
            const dim = args.length > 1 ? Number(args[1]) - 1 : 0;
            if (dim < 0 || dim >= arr.dimensions.length) return this.optionBase;
            return arr.lowerBounds?.[dim] ?? this.optionBase;
        });
        fns.set('UBOUND', (...args) => {
            const name = String(args[0]).toUpperCase();
            const arr = this.arrays.get(name);
            if (!arr) return 0;
            const dim = args.length > 1 ? Number(args[1]) - 1 : 0;
            const lowerBound = arr.lowerBounds?.[dim] ?? this.optionBase;
            return lowerBound + (arr.dimensions[dim] ?? 0) - 1;
        });
        fns.set('TAB', (n) => {
            const spaces = Math.max(0, Number(n) - 1);
            return ' '.repeat(spaces);
        });
        fns.set('SPC', (n) => ' '.repeat(Number(n)));

        // Error handling functions
        fns.set('ERR', () => this.lastError?.code ?? 0);
        fns.set('ERL', () => this.lastError?.line ?? 0);

        // Conversion functions
        fns.set('HEX$', (n) => Math.trunc(Number(n)).toString(16).toUpperCase());
        fns.set('HEX', fns.get('HEX$')!);
        fns.set('OCT$', (n) => Math.trunc(Number(n)).toString(8));
        fns.set('OCT', fns.get('OCT$')!);

        // Date/Time functions
        fns.set('DATE$', () => {
            const d = new Date();
            const mm = String(d.getMonth() + 1).padStart(2, '0');
            const dd = String(d.getDate()).padStart(2, '0');
            const yyyy = d.getFullYear();
            return `${mm}-${dd}-${yyyy}`;
        });
        fns.set('DATE', fns.get('DATE$')!);
        fns.set('TIME$', () => {
            const d = new Date();
            const hh = String(d.getHours()).padStart(2, '0');
            const mm = String(d.getMinutes()).padStart(2, '0');
            const ss = String(d.getSeconds()).padStart(2, '0');
            return `${hh}:${mm}:${ss}`;
        });
        fns.set('TIME', fns.get('TIME$')!);

        // Additional math
        fns.set('CSRLIN', () => this.cursorRow);
        fns.set('POS', () => this.cursorCol);
        fns.set('FREEFILE', () => {
            for (let i = 1; i <= 255; i++) {
                if (!this.fileChannels.has(i)) return i;
            }
            return 0;
        });
        fns.set('EOF', (n) => {
            const ch = this.fileChannels.get(Number(n));
            if (!ch) return -1;
            return ch.position >= ch.data.length ? -1 : 0;
        });
        fns.set('LOF', (n) => {
            const ch = this.fileChannels.get(Number(n));
            if (!ch) return 0;
            if (ch.mode === 'RANDOM' || ch.mode === 'BINARY') {
                return ch.binaryData.length;
            }
            return ch.data.join('\n').length;
        });
        fns.set('SEEK', (n) => {
            const ch = this.fileChannels.get(Number(n));
            if (!ch) return 0;
            return ch.position + 1; // 1-based
        });
        fns.set('LOC', (n) => {
            const ch = this.fileChannels.get(Number(n));
            if (!ch) return 0;
            return ch.position;
        });

        // Compatibility stubs
        fns.set('COMMAND$', () => '');
        fns.set('COMMAND', () => '');
        fns.set('ENVIRON$', () => '');
        fns.set('ENVIRON', () => '');
        fns.set('LPOS', () => 1);
        fns.set('FRE', () => 65536); // Free memory stub

        // DOS/hardware stubs — return 0 for browser compatibility
        fns.set('SADD', () => 0);     // String address
        fns.set('VARPTR', () => 0);   // Variable pointer
        fns.set('VARSEG', () => 0);   // Variable segment
        fns.set('SETMEM', () => 0);   // Set memory
        fns.set('STRIG', () => 0);    // Joystick trigger
        fns.set('PEN', () => 0);      // Light pen
        fns.set('PCOPY', () => 0);    // Page copy (stub)

        // Binary conversion functions (for RANDOM file I/O)
        fns.set('MKI$', (n) => {
            const v = Math.trunc(Number(n));
            return String.fromCharCode(v & 0xFF, (v >> 8) & 0xFF);
        });
        fns.set('MKL$', (n) => {
            const v = Math.trunc(Number(n));
            return String.fromCharCode(v & 0xFF, (v >> 8) & 0xFF, (v >> 16) & 0xFF, (v >> 24) & 0xFF);
        });
        fns.set('MKS$', (n) => {
            const buf = new ArrayBuffer(4);
            new Float32Array(buf)[0] = Number(n);
            const bytes = new Uint8Array(buf);
            return String.fromCharCode(bytes[0], bytes[1], bytes[2], bytes[3]);
        });
        fns.set('MKD$', (n) => {
            const buf = new ArrayBuffer(8);
            new Float64Array(buf)[0] = Number(n);
            const bytes = new Uint8Array(buf);
            let s = '';
            for (let i = 0; i < 8; i++) s += String.fromCharCode(bytes[i]);
            return s;
        });
        fns.set('CVI', (s) => {
            const str = String(s);
            const lo = str.charCodeAt(0) || 0;
            const hi = str.charCodeAt(1) || 0;
            const v = lo | (hi << 8);
            return v > 32767 ? v - 65536 : v; // signed 16-bit
        });
        fns.set('CVL', (s) => {
            const str = String(s);
            let v = 0;
            for (let i = 0; i < 4; i++) v |= ((str.charCodeAt(i) || 0) << (i * 8));
            return v | 0; // signed 32-bit
        });
        fns.set('CVS', (s) => {
            const str = String(s);
            const buf = new Uint8Array(4);
            for (let i = 0; i < 4; i++) buf[i] = str.charCodeAt(i) || 0;
            return new Float32Array(buf.buffer)[0];
        });
        fns.set('CVD', (s) => {
            const str = String(s);
            const buf = new Uint8Array(8);
            for (let i = 0; i < 8; i++) buf[i] = str.charCodeAt(i) || 0;
            return new Float64Array(buf.buffer)[0];
        });
        // Register without $ suffix
        fns.set('MKI', fns.get('MKI$')!);
        fns.set('MKL', fns.get('MKL$')!);
        fns.set('MKS', fns.get('MKS$')!);
        fns.set('MKD', fns.get('MKD$')!);

        return fns;
    }

    // ── DRAW command ──────────────────────────────────────────────

    private drawX: number = 160;
    private drawY: number = 100;
    private drawAngle: number = 0; // 0-3, rotates 90° clockwise each step
    private drawScale: number = 4; // scale factor (default 4 = 1:1 in QBasic)
    private drawColor: number = 15;

    private executeDraw(cmdString: string): void {
        let i = 0;
        const s = cmdString.toUpperCase();

        const readNum = (): number => {
            let neg = false;
            if (i < s.length && s[i] === '-') { neg = true; i++; }
            else if (i < s.length && s[i] === '+') { i++; }
            let num = 0;
            let hasDigit = false;
            while (i < s.length && s[i] >= '0' && s[i] <= '9') {
                num = num * 10 + (s.charCodeAt(i) - 48);
                i++;
                hasDigit = true;
            }
            return hasDigit ? (neg ? -num : num) : 1;
        };

        // Direction vectors: [dx, dy] for each cardinal/diagonal move
        // U=up D=down L=left R=right E=up-right F=down-right G=down-left H=up-left
        const dirs: Record<string, [number, number]> = {
            'U': [0, -1], 'D': [0, 1], 'L': [-1, 0], 'R': [1, 0],
            'E': [1, -1], 'F': [1, 1], 'G': [-1, 1], 'H': [-1, -1],
        };

        const rotateDir = (dx: number, dy: number): [number, number] => {
            for (let r = 0; r < this.drawAngle; r++) {
                [dx, dy] = [-dy, dx]; // 90° clockwise
            }
            return [dx, dy];
        };

        while (i < s.length) {
            // Skip whitespace and semicolons
            while (i < s.length && (s[i] === ' ' || s[i] === ';')) i++;
            if (i >= s.length) break;

            let penUp = false;
            let returnToStart = false;

            // Prefix modifiers
            while (i < s.length && (s[i] === 'B' || s[i] === 'N')) {
                if (s[i] === 'B') { penUp = true; i++; }
                if (i < s.length && s[i] === 'N') { returnToStart = true; i++; }
            }

            const cmd = s[i];
            i++;

            if (cmd in dirs) {
                const dist = readNum();
                const scaledDist = (dist * this.drawScale) / 4;
                let [dx, dy] = dirs[cmd];
                [dx, dy] = rotateDir(dx, dy);
                const endX = this.drawX + dx * scaledDist;
                const endY = this.drawY + dy * scaledDist;
                if (!penUp) {
                    this.io.line(Math.round(this.drawX), Math.round(this.drawY),
                                Math.round(endX), Math.round(endY), this.drawColor);
                }
                const saveX = this.drawX, saveY = this.drawY;
                this.drawX = endX;
                this.drawY = endY;
                if (returnToStart) {
                    this.drawX = saveX;
                    this.drawY = saveY;
                }
            } else if (cmd === 'M') {
                // Move: M x,y (relative if signed, absolute otherwise)
                const relative = i < s.length && (s[i] === '+' || s[i] === '-');
                const mx = readNum();
                if (i < s.length && s[i] === ',') i++;
                const my = readNum();
                const endX = relative ? this.drawX + mx : mx;
                const endY = relative ? this.drawY + my : my;
                if (!penUp) {
                    this.io.line(Math.round(this.drawX), Math.round(this.drawY),
                                Math.round(endX), Math.round(endY), this.drawColor);
                }
                const saveX = this.drawX, saveY = this.drawY;
                this.drawX = endX;
                this.drawY = endY;
                if (returnToStart) {
                    this.drawX = saveX;
                    this.drawY = saveY;
                }
            } else if (cmd === 'C') {
                this.drawColor = readNum();
            } else if (cmd === 'A') {
                this.drawAngle = readNum() % 4;
            } else if (cmd === 'S') {
                this.drawScale = readNum();
            } else if (cmd === 'T') {
                // TA n — turn angle (degrees), skip for now
                if (i < s.length && s[i] === 'A') {
                    i++;
                    readNum(); // consume angle value
                }
            }
            // Skip unknown characters
        }
    }
}
