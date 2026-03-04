import type { DebugState, DebugVariable, DebugArray, DebugFrame, QBValue } from '../src/JBasic';
import type Debugger from '../src/runtime/Debugger';

export default class DebugPanel {
    private container: HTMLElement;
    private callStackEl: HTMLElement;
    private variablesEl: HTMLElement;
    private watchEl: HTMLElement;
    private arraysEl: HTMLElement;
    private visible = false;
    private debuggerRef: Debugger | null = null;
    private watchExpressions: string[] = [];
    private expandedArrays: Set<string> = new Set();
    private selectedFrame: number = -1; // -1 = current (top) frame
    private lastState: DebugState | null = null;

    constructor(container: HTMLElement) {
        this.container = container;
        this.container.classList.add('debug-panel');

        // Call Stack section
        this.callStackEl = this.addSection('Call Stack');

        // Watch section
        this.watchEl = this.addSection('Watch');

        // Variables section
        this.variablesEl = this.addSection('Variables');

        // Arrays section
        this.arraysEl = this.addSection('Arrays');

        // Load saved watch expressions
        try {
            const saved = localStorage.getItem('jbasic-watches');
            if (saved) this.watchExpressions = JSON.parse(saved);
        } catch (_) {}
    }

    setDebugger(dbg: Debugger | null): void {
        this.debuggerRef = dbg;
    }

    show(): void {
        this.visible = true;
        this.container.style.display = 'flex';
    }

    hide(): void {
        this.visible = false;
        this.container.style.display = 'none';
    }

    get isVisible(): boolean {
        return this.visible;
    }

    update(state: DebugState): void {
        this.lastState = state;
        this.updateCallStack(state.callStack);
        this.updateWatch();
        this.updateVariables(state);
        this.updateArrays(state.arrays);
    }

    clear(): void {
        this.callStackEl.innerHTML = '<div class="debug-empty">Not running</div>';
        this.variablesEl.innerHTML = '<div class="debug-empty">No variables</div>';
        this.watchEl.innerHTML = '';
        this.arraysEl.innerHTML = '';
        this.selectedFrame = -1;
        this.lastState = null;
        this.renderWatchInput();
    }

    // ── Private ──

    private addSection(title: string): HTMLElement {
        const header = document.createElement('div');
        header.className = 'debug-section-header';
        header.textContent = title;
        this.container.appendChild(header);

        const body = document.createElement('div');
        body.className = 'debug-section-body';
        this.container.appendChild(body);
        return body;
    }

    private updateCallStack(frames: DebugFrame[]): void {
        this.callStackEl.innerHTML = '';
        if (frames.length === 0) {
            this.callStackEl.innerHTML = '<div class="debug-empty">Not running</div>';
            return;
        }

        // Show in reverse order (current frame at top)
        for (let i = frames.length - 1; i >= 0; i--) {
            const frame = frames[i];
            const row = document.createElement('div');
            const isSelected = this.selectedFrame === -1
                ? i === frames.length - 1
                : i === this.selectedFrame;
            row.className = 'debug-stack-frame' + (isSelected ? ' debug-current-frame' : '');
            row.textContent = `${frame.name}  :${frame.line}`;
            row.style.cursor = 'pointer';

            // Click to navigate to frame
            const frameIdx = i;
            row.addEventListener('click', () => {
                this.selectedFrame = frameIdx;
                if (this.lastState) {
                    this.updateCallStack(this.lastState.callStack);
                    this.updateVariables(this.lastState);
                }
            });

            this.callStackEl.appendChild(row);
        }
    }

    private updateVariables(state: DebugState): void {
        this.variablesEl.innerHTML = '';

        // Select variables based on which frame is selected
        let vars: DebugVariable[];
        if (this.selectedFrame === -1 || this.selectedFrame >= state.callStack.length) {
            vars = state.variables;
        } else {
            vars = state.callStack[this.selectedFrame].variables;
        }

        if (vars.length === 0) {
            this.variablesEl.innerHTML = '<div class="debug-empty">No variables</div>';
            return;
        }

        for (const v of vars) {
            const row = document.createElement('div');
            row.className = 'debug-var-row';

            const name = document.createElement('span');
            name.className = 'debug-var-name';
            name.textContent = v.name;

            const eq = document.createElement('span');
            eq.className = 'debug-var-eq';
            eq.textContent = ' = ';

            const val = document.createElement('span');
            val.className = v.type === 'string' ? 'debug-var-string' : 'debug-var-number';
            val.textContent = v.type === 'string' ? `"${v.value}"` : String(v.value);
            val.title = 'Double-click to edit';
            val.style.cursor = 'pointer';

            // Double-click to edit variable
            val.addEventListener('dblclick', () => {
                this.startInlineEdit(row, v);
            });

            row.appendChild(name);
            row.appendChild(eq);
            row.appendChild(val);
            this.variablesEl.appendChild(row);
        }
    }

    private startInlineEdit(row: HTMLElement, v: DebugVariable): void {
        if (!this.debuggerRef) return;

        row.innerHTML = '';
        const nameSpan = document.createElement('span');
        nameSpan.className = 'debug-var-name';
        // Strip " (local)" suffix to get actual variable name
        const varName = v.name.replace(/ \(local\)$/, '');
        nameSpan.textContent = varName + ' = ';

        const input = document.createElement('input');
        input.className = 'debug-edit-input';
        input.value = v.type === 'string' ? `"${v.value}"` : String(v.value);
        input.style.width = '100px';

        const commit = () => {
            let newVal: string = input.value.trim();
            try {
                let val: QBValue;
                if ((newVal.startsWith('"') && newVal.endsWith('"')) || newVal.endsWith('$')) {
                    // String value
                    val = newVal.replace(/^"|"$/g, '');
                } else {
                    val = parseFloat(newVal);
                    if (isNaN(val)) val = newVal;
                }
                this.debuggerRef!.setVariable(varName, val);
                // Refresh display
                const state = this.debuggerRef!.getState();
                if (state) this.update(state);
            } catch (e) {
                // Revert on error
                if (this.lastState) this.update(this.lastState);
            }
        };

        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                commit();
            } else if (e.key === 'Escape') {
                if (this.lastState) this.update(this.lastState);
            }
        });

        input.addEventListener('blur', () => {
            commit();
        });

        row.appendChild(nameSpan);
        row.appendChild(input);
        input.focus();
        input.select();
    }

    private async updateWatch(): Promise<void> {
        this.watchEl.innerHTML = '';

        // Render each watch expression
        for (let i = 0; i < this.watchExpressions.length; i++) {
            const expr = this.watchExpressions[i];
            const row = document.createElement('div');
            row.className = 'debug-var-row debug-watch-row';

            const removeBtn = document.createElement('span');
            removeBtn.className = 'debug-watch-remove';
            removeBtn.textContent = '\u00D7';
            removeBtn.title = 'Remove watch';
            removeBtn.addEventListener('click', () => {
                this.watchExpressions.splice(i, 1);
                this.saveWatches();
                this.updateWatch();
            });

            const exprSpan = document.createElement('span');
            exprSpan.className = 'debug-var-name';
            exprSpan.textContent = expr;

            const eq = document.createElement('span');
            eq.className = 'debug-var-eq';
            eq.textContent = ' = ';

            const val = document.createElement('span');
            val.className = 'debug-var-number';

            if (this.debuggerRef?.isPaused) {
                try {
                    const result = await this.debuggerRef.evaluateImmediate(`PRINT ${expr}`);
                    val.textContent = result.trim() || '(empty)';
                    if (result.trim().startsWith('"')) val.className = 'debug-var-string';
                } catch (e) {
                    val.textContent = '<error>';
                    val.className = 'debug-var-error';
                }
            } else {
                val.textContent = '(not paused)';
                val.className = 'debug-empty';
            }

            row.appendChild(removeBtn);
            row.appendChild(exprSpan);
            row.appendChild(eq);
            row.appendChild(val);
            this.watchEl.appendChild(row);
        }

        this.renderWatchInput();
    }

    private renderWatchInput(): void {
        const inputRow = document.createElement('div');
        inputRow.className = 'debug-watch-add';

        const input = document.createElement('input');
        input.className = 'debug-watch-input';
        input.placeholder = 'Add expression...';
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && input.value.trim()) {
                e.preventDefault();
                this.watchExpressions.push(input.value.trim());
                this.saveWatches();
                this.updateWatch();
            }
        });

        inputRow.appendChild(input);
        this.watchEl.appendChild(inputRow);
    }

    private saveWatches(): void {
        try {
            localStorage.setItem('jbasic-watches', JSON.stringify(this.watchExpressions));
        } catch (_) {}
    }

    private updateArrays(arrays: DebugArray[]): void {
        this.arraysEl.innerHTML = '';
        if (arrays.length === 0) return;

        for (const arr of arrays) {
            const row = document.createElement('div');
            row.className = 'debug-var-row debug-array-row';
            row.style.cursor = 'pointer';

            const isExpanded = this.expandedArrays.has(arr.name);

            const toggle = document.createElement('span');
            toggle.className = 'debug-array-toggle';
            toggle.textContent = isExpanded ? '\u25BC ' : '\u25B6 ';

            const name = document.createElement('span');
            name.className = 'debug-var-name';
            const lbounds = arr.lowerBounds || arr.dimensions.map(() => 0);
            const dimStr = arr.dimensions.map((d, i) => {
                const lb = lbounds[i];
                const ub = lb + d - 1;
                return lb === 0 ? String(ub) : `${lb} TO ${ub}`;
            }).join(', ');
            name.textContent = `${arr.name}(${dimStr})`;

            const info = document.createElement('span');
            info.className = 'debug-var-eq';
            const nonDefault = arr.values.filter(v => v !== 0 && v !== '');
            info.textContent = ` [${nonDefault.length}/${arr.values.length} set]`;

            row.appendChild(toggle);
            row.appendChild(name);
            row.appendChild(info);

            row.addEventListener('click', () => {
                if (this.expandedArrays.has(arr.name)) {
                    this.expandedArrays.delete(arr.name);
                } else {
                    this.expandedArrays.add(arr.name);
                }
                if (this.lastState) this.updateArrays(this.lastState.arrays);
            });

            this.arraysEl.appendChild(row);

            if (isExpanded) {
                this.renderArrayContents(arr);
            }
        }
    }

    private renderArrayContents(arr: DebugArray): void {
        const lbounds = arr.lowerBounds || arr.dimensions.map(() => 0);

        if (arr.dimensions.length === 1) {
            // 1D array: vertical list
            const lb = lbounds[0];
            const maxItems = 50;
            const total = arr.dimensions[0];
            const showCount = Math.min(total, maxItems);

            for (let i = 0; i < showCount; i++) {
                const row = document.createElement('div');
                row.className = 'debug-var-row debug-array-element';

                const idx = document.createElement('span');
                idx.className = 'debug-var-name';
                idx.textContent = `  (${lb + i})`;

                const eq = document.createElement('span');
                eq.className = 'debug-var-eq';
                eq.textContent = ' = ';

                const val = document.createElement('span');
                const v = arr.values[i] ?? 0;
                val.className = typeof v === 'string' ? 'debug-var-string' : 'debug-var-number';
                val.textContent = typeof v === 'string' ? `"${v}"` : String(v);

                row.appendChild(idx);
                row.appendChild(eq);
                row.appendChild(val);
                this.arraysEl.appendChild(row);
            }

            if (total > maxItems) {
                const more = document.createElement('div');
                more.className = 'debug-empty debug-array-element';
                more.textContent = `  ... ${total - maxItems} more elements`;
                this.arraysEl.appendChild(more);
            }
        } else if (arr.dimensions.length === 2) {
            // 2D array: table grid
            const rows = arr.dimensions[0];
            const cols = arr.dimensions[1];
            const maxRows = 20;
            const maxCols = 10;
            const showRows = Math.min(rows, maxRows);
            const showCols = Math.min(cols, maxCols);

            const table = document.createElement('table');
            table.className = 'debug-array-table';

            // Header row
            const thead = document.createElement('tr');
            const corner = document.createElement('th');
            corner.textContent = '';
            thead.appendChild(corner);
            for (let c = 0; c < showCols; c++) {
                const th = document.createElement('th');
                th.textContent = String(lbounds[1] + c);
                thead.appendChild(th);
            }
            if (cols > maxCols) {
                const th = document.createElement('th');
                th.textContent = '...';
                thead.appendChild(th);
            }
            table.appendChild(thead);

            for (let r = 0; r < showRows; r++) {
                const tr = document.createElement('tr');
                const rh = document.createElement('th');
                rh.textContent = String(lbounds[0] + r);
                tr.appendChild(rh);
                for (let c = 0; c < showCols; c++) {
                    const td = document.createElement('td');
                    const v = arr.values[r * cols + c] ?? 0;
                    td.textContent = typeof v === 'string' ? `"${v}"` : String(v);
                    if (v !== 0 && v !== '') td.className = 'debug-array-nonzero';
                    tr.appendChild(td);
                }
                if (cols > maxCols) {
                    const td = document.createElement('td');
                    td.textContent = '...';
                    tr.appendChild(td);
                }
                table.appendChild(tr);
            }

            if (rows > maxRows) {
                const tr = document.createElement('tr');
                const td = document.createElement('td');
                td.colSpan = showCols + 2;
                td.textContent = `... ${rows - maxRows} more rows`;
                td.className = 'debug-empty';
                tr.appendChild(td);
                table.appendChild(tr);
            }

            this.arraysEl.appendChild(table);
        } else {
            // 3D+ arrays: just show flat list
            const maxItems = 50;
            const showCount = Math.min(arr.values.length, maxItems);
            for (let i = 0; i < showCount; i++) {
                const row = document.createElement('div');
                row.className = 'debug-var-row debug-array-element';
                const v = arr.values[i] ?? 0;
                row.textContent = `  [${i}] = ${typeof v === 'string' ? '"' + v + '"' : v}`;
                this.arraysEl.appendChild(row);
            }
            if (arr.values.length > maxItems) {
                const more = document.createElement('div');
                more.className = 'debug-empty debug-array-element';
                more.textContent = `  ... ${arr.values.length - maxItems} more`;
                this.arraysEl.appendChild(more);
            }
        }
    }
}
