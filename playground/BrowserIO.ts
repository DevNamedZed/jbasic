import { InterpreterIO } from '../src/runtime/Interpreter';
import CanvasScreen from '../src/browser/CanvasScreen';
import WebAudio from '../src/browser/WebAudio';
import ScreenMode from '../src/ScreenMode';
import { ticksToMs } from '../src/runtime/MMLParser';

export type PrintCallback = (text: string) => void;
export type InputCallback = (prompt: string) => Promise<string>;
export type ClearCallback = () => void;

export type ScreenModeCallback = (mode: number) => void;

export default class BrowserIO implements InterpreterIO {
    private onPrint: PrintCallback;
    private onInput: InputCallback;
    private onClear: ClearCallback;
    private onScreenMode: ScreenModeCallback | null = null;
    private stopped = false;
    private canvasScreen: CanvasScreen | null = null;
    private audio: WebAudio | null = null;
    private currentMode = 0;
    private keyQueue: string[] = [];
    private canvasTextActive = false;
    private lastTimerValue = -1;

    constructor(
        onPrint: PrintCallback,
        onInput: InputCallback,
        onClear: ClearCallback,
        screen?: CanvasScreen,
        audio?: WebAudio,
        onScreenMode?: ScreenModeCallback
    ) {
        this.onPrint = onPrint;
        this.onInput = onInput;
        this.onClear = onClear;
        this.canvasScreen = screen ?? null;
        this.audio = audio ?? null;
        this.onScreenMode = onScreenMode ?? null;
    }

    pushKey(key: string): void {
        this.keyQueue.push(key);
    }

    stop(): void {
        this.stopped = true;
    }

    private checkStopped(): void {
        if (this.stopped) {
            throw new Error('Program interrupted');
        }
    }

    private activateCanvasText(): void {
        if (!this.canvasTextActive && this.canvasScreen) {
            this.canvasTextActive = true;
            // Initialize canvas in SCREEN 0 mode if not already set up
            if (this.currentMode === 0) {
                const modeInfo = ScreenMode[0];
                if (modeInfo) this.canvasScreen.setMode(modeInfo);
            }
            // Show the canvas via the screen mode callback
            if (this.onScreenMode) this.onScreenMode(this.currentMode);
        }
    }

    print(text: string): void {
        this.checkStopped();
        if (this.canvasTextActive || this.currentMode > 0) {
            if (this.canvasScreen) this.canvasScreen.print(text);
        } else {
            this.onPrint(text);
        }
    }

    async input(prompt: string): Promise<string> {
        this.checkStopped();
        if ((this.canvasTextActive || this.currentMode > 0) && this.canvasScreen) {
            // Show prompt on canvas and collect keyboard input
            this.canvasScreen.print(prompt);
            return this.collectCanvasInput();
        }
        return this.onInput(prompt);
    }

    private async collectCanvasInput(): Promise<string> {
        let buffer = '';
        while (true) {
            this.checkStopped();
            if (this.keyQueue.length > 0) {
                const key = this.keyQueue.shift()!;
                if (key === '\r') {
                    if (this.canvasScreen) this.canvasScreen.print('\n');
                    return buffer;
                } else if (key === '\b') {
                    if (buffer.length > 0) {
                        buffer = buffer.slice(0, -1);
                        if (this.canvasScreen) this.canvasScreen.backspace();
                    }
                } else if (key.length === 1 && key.charCodeAt(0) >= 32) {
                    buffer += key;
                    if (this.canvasScreen) this.canvasScreen.print(key);
                }
            }
            // Yield to let keyboard events arrive
            await new Promise<void>(resolve => setTimeout(resolve, 16));
        }
    }

    cls(mode?: number): void {
        if (this.canvasTextActive || this.currentMode > 0) {
            if (this.canvasScreen) this.canvasScreen.cls(mode);
        }
        if (mode !== 1) {
            // Mode 1 = graphics only, don't clear text output
            this.onClear();
        }
    }

    locate(row: number, col: number): void {
        this.activateCanvasText();
        if (this.canvasScreen) this.canvasScreen.locate(row, col);
    }

    color(fg: number, bg?: number): void {
        this.activateCanvasText();
        if (this.canvasScreen) this.canvasScreen.color(fg, bg);
    }

    screen(mode: number): void {
        this.currentMode = mode;
        this.canvasTextActive = true;
        if (this.canvasScreen) {
            const modeInfo = ScreenMode[mode];
            if (modeInfo) {
                this.canvasScreen.setMode(modeInfo);
            }
        }
        if (this.onScreenMode) this.onScreenMode(mode);
    }

    sound(freq: number, duration: number): void {
        if (this.audio) this.audio.play(freq, duration);
    }

    play(musicString: string): void {
        if (this.audio) this.audio.playMML(musicString);
    }

    beep(): void {
        if (this.audio) this.audio.beep();
    }

    async sleep(seconds: number): Promise<void> {
        this.checkStopped();
        if (seconds === 0) {
            // SLEEP with no args: wait for keypress
            return new Promise((resolve, reject) => {
                const check = setInterval(() => {
                    if (this.stopped) {
                        clearInterval(check);
                        reject(new Error('Program interrupted'));
                    } else if (this.keyQueue.length > 0) {
                        this.keyQueue.shift(); // consume the key
                        clearInterval(check);
                        resolve();
                    }
                }, 16);
            });
        }
        return new Promise((resolve, reject) => {
            const timer = setTimeout(resolve, seconds * 1000);
            // Check periodically if stopped
            const check = setInterval(() => {
                if (this.stopped) {
                    clearTimeout(timer);
                    clearInterval(check);
                    reject(new Error('Program interrupted'));
                }
            }, 50);
            // Clean up interval when timer fires
            setTimeout(() => clearInterval(check), seconds * 1000 + 100);
        });
    }

    setPixel(x: number, y: number, c: number): void {
        if (this.canvasScreen) this.canvasScreen.setPixel(x, y, c);
    }

    line(x1: number, y1: number, x2: number, y2: number, c: number, style?: string): void {
        if (this.canvasScreen) this.canvasScreen.line(x1, y1, x2, y2, c, style);
    }

    circle(x: number, y: number, r: number, c: number, start?: number, end?: number, aspect?: number): void {
        if (this.canvasScreen) this.canvasScreen.circle(x, y, r, c, start, end, aspect);
    }

    paint(x: number, y: number, c: number, borderColor?: number): void {
        if (this.canvasScreen) this.canvasScreen.paint(x, y, c, borderColor);
    }

    pset(x: number, y: number, c: number): void {
        if (this.canvasScreen) this.canvasScreen.setPixel(x, y, c);
    }

    palette(attr: number, c: number): void {
        if (this.canvasScreen) this.canvasScreen.setPalette(attr, c);
    }
    randomize(_seed: number): void {}

    inkey(): string { return this.keyQueue.shift() ?? ''; }
    timer(): number {
        // QBasic TIMER quantized to 18.2 Hz (PIT tick rate, ~55ms ticks).
        // Critical for CalcDelay-style speed calibration in GORILLA/NIBBLES.
        const now = new Date();
        let secs = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds() + now.getMilliseconds() / 1000;
        secs = Math.round(secs * 18.2) / 18.2;
        if (secs <= this.lastTimerValue) secs = this.lastTimerValue + 1 / 18.2;
        this.lastTimerValue = secs;
        return secs;
    }

    point(x: number, y: number): number {
        if (this.canvasScreen) return this.canvasScreen.point(x, y);
        return 0;
    }

    getSprite(x1: number, y1: number, x2: number, y2: number): number[] {
        if (this.canvasScreen) return this.canvasScreen.getSprite(x1, y1, x2, y2);
        return [];
    }

    putSprite(x: number, y: number, data: number[], action: string): void {
        if (this.canvasScreen) this.canvasScreen.putSprite(x, y, data, action);
    }

    viewPrint(top?: number, bottom?: number): void {
        this.activateCanvasText();
        if (this.canvasScreen) this.canvasScreen.viewPrint(top, bottom);
    }

    width(cols: number, rows?: number): void {
        this.activateCanvasText();
        if (this.canvasScreen) this.canvasScreen.setTextSize(cols, rows);
    }
}
