// SettingsPanel — searchable settings UI rendered in sidebar.

import Settings, { SettingsDef } from './Settings';
import { THEMES } from './themes/ThemeManager';

interface SettingUI {
    key: keyof SettingsDef;
    label: string;
    type: 'boolean' | 'number' | 'select';
    options?: { value: string; label: string }[];
    min?: number;
    max?: number;
}

const SETTING_DEFS: SettingUI[] = [
    { key: 'theme', label: 'Color Theme', type: 'select', options: THEMES.map(t => ({ value: t.id, label: t.name })) },
    { key: 'fontSize', label: 'Font Size', type: 'number', min: 10, max: 30 },
    { key: 'tabSize', label: 'Tab Size', type: 'number', min: 2, max: 8 },
    { key: 'wordWrap', label: 'Word Wrap', type: 'boolean' },
    { key: 'minimap', label: 'Show Minimap', type: 'boolean' },
    { key: 'autoSave', label: 'Auto Save', type: 'boolean' },
    { key: 'retroMode', label: 'Retro Mode (QBasic 4.5)', type: 'boolean' },
];

export default class SettingsPanel {
    private container: HTMLElement;
    private settings: Settings;
    private listEl: HTMLElement;
    private searchInput: HTMLInputElement;

    constructor(container: HTMLElement, settings: Settings) {
        this.container = container;
        this.settings = settings;

        // Header
        const header = document.createElement('div');
        header.className = 'settings-header';
        header.textContent = 'SETTINGS';
        container.appendChild(header);

        // Search
        this.searchInput = document.createElement('input');
        this.searchInput.className = 'settings-search';
        this.searchInput.type = 'text';
        this.searchInput.placeholder = 'Search settings...';
        this.searchInput.addEventListener('input', () => this.render());
        container.appendChild(this.searchInput);

        // List
        this.listEl = document.createElement('div');
        this.listEl.className = 'settings-list';
        container.appendChild(this.listEl);

        this.render();
    }

    render(): void {
        const query = this.searchInput.value.toLowerCase();
        this.listEl.innerHTML = '';

        for (const def of SETTING_DEFS) {
            if (query && !def.label.toLowerCase().includes(query) && !def.key.toLowerCase().includes(query)) {
                continue;
            }

            const row = document.createElement('div');
            row.className = 'settings-row';

            const label = document.createElement('label');
            label.className = 'settings-label';
            label.textContent = def.label;
            row.appendChild(label);

            const value = this.settings.get(def.key);

            if (def.type === 'boolean') {
                const cb = document.createElement('input');
                cb.type = 'checkbox';
                cb.className = 'settings-checkbox';
                cb.checked = value as boolean;
                cb.addEventListener('change', () => {
                    this.settings.set(def.key, cb.checked as any);
                });
                row.appendChild(cb);
            } else if (def.type === 'number') {
                const input = document.createElement('input');
                input.type = 'number';
                input.className = 'settings-number';
                input.value = String(value);
                if (def.min !== undefined) input.min = String(def.min);
                if (def.max !== undefined) input.max = String(def.max);
                input.addEventListener('change', () => {
                    const n = parseInt(input.value);
                    if (!isNaN(n)) {
                        this.settings.set(def.key, n as any);
                    }
                });
                row.appendChild(input);
            } else if (def.type === 'select') {
                const sel = document.createElement('select');
                sel.className = 'settings-select';
                for (const opt of def.options || []) {
                    const optEl = document.createElement('option');
                    optEl.value = opt.value;
                    optEl.textContent = opt.label;
                    if (opt.value === value) optEl.selected = true;
                    sel.appendChild(optEl);
                }
                sel.addEventListener('change', () => {
                    this.settings.set(def.key, sel.value as any);
                });
                row.appendChild(sel);
            }

            this.listEl.appendChild(row);
        }
    }
}
