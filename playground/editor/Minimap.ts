// Minimap — scaled-down code overview on right side of editor.
// Renders non-whitespace characters as small rectangles.

import { EditorView, ViewPlugin, ViewUpdate } from '@codemirror/view';

const CHAR_WIDTH = 1.2;
const LINE_HEIGHT = 2;
const CANVAS_WIDTH = 80;
const TEXT_COLOR = '#888888';
const KEYWORD_COLOR = '#5555ff';
const VIEWPORT_COLOR = 'rgba(100, 180, 255, 0.15)';
const VIEWPORT_BORDER = 'rgba(100, 180, 255, 0.4)';

export default class Minimap {
    private canvas: HTMLCanvasElement;
    private ctx: CanvasRenderingContext2D;
    private view: EditorView | null = null;
    private visible = true;
    private renderScheduled = false;
    private lastDocText = '';

    constructor(editorContainer: HTMLElement) {
        this.canvas = document.createElement('canvas');
        this.canvas.className = 'minimap-canvas';
        this.canvas.width = CANVAS_WIDTH;
        this.canvas.height = 1;
        this.ctx = this.canvas.getContext('2d')!;
        editorContainer.style.position = 'relative';
        editorContainer.appendChild(this.canvas);

        this.canvas.addEventListener('click', (e) => this.handleClick(e));
        this.canvas.addEventListener('mousedown', (e) => this.handleDrag(e));
    }

    setView(view: EditorView): void {
        this.view = view;
    }

    toggle(): boolean {
        this.visible = !this.visible;
        this.canvas.style.display = this.visible ? '' : 'none';
        if (this.visible) this.scheduleRender();
        return this.visible;
    }

    isVisible(): boolean {
        return this.visible;
    }

    scheduleRender(): void {
        if (this.renderScheduled || !this.visible) return;
        this.renderScheduled = true;
        requestAnimationFrame(() => {
            this.renderScheduled = false;
            this.render();
        });
    }

    onDocChange(text: string): void {
        this.lastDocText = text;
        this.scheduleRender();
    }

    onScroll(): void {
        this.scheduleRender();
    }

    private render(): void {
        if (!this.view || !this.visible) return;

        const doc = this.lastDocText || this.view.state.doc.toString();
        const lines = doc.split('\n');
        const totalLines = lines.length;
        const canvasHeight = Math.max(totalLines * LINE_HEIGHT, 1);

        // Resize canvas if needed
        if (this.canvas.height !== canvasHeight) {
            this.canvas.height = canvasHeight;
        }

        const ctx = this.ctx;
        ctx.clearRect(0, 0, CANVAS_WIDTH, canvasHeight);

        // Render text lines as small rectangles
        for (let i = 0; i < totalLines; i++) {
            const line = lines[i];
            const y = i * LINE_HEIGHT;

            for (let j = 0; j < line.length && j * CHAR_WIDTH < CANVAS_WIDTH; j++) {
                const ch = line[j];
                if (ch === ' ' || ch === '\t') continue;
                const x = j * CHAR_WIDTH;
                // Use different color for uppercase keywords (rough heuristic)
                ctx.fillStyle = (/[A-Z]/.test(ch) && j < 20) ? KEYWORD_COLOR : TEXT_COLOR;
                ctx.fillRect(x, y, CHAR_WIDTH, LINE_HEIGHT - 0.5);
            }
        }

        // Draw viewport indicator
        const scrollInfo = this.view.scrollDOM;
        const scrollTop = scrollInfo.scrollTop;
        const scrollHeight = scrollInfo.scrollHeight;
        const clientHeight = scrollInfo.clientHeight;

        if (scrollHeight > 0 && totalLines > 0) {
            const pixelsPerLine = scrollHeight / totalLines;
            const viewStartLine = scrollTop / pixelsPerLine;
            const viewEndLine = (scrollTop + clientHeight) / pixelsPerLine;

            const viewY = viewStartLine * LINE_HEIGHT;
            const viewH = Math.max((viewEndLine - viewStartLine) * LINE_HEIGHT, 4);

            ctx.fillStyle = VIEWPORT_COLOR;
            ctx.fillRect(0, viewY, CANVAS_WIDTH, viewH);
            ctx.strokeStyle = VIEWPORT_BORDER;
            ctx.lineWidth = 1;
            ctx.strokeRect(0.5, viewY + 0.5, CANVAS_WIDTH - 1, viewH - 1);
        }
    }

    private handleClick(e: MouseEvent): void {
        if (!this.view) return;
        const rect = this.canvas.getBoundingClientRect();
        const y = e.clientY - rect.top;
        const line = Math.floor(y / LINE_HEIGHT) + 1;
        const totalLines = this.view.state.doc.lines;
        const targetLine = Math.max(1, Math.min(line, totalLines));
        const lineInfo = this.view.state.doc.line(targetLine);
        this.view.dispatch({
            effects: EditorView.scrollIntoView(lineInfo.from, { y: 'center' }),
        });
    }

    private handleDrag(e: MouseEvent): void {
        if (!this.view) return;
        e.preventDefault();

        const onMove = (me: MouseEvent) => {
            const rect = this.canvas.getBoundingClientRect();
            const y = me.clientY - rect.top;
            const line = Math.floor(y / LINE_HEIGHT) + 1;
            const totalLines = this.view!.state.doc.lines;
            const targetLine = Math.max(1, Math.min(line, totalLines));
            const lineInfo = this.view!.state.doc.line(targetLine);
            this.view!.dispatch({
                effects: EditorView.scrollIntoView(lineInfo.from, { y: 'center' }),
            });
        };

        const onUp = () => {
            document.removeEventListener('mousemove', onMove);
            document.removeEventListener('mouseup', onUp);
        };

        document.addEventListener('mousemove', onMove);
        document.addEventListener('mouseup', onUp);
    }
}

// ViewPlugin to connect minimap to editor events
export function minimapPlugin(minimap: Minimap): any {
    return ViewPlugin.fromClass(class {
        constructor(view: EditorView) {
            minimap.setView(view);
            minimap.onDocChange(view.state.doc.toString());
        }
        update(update: ViewUpdate): void {
            if (update.docChanged) {
                minimap.onDocChange(update.state.doc.toString());
            } else if (update.geometryChanged) {
                minimap.onScroll();
            }
        }
    });
}
