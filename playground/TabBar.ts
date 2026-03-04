// TabBar — multiple file tabs with dirty indicators and close buttons.

export interface Tab {
    id: string;
    name: string;
    content: string;
    dirty: boolean;
    filePath?: string;
}

export type TabChangeCallback = (tab: Tab) => void;
export type TabCloseCallback = (tab: Tab) => boolean; // return false to cancel close

export default class TabBar {
    private container: HTMLElement;
    private tabs: Tab[] = [];
    private activeId: string = '';
    private onChange: TabChangeCallback;
    private onClose: TabCloseCallback;
    private nextId: number = 1;

    constructor(container: HTMLElement, onChange: TabChangeCallback, onClose: TabCloseCallback) {
        this.container = container;
        this.container.className = 'tab-bar';
        this.onChange = onChange;
        this.onClose = onClose;
    }

    addTab(name: string, content: string, activate: boolean = true, filePath?: string): Tab {
        const tab: Tab = {
            id: 'tab-' + this.nextId++,
            name,
            content,
            dirty: false,
            filePath,
        };
        this.tabs.push(tab);
        if (activate || this.tabs.length === 1) {
            this.activeId = tab.id;
        }
        this.render();
        if (activate) this.onChange(tab);
        return tab;
    }

    closeTab(id: string): void {
        const idx = this.tabs.findIndex(t => t.id === id);
        if (idx === -1) return;
        const tab = this.tabs[idx];

        if (!this.onClose(tab)) return;

        this.tabs.splice(idx, 1);

        if (this.tabs.length === 0) {
            // Always keep at least one tab
            this.addTab('Untitled.bas', '');
            return;
        }

        if (this.activeId === id) {
            // Switch to adjacent tab
            const newIdx = Math.min(idx, this.tabs.length - 1);
            this.activeId = this.tabs[newIdx].id;
            this.onChange(this.tabs[newIdx]);
        }

        this.render();
    }

    getActiveTab(): Tab | null {
        return this.tabs.find(t => t.id === this.activeId) ?? null;
    }

    setActiveTab(id: string): void {
        const tab = this.tabs.find(t => t.id === id);
        if (!tab) return;
        this.activeId = id;
        this.render();
        this.onChange(tab);
    }

    updateContent(id: string, content: string): void {
        const tab = this.tabs.find(t => t.id === id);
        if (!tab) return;
        if (tab.content !== content) {
            tab.content = content;
            tab.dirty = true;
            this.render();
        }
    }

    markClean(id: string): void {
        const tab = this.tabs.find(t => t.id === id);
        if (tab && tab.dirty) {
            tab.dirty = false;
            this.render();
        }
    }

    setName(id: string, name: string): void {
        const tab = this.tabs.find(t => t.id === id);
        if (tab) {
            tab.name = name;
            this.render();
        }
    }

    getTabs(): Tab[] {
        return [...this.tabs];
    }

    cycleTab(direction: number): void {
        if (this.tabs.length <= 1) return;
        const idx = this.tabs.findIndex(t => t.id === this.activeId);
        const newIdx = (idx + direction + this.tabs.length) % this.tabs.length;
        this.setActiveTab(this.tabs[newIdx].id);
    }

    private render(): void {
        this.container.innerHTML = '';
        for (const tab of this.tabs) {
            const el = document.createElement('div');
            el.className = 'tab' + (tab.id === this.activeId ? ' tab-active' : '');

            const label = document.createElement('span');
            label.className = 'tab-label';
            label.textContent = (tab.dirty ? '\u2022 ' : '') + tab.name;
            label.addEventListener('click', () => {
                if (this.activeId !== tab.id) {
                    // Save current tab content before switching
                    this.activeId = tab.id;
                    this.render();
                    this.onChange(tab);
                }
            });

            const closeBtn = document.createElement('span');
            closeBtn.className = 'tab-close';
            closeBtn.textContent = '\u00D7';
            closeBtn.title = 'Close';
            closeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.closeTab(tab.id);
            });

            el.appendChild(label);
            el.appendChild(closeBtn);
            this.container.appendChild(el);
        }

        // "+" button for new tab
        const addBtn = document.createElement('div');
        addBtn.className = 'tab tab-add';
        addBtn.textContent = '+';
        addBtn.title = 'New file';
        addBtn.addEventListener('click', () => {
            this.addTab('Untitled.bas', '');
        });
        this.container.appendChild(addBtn);
    }
}
