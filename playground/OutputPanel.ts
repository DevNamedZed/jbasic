const MAX_OUTPUT_NODES = 5000;

export default class OutputPanel {
    private container: HTMLElement;
    private output: HTMLElement;
    private inputLine: HTMLElement | null = null;
    private inputField: HTMLInputElement | null = null;
    private inputResolve: ((value: string) => void) | null = null;
    private nodeCount = 0;

    constructor(container: HTMLElement) {
        this.container = container;
        this.container.classList.add('output-panel');

        this.output = document.createElement('div');
        this.output.className = 'output-content';
        this.container.appendChild(this.output);
    }

    appendText(text: string): void {
        const span = document.createElement('span');
        span.textContent = text;
        this.output.appendChild(span);
        this.nodeCount++;
        this.trimIfNeeded();
        this.scrollToBottom();
    }

    clear(): void {
        this.output.innerHTML = '';
        this.nodeCount = 0;
    }

    async promptInput(prompt: string): Promise<string> {
        if (prompt) {
            this.appendText(prompt);
        }

        return new Promise<string>((resolve) => {
            this.inputResolve = resolve;

            this.inputLine = document.createElement('div');
            this.inputLine.className = 'input-line';

            this.inputField = document.createElement('input');
            this.inputField.type = 'text';
            this.inputField.className = 'input-field';
            this.inputField.spellcheck = false;

            this.inputLine.appendChild(this.inputField);
            this.output.appendChild(this.inputLine);

            this.inputField.focus();
            this.scrollToBottom();

            this.inputField.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    const value = this.inputField!.value;

                    // Replace input line with the typed text
                    if (this.inputLine && this.output.contains(this.inputLine)) {
                        this.output.removeChild(this.inputLine);
                    }
                    this.appendText(value + '\n');

                    this.inputLine = null;
                    this.inputField = null;

                    if (this.inputResolve) {
                        const r = this.inputResolve;
                        this.inputResolve = null;
                        r(value);
                    }
                }
            });
        });
    }

    cancelInput(): void {
        if (this.inputLine && this.output.contains(this.inputLine)) {
            this.output.removeChild(this.inputLine);
        }
        if (this.inputResolve) {
            const r = this.inputResolve;
            this.inputResolve = null;
            r('');
        }
        this.inputLine = null;
        this.inputField = null;
    }

    appendRunSeparator(name: string): void {
        const div = document.createElement('div');
        div.className = 'output-separator';
        div.textContent = `\u2500\u2500\u2500\u2500 Run: ${name} \u2500\u2500\u2500\u2500`;
        this.output.appendChild(div);
        this.nodeCount++;
        this.scrollToBottom();
    }

    showStatus(text: string, isError = false): void {
        const div = document.createElement('div');
        div.className = isError ? 'output-error' : 'output-status';
        div.textContent = text;
        this.output.appendChild(div);
        this.nodeCount++;
        this.scrollToBottom();
    }

    private scrollToBottom(): void {
        this.output.scrollTop = this.output.scrollHeight;
    }

    private trimIfNeeded(): void {
        while (this.output.childNodes.length > MAX_OUTPUT_NODES) {
            this.output.removeChild(this.output.firstChild!);
            this.nodeCount--;
        }
    }
}
