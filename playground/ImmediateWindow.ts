import JBasic from '../src/JBasic';
import { ScriptErrorCode } from '../src/ScriptError';
import Debugger from '../src/runtime/Debugger';
import BrowserIO from './BrowserIO';

export type OutputCallback = (text: string, isError: boolean) => void;

const MAX_HISTORY_ENTRIES = 100;

export default class ImmediateWindow {
    private container: HTMLElement;
    private historyEl: HTMLElement;
    private contextLabel: HTMLElement;
    private input: HTMLInputElement;
    private onOutput: OutputCallback;
    private history: string[] = [];
    private historyIndex = -1;
    private debugger: Debugger | null = null;

    constructor(container: HTMLElement, onOutput: OutputCallback) {
        this.container = container;
        this.onOutput = onOutput;

        this.container.classList.add('immediate-window');

        this.historyEl = document.createElement('div');
        this.historyEl.className = 'immediate-history';
        this.container.appendChild(this.historyEl);

        const inputRow = document.createElement('div');
        inputRow.className = 'immediate-input-row';

        this.contextLabel = document.createElement('span');
        this.contextLabel.className = 'immediate-context';
        this.contextLabel.textContent = '';
        inputRow.appendChild(this.contextLabel);

        this.input = document.createElement('input');
        this.input.type = 'text';
        this.input.className = 'immediate-input';
        this.input.placeholder = 'Type a statement (e.g. PRINT 2+2) and press Enter';
        this.input.spellcheck = false;
        inputRow.appendChild(this.input);

        this.container.appendChild(inputRow);

        this.input.addEventListener('keydown', (e) => this.handleKey(e));
    }

    setDebugger(dbg: Debugger | null): void {
        this.debugger = dbg;
        this.updateContextLabel();
    }

    updateContextLabel(): void {
        if (this.debugger?.isPaused) {
            this.contextLabel.textContent = 'DEBUG';
            this.contextLabel.classList.add('immediate-context-debug');
        } else {
            this.contextLabel.textContent = '';
            this.contextLabel.classList.remove('immediate-context-debug');
        }
    }

    focus(): void {
        this.input.focus();
    }

    private appendHistoryEntry(command: string, result: string, isError: boolean): void {
        const entry = document.createElement('div');
        entry.className = 'immediate-entry';

        const cmdSpan = document.createElement('span');
        cmdSpan.className = 'immediate-cmd';
        cmdSpan.textContent = '>> ' + command;
        entry.appendChild(cmdSpan);

        if (result) {
            const resSpan = document.createElement('span');
            resSpan.className = isError ? 'immediate-result-error' : 'immediate-result';
            resSpan.textContent = result.replace(/\n$/, '');
            entry.appendChild(resSpan);
        }

        this.historyEl.appendChild(entry);

        // Trim old entries
        while (this.historyEl.children.length > MAX_HISTORY_ENTRIES) {
            this.historyEl.removeChild(this.historyEl.firstChild!);
        }

        this.historyEl.scrollTop = this.historyEl.scrollHeight;
    }

    private async handleKey(e: KeyboardEvent): Promise<void> {
        if (e.key === 'Enter') {
            e.preventDefault();
            const code = this.input.value.trim();
            if (!code) return;

            this.history.push(code);
            this.historyIndex = this.history.length;
            this.input.value = '';

            await this.executeImmediate(code);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (this.historyIndex > 0) {
                this.historyIndex--;
                this.input.value = this.history[this.historyIndex];
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (this.historyIndex < this.history.length - 1) {
                this.historyIndex++;
                this.input.value = this.history[this.historyIndex];
            } else {
                this.historyIndex = this.history.length;
                this.input.value = '';
            }
        }
    }

    private async executeImmediate(code: string): Promise<void> {
        // When debugger is paused, evaluate in live program context
        if (this.debugger?.isPaused) {
            try {
                const output = await this.debugger.evaluateImmediate(code);
                this.appendHistoryEntry(code, output || '', false);
                if (output) {
                    this.onOutput(output, false);
                }
            } catch (err: unknown) {
                const message = err instanceof Error ? err.message : String(err);
                this.appendHistoryEntry(code, message, true);
                this.onOutput(message + '\n', true);
            }
            return;
        }

        // Standalone mode: create fresh JBasic instance
        let output = '';
        const io = new BrowserIO(
            (text) => { output += text; },
            async (prompt) => {
                // For immediate mode, INPUT returns empty
                output += prompt;
                return '';
            },
            () => { output = ''; }
        );

        const jbasic = new JBasic(io);
        const result = await jbasic.run(code);

        if (result.hasErrors) {
            const err = result.firstError!;
            if (err.code !== ScriptErrorCode.Interrupted) {
                this.appendHistoryEntry(code, err.message, true);
                this.onOutput(err.message + '\n', true);
            }
        } else {
            this.appendHistoryEntry(code, output, false);
            if (output) {
                this.onOutput(output, false);
            }
        }
    }
}
