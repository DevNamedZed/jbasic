// SymbolBrowser — parses the current source and displays an outline of
// SUBs, FUNCTIONs, TYPEs, CONSTs, and labels. Click to navigate.

export interface SymbolInfo {
    name: string;
    kind: 'sub' | 'function' | 'type' | 'const' | 'label';
    line: number; // 1-based
}

export type NavigateCallback = (line: number) => void;

export default class SymbolBrowser {
    private container: HTMLElement;
    private listEl: HTMLElement;
    private visible: boolean = false;
    private onNavigate: NavigateCallback;
    private updateTimer: ReturnType<typeof setTimeout> | null = null;
    private lastSymbols: SymbolInfo[] = [];

    constructor(container: HTMLElement, onNavigate: NavigateCallback) {
        this.container = container;
        this.onNavigate = onNavigate;

        this.container.className = 'symbol-browser';
        this.container.style.display = 'none';

        const header = document.createElement('div');
        header.className = 'symbol-header';
        header.textContent = 'Outline';
        this.container.appendChild(header);

        this.listEl = document.createElement('div');
        this.listEl.className = 'symbol-list';
        this.container.appendChild(this.listEl);
    }

    show(): void {
        this.visible = true;
        this.container.style.display = 'flex';
    }

    hide(): void {
        this.visible = false;
        this.container.style.display = 'none';
    }

    toggle(): void {
        if (this.visible) this.hide(); else this.show();
    }

    get isVisible(): boolean {
        return this.visible;
    }

    scheduleUpdate(source: string): void {
        if (this.updateTimer !== null) clearTimeout(this.updateTimer);
        this.updateTimer = setTimeout(() => {
            this.updateSymbols(source);
            this.updateTimer = null;
        }, 500);
    }

    updateSymbols(source: string): void {
        const symbols = this.extractSymbols(source);
        this.lastSymbols = symbols;
        this.render(symbols);
    }

    /** Highlight the symbol that contains the given cursor line. */
    highlightAtLine(cursorLine: number): void {
        // Find the deepest scope that contains this line
        // Scopes: SUB/FUNCTION (they have start line; we pick the last one whose line <= cursorLine)
        let activeSymbol: SymbolInfo | null = null;
        for (const sym of this.lastSymbols) {
            if ((sym.kind === 'sub' || sym.kind === 'function') && sym.line <= cursorLine) {
                activeSymbol = sym;
            }
        }
        // Update active class on items
        const items = this.listEl.querySelectorAll('.symbol-item');
        items.forEach(item => {
            const line = parseInt((item as HTMLElement).dataset.line ?? '0');
            if (activeSymbol && line === activeSymbol.line) {
                item.classList.add('symbol-active');
            } else {
                item.classList.remove('symbol-active');
            }
        });
    }

    private extractSymbols(source: string): SymbolInfo[] {
        const symbols: SymbolInfo[] = [];
        const lines = source.split('\n');

        for (let i = 0; i < lines.length; i++) {
            const raw = lines[i].trim();
            const lineNum = i + 1;

            // Skip comment-only lines
            if (/^(REM\b|')/i.test(raw)) continue;
            // Strip trailing comments for analysis
            const line = raw.replace(/\s+'.*$/, '').replace(/\s+REM\b.*$/i, '');

            // SUB declaration
            const subMatch = line.match(/^SUB\s+([a-zA-Z_][a-zA-Z0-9_]*)/i);
            if (subMatch) {
                symbols.push({ name: subMatch[1], kind: 'sub', line: lineNum });
                continue;
            }

            // FUNCTION declaration
            const funcMatch = line.match(/^FUNCTION\s+([a-zA-Z_][a-zA-Z0-9_]*\$?)/i);
            if (funcMatch) {
                symbols.push({ name: funcMatch[1], kind: 'function', line: lineNum });
                continue;
            }

            // TYPE declaration
            const typeMatch = line.match(/^TYPE\s+([a-zA-Z_][a-zA-Z0-9_]*)/i);
            if (typeMatch) {
                symbols.push({ name: typeMatch[1], kind: 'type', line: lineNum });
                continue;
            }

            // CONST declaration
            const constMatch = line.match(/^CONST\s+([a-zA-Z_][a-zA-Z0-9_]*\$?)/i);
            if (constMatch) {
                symbols.push({ name: constMatch[1], kind: 'const', line: lineNum });
                continue;
            }

            // Numeric labels (line numbers)
            const numLabel = line.match(/^(\d+)\s/);
            if (numLabel && parseInt(numLabel[1]) > 0) {
                symbols.push({ name: numLabel[1], kind: 'label', line: lineNum });
                continue;
            }

            // Text labels (identifier followed by :)
            const textLabel = line.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*:/i);
            if (textLabel && !line.match(/^(IF|FOR|DO|WHILE|SELECT|SUB|FUNCTION|TYPE)\s/i)) {
                symbols.push({ name: textLabel[1], kind: 'label', line: lineNum });
            }
        }

        return symbols;
    }

    private render(symbols: SymbolInfo[]): void {
        this.listEl.innerHTML = '';

        if (symbols.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'symbol-empty';
            empty.textContent = 'No symbols found';
            this.listEl.appendChild(empty);
            return;
        }

        // Group by kind
        const groups: Record<string, SymbolInfo[]> = {};
        for (const sym of symbols) {
            if (!groups[sym.kind]) groups[sym.kind] = [];
            groups[sym.kind].push(sym);
        }

        const kindOrder = ['sub', 'function', 'type', 'const', 'label'];
        const kindLabels: Record<string, string> = {
            sub: 'SUB',
            function: 'FUNCTION',
            type: 'TYPE',
            const: 'CONST',
            label: 'Labels',
        };
        const kindIcons: Record<string, string> = {
            sub: 'S',
            function: 'F',
            type: 'T',
            const: 'C',
            label: '#',
        };

        for (const kind of kindOrder) {
            const items = groups[kind];
            if (!items || items.length === 0) continue;

            for (const sym of items) {
                const row = document.createElement('div');
                row.className = 'symbol-item';
                row.dataset.line = String(sym.line);
                row.title = `${kindLabels[sym.kind]} — Line ${sym.line}`;

                const icon = document.createElement('span');
                icon.className = `symbol-icon symbol-icon-${sym.kind}`;
                icon.textContent = kindIcons[sym.kind];

                const name = document.createElement('span');
                name.className = 'symbol-name';
                name.textContent = sym.name;

                const lineNum = document.createElement('span');
                lineNum.className = 'symbol-line';
                lineNum.textContent = ':' + sym.line;

                row.appendChild(icon);
                row.appendChild(name);
                row.appendChild(lineNum);

                row.addEventListener('click', () => {
                    this.onNavigate(sym.line);
                });

                this.listEl.appendChild(row);
            }
        }
    }
}
