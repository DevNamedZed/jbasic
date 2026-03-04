// Embeddable jbasic widget — minimal UI: output + Run/Stop buttons.
// Load program from URL hash: embed.html#code=<encoded>

import JBasic, { ScriptError } from '../src/JBasic';
import { ScriptErrorCode } from '../src/ScriptError';
import BrowserIO from './BrowserIO';
import CanvasScreen from '../src/browser/CanvasScreen';
import WebAudio from '../src/browser/WebAudio';
import ShareManager from './ShareManager';

class EmbedPlayer {
    private outputEl: HTMLElement;
    private canvasEl: HTMLCanvasElement;
    private runBtn: HTMLButtonElement;
    private stopBtn: HTMLButtonElement;
    private statusEl: HTMLElement;
    private canvasScreen: CanvasScreen;
    private webAudio: WebAudio;
    private currentIO: BrowserIO | null = null;
    private running = false;
    private source: string = '';

    constructor() {
        this.outputEl = document.getElementById('output')!;
        this.canvasEl = document.getElementById('graphics-canvas') as HTMLCanvasElement;
        this.runBtn = document.getElementById('run-btn') as HTMLButtonElement;
        this.stopBtn = document.getElementById('stop-btn') as HTMLButtonElement;
        this.statusEl = document.getElementById('embed-status')!;

        this.canvasScreen = new CanvasScreen(this.canvasEl);
        this.webAudio = new WebAudio();

        this.runBtn.addEventListener('click', () => this.run());
        this.stopBtn.addEventListener('click', () => this.stop());

        // Keyboard: Escape to stop, forward keys while running
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.running) {
                this.stop();
            } else if (this.running && this.currentIO) {
                e.preventDefault();
                if (e.key.length === 1) {
                    this.currentIO.pushKey(e.key);
                } else {
                    const keyMap: Record<string, string> = {
                        'ArrowUp': '\x00H', 'ArrowDown': '\x00P',
                        'ArrowLeft': '\x00K', 'ArrowRight': '\x00M',
                        'Home': '\x00G', 'End': '\x00O',
                        'PageUp': '\x00I', 'PageDown': '\x00Q',
                        'Insert': '\x00R', 'Delete': '\x00S',
                        'Enter': '\r', 'Backspace': '\b', 'Tab': '\t',
                    };
                    const mapped = keyMap[e.key];
                    if (mapped) this.currentIO.pushKey(mapped);
                }
            }
        });

        this.loadSource();

        // Auto-run if source is available
        if (this.source) {
            this.run();
        }
    }

    private loadSource(): void {
        const shared = ShareManager.getSharedCode();
        if (shared) {
            this.source = shared;
            return;
        }
        // Fallback: show message
        this.appendText('No program loaded.\nUse #code=... in the URL to embed a program.\n');
    }

    private appendText(text: string): void {
        this.outputEl.textContent += text;
        // Auto-scroll
        const area = document.getElementById('output-area')!;
        area.scrollTop = area.scrollHeight;
    }

    private async run(): Promise<void> {
        if (this.running || !this.source) return;

        this.running = true;
        this.runBtn.disabled = true;
        this.stopBtn.disabled = false;
        this.statusEl.textContent = 'Running...';
        this.outputEl.textContent = '';
        this.canvasEl.style.display = 'none';

        const io = new BrowserIO(
            (text) => this.appendText(text),
            (prompt) => this.promptInput(prompt),
            () => { this.outputEl.textContent = ''; },
            this.canvasScreen,
            this.webAudio,
            (mode) => {
                this.canvasEl.style.display = 'block';
            }
        );
        this.currentIO = io;

        const jbasic = new JBasic(io);
        const result = await jbasic.run(this.source);

        if (result.hasErrors) {
            const err = result.firstError!;
            if (err.code !== ScriptErrorCode.Interrupted) {
                const errSpan = document.createElement('span');
                errSpan.className = 'output-error';
                errSpan.textContent = '\n' + err.toString();
                this.outputEl.appendChild(errSpan);
            }
        } else if (this.running) {
            this.appendText('\n--- Program finished ---');
        }

        this.running = false;
        this.currentIO = null;
        this.runBtn.disabled = false;
        this.stopBtn.disabled = true;
        this.statusEl.textContent = 'Ready';
        this.canvasEl.style.display = 'none';
    }

    private stop(): void {
        if (!this.running) return;
        if (this.currentIO) {
            this.currentIO.stop();
        }
        this.appendText('\n--- Program stopped ---');
        this.running = false;
        this.runBtn.disabled = false;
        this.stopBtn.disabled = true;
        this.statusEl.textContent = 'Ready';
        this.canvasEl.style.display = 'none';
    }

    private promptInput(prompt: string): Promise<string> {
        return new Promise((resolve) => {
            const area = document.getElementById('output-area')!;
            const line = document.createElement('div');
            line.className = 'input-line';

            const label = document.createElement('span');
            label.textContent = prompt;

            const input = document.createElement('input');
            input.type = 'text';
            input.autofocus = true;

            line.appendChild(label);
            line.appendChild(input);
            this.outputEl.appendChild(line);

            area.scrollTop = area.scrollHeight;
            input.focus();

            input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    const val = input.value;
                    // Replace the input line with the text
                    line.textContent = prompt + val;
                    this.appendText('\n');
                    resolve(val);
                }
            });
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new EmbedPlayer();
});
