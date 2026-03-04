// Settings — centralized settings store with localStorage persistence.

export interface SettingsDef {
    fontSize: number;
    wordWrap: boolean;
    minimap: boolean;
    tabSize: number;
    theme: string;
    autoSave: boolean;
    retroMode: boolean;
}

export type SettingsChangeCallback = (key: keyof SettingsDef, value: any) => void;

const DEFAULTS: SettingsDef = {
    fontSize: 15,
    wordWrap: false,
    minimap: true,
    tabSize: 4,
    theme: 'qbasic',
    autoSave: true,
    retroMode: false,
};

const STORAGE_KEY = 'jbasic-settings';

export default class Settings {
    private values: SettingsDef;
    private listeners: SettingsChangeCallback[] = [];

    constructor() {
        this.values = { ...DEFAULTS };
        this.load();
    }

    get<K extends keyof SettingsDef>(key: K): SettingsDef[K] {
        return this.values[key];
    }

    set<K extends keyof SettingsDef>(key: K, value: SettingsDef[K]): void {
        if (this.values[key] === value) return;
        (this.values as any)[key] = value;
        this.save();
        for (const cb of this.listeners) {
            cb(key, value);
        }
    }

    onChange(cb: SettingsChangeCallback): void {
        this.listeners.push(cb);
    }

    getAll(): SettingsDef {
        return { ...this.values };
    }

    getDefaults(): SettingsDef {
        return { ...DEFAULTS };
    }

    private load(): void {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
                const parsed = JSON.parse(saved);
                for (const key of Object.keys(DEFAULTS) as (keyof SettingsDef)[]) {
                    if (key in parsed && typeof parsed[key] === typeof DEFAULTS[key]) {
                        (this.values as any)[key] = parsed[key];
                    }
                }
            }
        } catch (_) {}
    }

    private save(): void {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(this.values));
        } catch (_) {}
    }
}
