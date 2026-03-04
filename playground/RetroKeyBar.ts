// RetroKeyBar — QBasic 4.5 F1–F10 function key bar.

export interface KeySlot {
    label: string;
    command: string;
}

const DEFAULT_KEYS: KeySlot[] = [
    { label: 'Help', command: '' },
    { label: 'Subs', command: 'retro-subs' },
    { label: 'Repeat', command: '' },
    { label: 'Output', command: 'retro-output-toggle' },
    { label: 'Run', command: 'run' },
    { label: 'Window', command: 'fullscreen' },
    { label: '\u2500', command: '' },
    { label: 'Debug', command: 'debug' },
    { label: 'Toggle BP', command: 'toggle-breakpoint' },
    { label: 'Menu', command: '' },
];

const DEBUG_KEYS: Partial<Record<number, KeySlot>> = {
    4: { label: 'Continue', command: 'run' },
    7: { label: 'Step', command: 'step-over' },
};

export default class RetroKeyBar {
    private container: HTMLElement;
    private slots: HTMLElement[] = [];
    private onExecute: (command: string) => void;
    private debugMode = false;

    constructor(container: HTMLElement, onExecute: (command: string) => void) {
        this.container = container;
        this.onExecute = onExecute;
        this.render();
    }

    private render(): void {
        this.container.innerHTML = '';
        this.slots = [];

        for (let i = 0; i < 10; i++) {
            const slot = document.createElement('div');
            slot.className = 'retro-key-slot';

            const keyLabel = document.createElement('span');
            keyLabel.className = 'retro-key-name';
            keyLabel.textContent = `F${i + 1}`;

            const funcLabel = document.createElement('span');
            funcLabel.className = 'retro-key-func';

            const key = this.getSlot(i);
            funcLabel.textContent = key.label;

            slot.appendChild(keyLabel);
            slot.appendChild(funcLabel);

            slot.addEventListener('click', () => {
                const k = this.getSlot(i);
                if (k.command) this.onExecute(k.command);
            });

            this.container.appendChild(slot);
            this.slots.push(slot);
        }
    }

    private getSlot(index: number): KeySlot {
        if (this.debugMode && DEBUG_KEYS[index]) {
            return DEBUG_KEYS[index]!;
        }
        return DEFAULT_KEYS[index];
    }

    setDebugMode(active: boolean): void {
        if (this.debugMode === active) return;
        this.debugMode = active;
        // Update labels
        for (let i = 0; i < 10; i++) {
            const funcLabel = this.slots[i]?.querySelector('.retro-key-func');
            if (funcLabel) {
                funcLabel.textContent = this.getSlot(i).label;
            }
        }
    }
}
