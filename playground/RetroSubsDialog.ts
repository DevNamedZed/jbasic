// RetroSubsDialog — QBasic 4.5 F2 SUBs/FUNCTIONs dialog.

export interface SymbolEntry {
    name: string;
    kind: 'sub' | 'function';
    line: number;
}

export default class RetroSubsDialog {
    private overlay: HTMLElement | null = null;
    private selectedIndex = 0;
    private items: SymbolEntry[] = [];
    private onNavigate: (line: number) => void;
    private keyHandler: ((e: KeyboardEvent) => void) | null = null;

    constructor(onNavigate: (line: number) => void) {
        this.onNavigate = onNavigate;
    }

    open(source: string): void {
        this.items = this.extractSymbols(source);
        this.selectedIndex = 0;
        this.show();
    }

    private extractSymbols(source: string): SymbolEntry[] {
        const symbols: SymbolEntry[] = [];
        const lines = source.split('\n');

        for (let i = 0; i < lines.length; i++) {
            const raw = lines[i].trim();
            if (/^(REM\b|')/i.test(raw)) continue;
            const line = raw.replace(/\s+'.*$/, '').replace(/\s+REM\b.*$/i, '');

            const subMatch = line.match(/^SUB\s+([a-zA-Z_][a-zA-Z0-9_]*)/i);
            if (subMatch) {
                symbols.push({ name: subMatch[1], kind: 'sub', line: i + 1 });
                continue;
            }

            const funcMatch = line.match(/^FUNCTION\s+([a-zA-Z_][a-zA-Z0-9_]*\$?)/i);
            if (funcMatch) {
                symbols.push({ name: funcMatch[1], kind: 'function', line: i + 1 });
            }
        }

        return symbols;
    }

    private show(): void {
        this.close();

        this.overlay = document.createElement('div');
        this.overlay.className = 'retro-subs-overlay';

        const dialog = document.createElement('div');
        dialog.className = 'retro-subs-dialog';

        // Title bar
        const titleBar = document.createElement('div');
        titleBar.className = 'retro-subs-title';
        titleBar.textContent = 'SUBs';
        dialog.appendChild(titleBar);

        // List
        const listEl = document.createElement('div');
        listEl.className = 'retro-subs-list';

        if (this.items.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'retro-subs-empty';
            empty.textContent = '(No SUBs or FUNCTIONs)';
            listEl.appendChild(empty);
        } else {
            for (let i = 0; i < this.items.length; i++) {
                const item = this.items[i];
                const row = document.createElement('div');
                row.className = 'retro-subs-item';
                if (i === this.selectedIndex) row.classList.add('retro-subs-selected');
                row.textContent = `${item.kind === 'function' ? 'FUNCTION' : 'SUB'} ${item.name}`;
                row.dataset.index = String(i);

                row.addEventListener('click', () => {
                    this.onNavigate(item.line);
                    this.close();
                });

                listEl.appendChild(row);
            }
        }

        dialog.appendChild(listEl);

        // Buttons row
        const buttons = document.createElement('div');
        buttons.className = 'retro-subs-buttons';

        const editBtn = document.createElement('button');
        editBtn.className = 'retro-subs-btn';
        editBtn.textContent = 'Edit';
        editBtn.addEventListener('click', () => {
            if (this.items.length > 0) {
                this.onNavigate(this.items[this.selectedIndex].line);
            }
            this.close();
        });

        const cancelBtn = document.createElement('button');
        cancelBtn.className = 'retro-subs-btn';
        cancelBtn.textContent = 'Cancel';
        cancelBtn.addEventListener('click', () => this.close());

        buttons.appendChild(editBtn);
        buttons.appendChild(cancelBtn);
        dialog.appendChild(buttons);

        this.overlay.appendChild(dialog);
        document.body.appendChild(this.overlay);

        // Click outside to close
        this.overlay.addEventListener('click', (e) => {
            if (e.target === this.overlay) this.close();
        });

        // Keyboard navigation
        this.keyHandler = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                e.preventDefault();
                this.close();
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                this.select(this.selectedIndex + 1);
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                this.select(this.selectedIndex - 1);
            } else if (e.key === 'Enter') {
                e.preventDefault();
                if (this.items.length > 0) {
                    this.onNavigate(this.items[this.selectedIndex].line);
                }
                this.close();
            }
        };
        document.addEventListener('keydown', this.keyHandler, true);
    }

    private select(index: number): void {
        if (this.items.length === 0) return;
        this.selectedIndex = Math.max(0, Math.min(index, this.items.length - 1));

        const items = this.overlay?.querySelectorAll('.retro-subs-item');
        items?.forEach((el, i) => {
            el.classList.toggle('retro-subs-selected', i === this.selectedIndex);
        });

        // Scroll into view
        const selected = items?.[this.selectedIndex] as HTMLElement | undefined;
        selected?.scrollIntoView({ block: 'nearest' });
    }

    close(): void {
        if (this.keyHandler) {
            document.removeEventListener('keydown', this.keyHandler, true);
            this.keyHandler = null;
        }
        if (this.overlay) {
            this.overlay.remove();
            this.overlay = null;
        }
    }
}
