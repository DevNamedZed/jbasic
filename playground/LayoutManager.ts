export default class LayoutManager {
    private leftPanel: HTMLElement;
    private container: HTMLElement;
    private resizer: HTMLElement;
    private storageKey = 'jbasic-panel-width';

    constructor(resizerId: string, leftPanelId: string, containerId: string) {
        this.resizer = document.getElementById(resizerId)!;
        this.leftPanel = document.getElementById(leftPanelId)!;
        this.container = document.getElementById(containerId)!;
        this.setupResizer();
        this.restoreLayout();
    }

    private setupResizer(): void {
        let startX: number;
        let startWidth: number;

        const onMouseMove = (e: MouseEvent) => {
            const dx = e.clientX - startX;
            const newWidth = startWidth + dx;
            // Use the editor panel's left edge as base for min/max
            const rect = this.leftPanel.getBoundingClientRect();
            const containerRect = this.container.getBoundingClientRect();
            const availableWidth = containerRect.right - rect.left;
            const minWidth = 250;
            const maxWidth = availableWidth - 250; // leave room for output
            if (newWidth >= minWidth && newWidth <= maxWidth) {
                this.leftPanel.style.width = newWidth + 'px';
            }
        };

        const onMouseUp = () => {
            document.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('mouseup', onMouseUp);
            document.body.style.cursor = '';
            document.body.style.userSelect = '';
            this.saveLayout();
        };

        this.resizer.addEventListener('mousedown', (e) => {
            startX = e.clientX;
            startWidth = this.leftPanel.offsetWidth;
            document.body.style.cursor = 'col-resize';
            document.body.style.userSelect = 'none';
            document.addEventListener('mousemove', onMouseMove);
            document.addEventListener('mouseup', onMouseUp);
        });
    }

    private saveLayout(): void {
        try {
            localStorage.setItem(this.storageKey, this.leftPanel.style.width);
        } catch (_) {}
    }

    private restoreLayout(): void {
        try {
            const saved = localStorage.getItem(this.storageKey);
            if (saved) this.leftPanel.style.width = saved;
        } catch (_) {}
    }
}
