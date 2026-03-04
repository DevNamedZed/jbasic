import Screen from '../Screen';
import { ScreenModeInfo } from '../ScreenMode';

// Standard EGA 16-color palette
const EGA_PALETTE: string[] = [
    '#000000', // 0: Black
    '#0000AA', // 1: Blue
    '#00AA00', // 2: Green
    '#00AAAA', // 3: Cyan
    '#AA0000', // 4: Red
    '#AA00AA', // 5: Magenta
    '#AA5500', // 6: Brown
    '#AAAAAA', // 7: Light Gray
    '#555555', // 8: Dark Gray
    '#5555FF', // 9: Light Blue
    '#55FF55', // 10: Light Green
    '#55FFFF', // 11: Light Cyan
    '#FF5555', // 12: Light Red
    '#FF55FF', // 13: Light Magenta
    '#FFFF55', // 14: Yellow
    '#FFFFFF', // 15: White
];

// Character width/height for bitmap text rendering (8x16 DOS font cells)
const CHAR_WIDTH = 8;
const DEFAULT_CHAR_HEIGHT = 16;

// Maximum pixel dimensions for any single ImageData allocation
const MAX_IMAGEDATA_DIM = 4096;

export default class CanvasScreen extends Screen {
    private canvas: HTMLCanvasElement;
    private ctx: CanvasRenderingContext2D;
    private mode: ScreenModeInfo | null = null;
    private palette: string[] = [...EGA_PALETTE];
    private fgColor = 15;
    private bgColor = 0;
    private cursorRow = 1;
    private cursorCol = 1;
    private pendingWrap = false;  // Deferred column wrap (QBasic behavior)
    private paletteBuffer: Uint8Array | null = null;
    private viewTop = 1;
    private viewBottom = 25;
    private charHeight = DEFAULT_CHAR_HEIGHT;

    constructor(canvas: HTMLCanvasElement) {
        super();
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d')!;
        this.ctx.imageSmoothingEnabled = false;
    }

    setMode(screenMode: ScreenModeInfo): void {
        this.mode = screenMode;
        if (screenMode.width > 0 && screenMode.height > 0) {
            // Graphics mode: calculate charHeight from screen dimensions
            this.canvas.width = screenMode.width;
            this.canvas.height = screenMode.height;
            this.charHeight = Math.floor(screenMode.height / screenMode.textRows);
        } else {
            // Text mode (0): use 640x400 for 80x25 text
            this.charHeight = DEFAULT_CHAR_HEIGHT;
            this.canvas.width = screenMode.textColumns * CHAR_WIDTH;
            this.canvas.height = screenMode.textRows * this.charHeight;
        }
        this.viewTop = 1;
        this.viewBottom = screenMode.textRows;
        this.ctx.imageSmoothingEnabled = false;
        this.paletteBuffer = new Uint8Array(this.canvas.width * this.canvas.height);
        this.cls();
    }

    cls(mode?: number): void {
        const m = mode ?? 0;
        const bg = this.parseColor(this.bgColor);
        const ch = this.charHeight;
        this.pendingWrap = false;

        if (m === 2) {
            // CLS 2: Clear text viewport only (VIEW PRINT range)
            const top = (this.viewTop - 1) * ch;
            const height = (this.viewBottom - this.viewTop + 1) * ch;
            this.ctx.fillStyle = bg;
            this.ctx.fillRect(0, top, this.canvas.width, height);
            this.fillPaletteRect(0, top, this.canvas.width, height, this.bgColor);
            this.cursorRow = this.viewTop;
            this.cursorCol = 1;
        } else if (m === 1) {
            // CLS 1: Clear graphics viewport (full canvas, preserving text state)
            this.ctx.fillStyle = bg;
            this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
            if (this.paletteBuffer) this.paletteBuffer.fill(this.bgColor);
            // Don't reset cursor for CLS 1
        } else {
            // CLS 0 or CLS with no arg: Clear everything
            this.ctx.fillStyle = bg;
            this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
            if (this.paletteBuffer) this.paletteBuffer.fill(this.bgColor);
            this.cursorRow = 1;
            this.cursorCol = 1;
        }
    }

    locate(row: number, col: number): void {
        const maxRows = this.mode?.textRows ?? 25;
        const maxCols = this.mode?.textColumns ?? 80;
        this.cursorRow = Math.max(1, Math.min(row, maxRows));
        this.cursorCol = Math.max(1, Math.min(col, maxCols));
        this.pendingWrap = false;
    }

    getCursorRow(): number { return this.cursorRow; }
    getCursorCol(): number { return this.cursorCol; }

    backspace(): void {
        if (this.cursorCol > 1) {
            this.cursorCol--;
        }
        const x = (this.cursorCol - 1) * CHAR_WIDTH;
        const y = (this.cursorRow - 1) * this.charHeight;
        this.ctx.fillStyle = this.parseColor(this.bgColor);
        this.ctx.fillRect(x, y, CHAR_WIDTH, this.charHeight);
    }

    private fillPaletteRect(x: number, y: number, w: number, h: number, color: number): void {
        if (!this.paletteBuffer) return;
        const cw = this.canvas.width;
        const ch = this.canvas.height;
        for (let py = y; py < y + h; py++) {
            if (py < 0 || py >= ch) continue;
            for (let px = x; px < x + w; px++) {
                if (px < 0 || px >= cw) continue;
                this.paletteBuffer[py * cw + px] = color;
            }
        }
    }

    print(text: string): void {
        const ch = this.charHeight;

        for (let i = 0; i < text.length; i++) {
            const c = text[i];
            if (c === '\n') {
                this.pendingWrap = false;
                this.advanceRow();
                this.cursorCol = 1;
                continue;
            }

            // Execute deferred wrap from previous character at last column
            if (this.pendingWrap) {
                this.pendingWrap = false;
                this.cursorCol = 1;
                this.advanceRow();
            }

            const x = (this.cursorCol - 1) * CHAR_WIDTH;
            const y = (this.cursorRow - 1) * ch;
            const code = c.charCodeAt(0);

            // Clear character cell with background
            this.ctx.fillStyle = this.parseColor(this.bgColor);
            this.ctx.fillRect(x, y, CHAR_WIDTH, ch);
            this.fillPaletteRect(x, y, CHAR_WIDTH, ch, this.bgColor);

            // Handle DOS CP437 block characters by drawing rectangles
            if (code === 219) {
                // Full block
                this.ctx.fillStyle = this.parseColor(this.fgColor);
                this.ctx.fillRect(x, y, CHAR_WIDTH, ch);
                this.fillPaletteRect(x, y, CHAR_WIDTH, ch, this.fgColor);
            } else if (code === 220) {
                // Lower half block
                const top = y + Math.floor(ch / 2);
                const height = Math.ceil(ch / 2);
                this.ctx.fillStyle = this.parseColor(this.fgColor);
                this.ctx.fillRect(x, top, CHAR_WIDTH, height);
                this.fillPaletteRect(x, top, CHAR_WIDTH, height, this.fgColor);
            } else if (code === 223) {
                // Upper half block
                const height = Math.floor(ch / 2);
                this.ctx.fillStyle = this.parseColor(this.fgColor);
                this.ctx.fillRect(x, y, CHAR_WIDTH, height);
                this.fillPaletteRect(x, y, CHAR_WIDTH, height, this.fgColor);
            } else if (code === 176) {
                // Light shade — mark as fgColor in paletteBuffer
                this.ctx.fillStyle = this.parseColor(this.fgColor);
                this.ctx.globalAlpha = 0.25;
                this.ctx.fillRect(x, y, CHAR_WIDTH, ch);
                this.ctx.globalAlpha = 1;
                this.fillPaletteRect(x, y, CHAR_WIDTH, ch, this.fgColor);
            } else if (code === 177) {
                // Medium shade
                this.ctx.fillStyle = this.parseColor(this.fgColor);
                this.ctx.globalAlpha = 0.5;
                this.ctx.fillRect(x, y, CHAR_WIDTH, ch);
                this.ctx.globalAlpha = 1;
                this.fillPaletteRect(x, y, CHAR_WIDTH, ch, this.fgColor);
            } else if (code === 178) {
                // Dark shade
                this.ctx.fillStyle = this.parseColor(this.fgColor);
                this.ctx.globalAlpha = 0.75;
                this.ctx.fillRect(x, y, CHAR_WIDTH, ch);
                this.ctx.globalAlpha = 1;
                this.fillPaletteRect(x, y, CHAR_WIDTH, ch, this.fgColor);
            } else {
                // Regular character — text drawn to canvas, mark cell as fgColor
                this.ctx.fillStyle = this.parseColor(this.fgColor);
                this.ctx.font = `${ch}px monospace`;
                this.ctx.textBaseline = 'top';
                this.ctx.fillText(c, x, y);
            }

            this.cursorCol++;
            const cols = this.mode?.textColumns ?? 80;
            if (this.cursorCol > cols) {
                // Defer the wrap — don't advance row until next character is printed
                this.pendingWrap = true;
            }
        }
    }

    private advanceRow(): void {
        if (this.cursorRow >= this.viewBottom) {
            // Scroll: move rows viewTop+1..viewBottom up by one row, clear bottom row
            const ch = this.charHeight;
            const w = this.canvas.width;
            const srcY = this.viewTop * ch;       // pixel start of row viewTop+1
            const dstY = (this.viewTop - 1) * ch; // pixel start of row viewTop
            const scrollHeight = (this.viewBottom - this.viewTop) * ch; // rows to copy
            if (scrollHeight > 0) {
                const imgData = this.safeGetImageData(0, srcY, w, scrollHeight);
                if (!imgData) return;
                // Clear the entire viewport region first
                this.ctx.fillStyle = this.parseColor(this.bgColor);
                this.ctx.fillRect(0, dstY, w, (this.viewBottom - this.viewTop + 1) * ch);
                // Put back shifted up by one row
                this.ctx.putImageData(imgData, 0, dstY);
                // Scroll paletteBuffer to match
                if (this.paletteBuffer) {
                    const dstIdx = dstY * w;
                    const srcIdx = srcY * w;
                    const len = scrollHeight * w;
                    this.paletteBuffer.copyWithin(dstIdx, srcIdx, srcIdx + len);
                    // Clear bottom row to bgColor
                    this.paletteBuffer.fill(this.bgColor, dstIdx + len, dstIdx + len + ch * w);
                }
            }
            // cursorRow stays at viewBottom
        } else {
            this.cursorRow++;
        }
    }

    color(foreground: number, background?: number): void {
        this.fgColor = foreground;
        if (background !== undefined) {
            this.bgColor = background;
        }
    }

    setPixel(x: number, y: number, color: number): void {
        const w = this.canvas.width;
        if (x < 0 || x >= w || y < 0 || y >= this.canvas.height) return;
        this.ctx.fillStyle = this.parseColor(color);
        this.ctx.fillRect(x, y, 1, 1);
        if (this.paletteBuffer) this.paletteBuffer[y * w + x] = color;
    }

    line(x1: number, y1: number, x2: number, y2: number, color: number, style?: string): void {
        if (style === 'BF') {
            // Filled box
            const lx = Math.min(x1, x2);
            const ly = Math.min(y1, y2);
            const w = Math.abs(x2 - x1) + 1;
            const h = Math.abs(y2 - y1) + 1;
            this.ctx.fillStyle = this.parseColor(color);
            this.ctx.fillRect(lx, ly, w, h);
            this.fillPaletteRect(lx, ly, w, h, color);
        } else if (style === 'B') {
            // Box outline — use Bresenham lines for pixel-accurate paletteBuffer tracking
            const lx = Math.round(Math.min(x1, x2));
            const ly = Math.round(Math.min(y1, y2));
            const rx = Math.round(Math.max(x1, x2));
            const by = Math.round(Math.max(y1, y2));
            this.drawLineBresenham(lx, ly, rx, ly, color); // top
            this.drawLineBresenham(lx, by, rx, by, color); // bottom
            this.drawLineBresenham(lx, ly, lx, by, color); // left
            this.drawLineBresenham(rx, ly, rx, by, color); // right
        } else {
            // Regular line
            this.drawLineBresenham(x1, y1, x2, y2, color);
        }
    }

    private drawLineBresenham(x1: number, y1: number, x2: number, y2: number, color: number): void {
        x1 = Math.round(x1);
        y1 = Math.round(y1);
        x2 = Math.round(x2);
        y2 = Math.round(y2);
        const dx = Math.abs(x2 - x1);
        const dy = Math.abs(y2 - y1);
        const sx = x1 < x2 ? 1 : -1;
        const sy = y1 < y2 ? 1 : -1;
        let err = dx - dy;
        while (true) {
            this.setPixel(x1, y1, color);
            if (x1 === x2 && y1 === y2) break;
            const e2 = 2 * err;
            if (e2 > -dy) { err -= dy; x1 += sx; }
            if (e2 < dx) { err += dx; y1 += sy; }
        }
    }

    circle(x: number, y: number, radius: number, color: number, start?: number, end?: number, aspect?: number): void {
        const asp = aspect !== undefined ? Math.abs(aspect) : 1;
        const isFullCircle = start === undefined && end === undefined;
        const drawRadiusStart = start !== undefined && start < 0;
        const drawRadiusEnd = end !== undefined && end < 0;
        const startAngle = start !== undefined ? Math.abs(start) : 0;
        const endAngle = end !== undefined ? Math.abs(end) : Math.PI * 2;

        if (isFullCircle && asp === 1) {
            // Fast path: Bresenham midpoint circle with 8-way symmetry
            this.drawCircleBresenham(Math.round(x), Math.round(y), Math.round(radius), color);
        } else {
            // General path: parametric arc/ellipse
            this.drawArc(x, y, radius, color, startAngle, endAngle, asp);
        }

        // Draw radius lines from center to arc endpoints (when angles were negative)
        if (drawRadiusStart) {
            const yR = radius * asp;
            this.drawLineBresenham(Math.round(x), Math.round(y),
                Math.round(x + radius * Math.cos(startAngle)),
                Math.round(y - yR * Math.sin(startAngle)), color);
        }
        if (drawRadiusEnd) {
            const yR = radius * asp;
            this.drawLineBresenham(Math.round(x), Math.round(y),
                Math.round(x + radius * Math.cos(endAngle)),
                Math.round(y - yR * Math.sin(endAngle)), color);
        }
    }

    private drawCircleBresenham(cx: number, cy: number, r: number, color: number): void {
        if (r <= 0) { this.setPixel(cx, cy, color); return; }
        let px = r, py = 0;
        let d = 1 - r;
        // Plot initial points on axes
        this.setPixel(cx + r, cy, color);
        this.setPixel(cx - r, cy, color);
        this.setPixel(cx, cy + r, color);
        this.setPixel(cx, cy - r, color);
        while (px > py) {
            py++;
            if (d < 0) {
                d += 2 * py + 1;
            } else {
                px--;
                d += 2 * (py - px) + 1;
            }
            this.setPixel(cx + px, cy + py, color);
            this.setPixel(cx - px, cy + py, color);
            this.setPixel(cx + px, cy - py, color);
            this.setPixel(cx - px, cy - py, color);
            this.setPixel(cx + py, cy + px, color);
            this.setPixel(cx - py, cy + px, color);
            this.setPixel(cx + py, cy - px, color);
            this.setPixel(cx - py, cy - px, color);
        }
    }

    private drawArc(cx: number, cy: number, r: number, color: number,
                    startAngle: number, endAngle: number, asp: number): void {
        const yR = r * asp;
        const maxR = Math.max(r, yR);
        if (maxR <= 0) { this.setPixel(Math.round(cx), Math.round(cy), color); return; }
        // Handle wrap-around: when startAngle > endAngle, the arc wraps through 0
        // e.g., CIRCLE ..., 15*pi/8, pi/4 draws from 337.5° through 0° to 45°
        let effectiveEnd = endAngle;
        if (startAngle > endAngle) {
            effectiveEnd = endAngle + 2 * Math.PI;
        }
        // Step size: ensure at most 1 pixel gap between consecutive points
        const step = 0.5 / maxR;
        let prevPx = -1, prevPy = -1;
        for (let angle = startAngle; angle <= effectiveEnd + step * 0.5; angle += step) {
            const a = Math.min(angle, effectiveEnd);
            const npx = Math.round(cx + r * Math.cos(a));
            const npy = Math.round(cy - yR * Math.sin(a));
            if (npx !== prevPx || npy !== prevPy) {
                this.setPixel(npx, npy, color);
                prevPx = npx;
                prevPy = npy;
            }
        }
    }

    paint(x: number, y: number, color: number, borderColor?: number): void {
        if (!this.mode) return;

        x = Math.round(x);
        y = Math.round(y);
        const w = this.canvas.width;
        const h = this.canvas.height;
        if (x < 0 || x >= w || y < 0 || y >= h) return;

        // Read current pixel data from canvas (local — not stored as field)
        const imgData = this.safeGetImageData(0, 0, w, h);
        if (!imgData) return;
        const data = imgData.data;

        const [fr, fg, fb] = this.colorToRGB(color);
        const border = borderColor !== undefined ? borderColor : color;
        const [br, bg, bb] = this.colorToRGB(border);

        // Get the color at the start point
        const startIdx = (y * w + x) * 4;
        const sr = data[startIdx];
        const sGreen = data[startIdx + 1];
        const sb = data[startIdx + 2];

        // Don't fill if start is already the fill color or the border color
        if (sr === fr && sGreen === fg && sb === fb) return;
        if (sr === br && sGreen === bg && sb === bb) return;

        const stack: [number, number][] = [[x, y]];
        const visited = new Set<number>();

        while (stack.length > 0) {
            const [cx, cy] = stack.pop()!;
            if (cx < 0 || cx >= w || cy < 0 || cy >= h) continue;

            const key = cy * w + cx;
            if (visited.has(key)) continue;
            visited.add(key);

            const idx = key * 4;
            const pr = data[idx];
            const pGreen = data[idx + 1];
            const pb = data[idx + 2];

            // Stop at border color
            if (pr === br && pGreen === bg && pb === bb) continue;
            // Stop at fill color (already filled)
            if (pr === fr && pGreen === fg && pb === fb) continue;
            // Only fill pixels that match the starting color
            if (pr !== sr || pGreen !== sGreen || pb !== sb) continue;

            // Fill this pixel
            data[idx] = fr;
            data[idx + 1] = fg;
            data[idx + 2] = fb;
            data[idx + 3] = 255;
            if (this.paletteBuffer) this.paletteBuffer[key] = color;

            stack.push([cx + 1, cy], [cx - 1, cy], [cx, cy + 1], [cx, cy - 1]);
        }

        this.ctx.putImageData(imgData, 0, 0);
    }

    point(x: number, y: number): number {
        x = Math.round(x);
        y = Math.round(y);
        if (this.paletteBuffer && x >= 0 && x < this.canvas.width && y >= 0 && y < this.canvas.height) {
            return this.paletteBuffer[y * this.canvas.width + x];
        }
        const imgData = this.safeGetImageData(x, y, 1, 1);
        if (!imgData) return 0;
        return this.rgbToPaletteIndex(imgData.data[0], imgData.data[1], imgData.data[2]);
    }

    getSprite(x1: number, y1: number, x2: number, y2: number): number[] {
        const lx = Math.round(Math.min(x1, x2));
        const ly = Math.round(Math.min(y1, y2));
        const w = Math.round(Math.abs(x2 - x1)) + 1;
        const h = Math.round(Math.abs(y2 - y1)) + 1;
        const canvasW = this.canvas.width;
        const result: number[] = [w, h];

        if (this.paletteBuffer) {
            // Read palette indices directly — avoids lossy RGB→palette conversion
            // when multiple palette entries map to the same RGB color
            for (let py = ly; py < ly + h; py++) {
                for (let px = lx; px < lx + w; px++) {
                    if (px >= 0 && px < canvasW && py >= 0 && py < this.canvas.height) {
                        result.push(this.paletteBuffer[py * canvasW + px]);
                    } else {
                        result.push(0);
                    }
                }
            }
        } else {
            const imgData = this.safeGetImageData(lx, ly, w, h);
            if (!imgData) return [0, 0];
            for (let i = 0; i < imgData.data.length; i += 4) {
                result.push(this.rgbToPaletteIndex(imgData.data[i], imgData.data[i + 1], imgData.data[i + 2]));
            }
        }
        return result;
    }

    putSprite(x: number, y: number, data: number[], action: string): void {
        x = Math.round(x);
        y = Math.round(y);
        if (data.length < 2) return;

        // Detect format: our internal [w, h, ...pixels] vs QBasic packed LONGs
        const decoded = this.isInternalSpriteFormat(data)
            ? data
            : this.decodeQBSprite(data);

        const w = decoded[0];
        const h = decoded[1];
        if (w <= 0 || h <= 0 || w > 2000 || h > 2000) return;

        const canvasW = this.canvas.width;
        const canvasH = this.canvas.height;

        if (action === 'XOR') {
            // XOR mode: read existing pixels and XOR with sprite data
            const existing = this.safeGetImageData(x, y, w, h);
            if (!existing) return;
            for (let py = 0; py < h; py++) {
                for (let px = 0; px < w; px++) {
                    const srcColor = decoded[2 + py * w + px] ?? 0;
                    const destIdx = (py * w + px) * 4;
                    // Use paletteBuffer for dest color to avoid palette collision issues
                    const cx = x + px, cy = y + py;
                    const destColor = (this.paletteBuffer && cx >= 0 && cx < canvasW && cy >= 0 && cy < canvasH)
                        ? this.paletteBuffer[cy * canvasW + cx]
                        : this.rgbToPaletteIndex(existing.data[destIdx], existing.data[destIdx + 1], existing.data[destIdx + 2]);
                    const xored = destColor ^ srcColor;
                    const [r, g, b] = this.colorToRGB(xored);
                    existing.data[destIdx] = r;
                    existing.data[destIdx + 1] = g;
                    existing.data[destIdx + 2] = b;
                    existing.data[destIdx + 3] = 255;
                    // Update paletteBuffer
                    if (this.paletteBuffer && cx >= 0 && cx < canvasW && cy >= 0 && cy < canvasH) {
                        this.paletteBuffer[cy * canvasW + cx] = xored;
                    }
                }
            }
            this.ctx.putImageData(existing, x, y);
        } else {
            // PSET, PRESET, AND, OR — just draw directly for now (PSET default)
            const imgData = this.safeCreateImageData(w, h);
            if (!imgData) return;
            for (let py = 0; py < h; py++) {
                for (let px = 0; px < w; px++) {
                    const c = decoded[2 + py * w + px] ?? 0;
                    const paletteIdx = action === 'PRESET' ? (~c & 0xF) : c;
                    const [r, g, b] = this.colorToRGB(paletteIdx);
                    const idx = (py * w + px) * 4;
                    imgData.data[idx] = r;
                    imgData.data[idx + 1] = g;
                    imgData.data[idx + 2] = b;
                    imgData.data[idx + 3] = 255;
                    // Update paletteBuffer
                    const cx = x + px, cy = y + py;
                    if (this.paletteBuffer && cx >= 0 && cx < canvasW && cy >= 0 && cy < canvasH) {
                        this.paletteBuffer[cy * canvasW + cx] = paletteIdx;
                    }
                }
            }
            this.ctx.putImageData(imgData, x, y);
        }
    }

    // Detect our internal sprite format: [width_pixels, height_pixels, ...palette_indices]
    // Internal format has exactly w*h+2 elements with small w,h values.
    private isInternalSpriteFormat(data: number[]): boolean {
        if (data.length < 2) return false;
        const w = data[0];
        const h = data[1];
        return w > 0 && h > 0 && w <= 2000 && h <= 2000
            && Number.isInteger(w) && Number.isInteger(h)
            && w * h + 2 === data.length;
    }

    // Decode QBasic packed GET/PUT sprite format into [w, h, ...palette_indices].
    // QBasic format: array of LONGs where first LONG packs (width_bits | height<<16),
    // remaining LONGs contain packed pixel data (little-endian bytes).
    // For planar modes (EGA: SCREEN 7/9/12): 4 planes × 1 bit/pixel, row-interleaved.
    // For CGA (SCREEN 1): 2 bits/pixel, single plane.
    // For VGA (SCREEN 13): 8 bits/pixel, single plane.
    private decodeQBSprite(data: number[]): number[] {
        if (data.length < 1) return [0, 0];

        const header = data[0] >>> 0; // unsigned 32-bit
        const widthBits = header & 0xFFFF;
        const height = (header >>> 16) & 0xFFFF;

        if (widthBits === 0 || height === 0 || height > 2000) return [0, 0];

        // Determine format from current screen mode
        const colors = this.mode?.colors ?? 16;
        let bppPerPlane: number;
        let planes: number;
        if (colors <= 2) { bppPerPlane = 1; planes = 1; }
        else if (colors <= 4) { bppPerPlane = 2; planes = 1; }
        else if (colors <= 16) { bppPerPlane = 1; planes = 4; }
        else { bppPerPlane = 8; planes = 1; }

        const widthPixels = Math.floor(widthBits / bppPerPlane);
        if (widthPixels <= 0 || widthPixels > 2000) return [0, 0];

        // Convert LONGs to bytes (little-endian)
        const bytes: number[] = [];
        for (let i = 1; i < data.length; i++) {
            const u = data[i] >>> 0;
            bytes.push(u & 0xFF);
            bytes.push((u >>> 8) & 0xFF);
            bytes.push((u >>> 16) & 0xFF);
            bytes.push((u >>> 24) & 0xFF);
        }

        const bytesPerRow = Math.ceil(widthBits / 8);
        const result: number[] = [widthPixels, height];

        if (planes > 1) {
            // Planar mode (EGA): row-interleaved — for each row, all planes stored consecutively
            for (let py = 0; py < height; py++) {
                for (let px = 0; px < widthPixels; px++) {
                    let color = 0;
                    for (let p = 0; p < planes; p++) {
                        const byteIdx = py * bytesPerRow * planes + p * bytesPerRow + Math.floor(px / 8);
                        const bitIdx = 7 - (px % 8);
                        const bit = ((bytes[byteIdx] ?? 0) >>> bitIdx) & 1;
                        color |= (bit << p);
                    }
                    result.push(color);
                }
            }
        } else if (bppPerPlane === 2) {
            // CGA: 2 bits per pixel, packed 4 pixels per byte, MSB first
            for (let py = 0; py < height; py++) {
                for (let px = 0; px < widthPixels; px++) {
                    const bitOffset = px * 2;
                    const byteIdx = py * bytesPerRow + Math.floor(bitOffset / 8);
                    const shift = 6 - (bitOffset % 8);
                    const color = ((bytes[byteIdx] ?? 0) >>> shift) & 3;
                    result.push(color);
                }
            }
        } else if (bppPerPlane === 8) {
            // VGA 256-color: 1 byte per pixel
            for (let py = 0; py < height; py++) {
                for (let px = 0; px < widthPixels; px++) {
                    result.push(bytes[py * bytesPerRow + px] ?? 0);
                }
            }
        } else {
            // 1bpp single plane (SCREEN 2)
            for (let py = 0; py < height; py++) {
                for (let px = 0; px < widthPixels; px++) {
                    const byteIdx = py * bytesPerRow + Math.floor(px / 8);
                    const bitIdx = 7 - (px % 8);
                    result.push(((bytes[byteIdx] ?? 0) >>> bitIdx) & 1);
                }
            }
        }

        return result;
    }

    private parseColor(color: number): string {
        const idx = Math.floor(color) % this.palette.length;
        return this.palette[idx < 0 ? idx + this.palette.length : idx] || '#FFFFFF';
    }

    private colorToRGB(color: number): [number, number, number] {
        const css = this.parseColor(color);
        const r = parseInt(css.slice(1, 3), 16);
        const g = parseInt(css.slice(3, 5), 16);
        const b = parseInt(css.slice(5, 7), 16);
        return [r, g, b];
    }

    private rgbToPaletteIndex(r: number, g: number, b: number): number {
        let bestIdx = 0;
        let bestDist = Infinity;
        for (let i = 0; i < this.palette.length; i++) {
            const [pr, pg, pb] = this.colorToRGBFromCSS(this.palette[i]);
            const dist = (r - pr) ** 2 + (g - pg) ** 2 + (b - pb) ** 2;
            if (dist < bestDist) {
                bestDist = dist;
                bestIdx = i;
            }
        }
        return bestIdx;
    }

    private colorToRGBFromCSS(css: string): [number, number, number] {
        return [
            parseInt(css.slice(1, 3), 16),
            parseInt(css.slice(3, 5), 16),
            parseInt(css.slice(5, 7), 16),
        ];
    }

    viewPrint(top?: number, bottom?: number): void {
        if (top !== undefined && bottom !== undefined) {
            this.viewTop = top;
            this.viewBottom = bottom;
        } else {
            // Reset to full screen
            this.viewTop = 1;
            this.viewBottom = this.mode?.textRows ?? 25;
        }
        this.cursorRow = this.viewTop;
        this.cursorCol = 1;
    }

    setTextSize(cols: number, rows?: number): void {
        if (!this.mode) return;
        const newRows = rows ?? this.mode.textRows;
        const newCols = cols ?? this.mode.textColumns;
        // Adjust char height to fit rows in a fixed 400px height (matching QBasic behavior)
        // WIDTH 80, 25 → 16px chars, WIDTH 80, 50 → 8px chars
        const baseHeight = this.mode.textRows * DEFAULT_CHAR_HEIGHT; // 400 for SCREEN 0
        this.charHeight = Math.floor(baseHeight / newRows);
        this.mode = { ...this.mode, textColumns: newCols, textRows: newRows };
        this.canvas.width = newCols * CHAR_WIDTH;
        this.canvas.height = newRows * this.charHeight;
        this.ctx.imageSmoothingEnabled = false;
        this.paletteBuffer = new Uint8Array(this.canvas.width * this.canvas.height);
        this.viewBottom = newRows;
        this.cls();
    }

    setPalette(attr: number, colorValue: number): void {
        // QBasic EGA palette mapping: colorValue is a 6-bit VGA color
        // For simplicity, map to our 16-color palette
        if (attr >= 0 && attr < this.palette.length) {
            // Convert 6-bit VGA color (0-63) to RGB
            const r = ((colorValue & 0x20) ? 0xAA : 0) + ((colorValue & 0x04) ? 0x55 : 0);
            const g = ((colorValue & 0x10) ? 0xAA : 0) + ((colorValue & 0x02) ? 0x55 : 0);
            const b = ((colorValue & 0x08) ? 0xAA : 0) + ((colorValue & 0x01) ? 0x55 : 0);
            this.palette[attr] = `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
        }
    }

    /** Safely create an ImageData, returning null on OOM or invalid dimensions. */
    private safeCreateImageData(w: number, h: number): ImageData | null {
        w = Math.round(w);
        h = Math.round(h);
        if (w <= 0 || h <= 0 || w > MAX_IMAGEDATA_DIM || h > MAX_IMAGEDATA_DIM) return null;
        try { return this.ctx.createImageData(w, h); } catch { return null; }
    }

    /** Safely get ImageData from canvas, returning null on OOM or invalid dimensions. */
    private safeGetImageData(x: number, y: number, w: number, h: number): ImageData | null {
        x = Math.round(x);
        y = Math.round(y);
        w = Math.round(w);
        h = Math.round(h);
        if (w <= 0 || h <= 0 || w > MAX_IMAGEDATA_DIM || h > MAX_IMAGEDATA_DIM) return null;
        try { return this.ctx.getImageData(x, y, w, h); } catch { return null; }
    }

}
