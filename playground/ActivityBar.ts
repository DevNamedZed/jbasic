// ActivityBar — left icon bar with panel switching (VS Code-style).

export interface ActivityBarItem {
    id: string;
    icon: string;
    title: string;
}

export type ActivityBarCallback = (id: string | null) => void;

export default class ActivityBar {
    private container: HTMLElement;
    private items: ActivityBarItem[] = [];
    private activeId: string | null = null;
    private onChange: ActivityBarCallback;

    constructor(container: HTMLElement, onChange: ActivityBarCallback) {
        this.container = container;
        this.container.className = 'activity-bar';
        this.onChange = onChange;
    }

    addItem(item: ActivityBarItem): void {
        this.items.push(item);
        this.render();
    }

    setActive(id: string | null): void {
        this.activeId = id;
        this.render();
    }

    getActive(): string | null {
        return this.activeId;
    }

    private render(): void {
        this.container.innerHTML = '';
        for (const item of this.items) {
            const btn = document.createElement('button');
            btn.className = 'activity-bar-btn' + (item.id === this.activeId ? ' active' : '');
            btn.title = item.title;
            btn.textContent = item.icon;
            btn.addEventListener('click', () => {
                if (this.activeId === item.id) {
                    // Toggle off — hide sidebar
                    this.activeId = null;
                } else {
                    this.activeId = item.id;
                }
                this.render();
                this.onChange(this.activeId);
            });
            this.container.appendChild(btn);
        }
    }
}
