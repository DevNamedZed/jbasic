// Breadcrumbs — shows file name and current SUB/FUNCTION scope above editor.

export default class Breadcrumbs {
    private container: HTMLElement;
    private fileSpan: HTMLElement;
    private scopeSpan: HTMLElement;
    private currentFileName = 'Untitled.bas';
    private currentScope = '';

    constructor(container: HTMLElement) {
        this.container = container;
        this.container.className = 'breadcrumbs';

        this.fileSpan = document.createElement('span');
        this.fileSpan.className = 'breadcrumb-file';
        this.fileSpan.textContent = this.currentFileName;

        this.scopeSpan = document.createElement('span');
        this.scopeSpan.className = 'breadcrumb-scope';
        this.scopeSpan.style.display = 'none';

        this.container.appendChild(this.fileSpan);
        this.container.appendChild(this.scopeSpan);
    }

    setFileName(name: string): void {
        this.currentFileName = name;
        this.fileSpan.textContent = name;
    }

    updateScope(source: string, cursorLine: number): void {
        const lines = source.split('\n');
        let scope = '';

        // Scan backwards from cursor line to find enclosing SUB/FUNCTION
        for (let i = Math.min(cursorLine - 1, lines.length - 1); i >= 0; i--) {
            const line = lines[i];
            // Strip comments
            const stripped = line.replace(/'.*$/, '').replace(/\bREM\b.*$/i, '').trim();
            const upper = stripped.toUpperCase();

            // Check for END SUB / END FUNCTION — means we left a scope
            if (upper === 'END SUB' || upper === 'END FUNCTION') break;

            // Check for SUB or FUNCTION declaration
            const match = stripped.match(/^(SUB|FUNCTION)\s+(\w+[$!#%&]?)/i);
            if (match) {
                scope = match[1].toUpperCase() + ' ' + match[2];
                break;
            }
        }

        if (scope !== this.currentScope) {
            this.currentScope = scope;
            if (scope) {
                this.scopeSpan.textContent = ' \u203A ' + scope;
                this.scopeSpan.style.display = '';
            } else {
                this.scopeSpan.textContent = '';
                this.scopeSpan.style.display = 'none';
            }
        }
    }
}
