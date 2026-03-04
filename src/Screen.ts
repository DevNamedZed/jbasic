import { ScreenModeInfo } from './ScreenMode';

export default abstract class Screen {
    abstract setMode(screenMode: ScreenModeInfo): void;
    abstract cls(): void;
    abstract locate(row: number, col: number): void;
    abstract print(text: string): void;
    abstract color(foreground: number, background?: number): void;
    abstract setPixel(x: number, y: number, color: number): void;
    abstract line(x1: number, y1: number, x2: number, y2: number, color: number, style?: string): void;
    abstract circle(x: number, y: number, radius: number, color: number): void;
    abstract paint(x: number, y: number, color: number, borderColor?: number): void;
    abstract point(x: number, y: number): number;
}
