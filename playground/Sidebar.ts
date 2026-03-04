// Sidebar — collapsible sidebar container that hosts panels.

export default class Sidebar {
    private container: HTMLElement;
    private panels = new Map<string, HTMLElement>();
    private activeId: string | null = null;

    constructor(container: HTMLElement) {
        this.container = container;
        this.container.className = 'sidebar';
    }

    registerPanel(id: string, element: HTMLElement): void {
        element.className = (element.className || '') + ' sidebar-panel';
        element.style.display = 'none';
        this.container.appendChild(element);
        this.panels.set(id, element);
    }

    showPanel(id: string | null): void {
        this.activeId = id;
        for (const [panelId, el] of this.panels) {
            el.style.display = panelId === id ? '' : 'none';
        }
        this.container.style.display = id ? '' : 'none';
    }

    getActivePanel(): string | null {
        return this.activeId;
    }

    isVisible(): boolean {
        return this.activeId !== null;
    }
}
