// Theme manager — applies CSS variable themes and syncs CodeMirror editor theme.

export interface Theme {
    id: string;
    name: string;
    vars: Record<string, string>;
    editorColors: {
        background: string;
        foreground: string;
        caret: string;
        selection: string;
        gutterBg: string;
        gutterText: string;
        gutterBorder: string;
        activeLine: string;
        activeGutter: string;
        activeGutterText: string;
        matchBracketBg: string;
        matchBracketBorder: string;
        tooltip: string;
        tooltipBorder: string;
        searchMatch: string;
        searchMatchBorder: string;
        panelBg: string;
        panelBorder: string;
        breakpointColor: string;
    };
    syntaxColors: {
        keyword: string;
        keywordBold: boolean;
        string: string;
        comment: string;
        number: string;
        builtin: string;
        variable: string;
        operator: string;
    };
    isDark: boolean;
}

import { qbasicTheme } from './qbasic';
import { darkTheme } from './dark';
import { lightTheme } from './light';
import { amberTheme } from './amber';

export const THEMES: Theme[] = [qbasicTheme, darkTheme, lightTheme, amberTheme];

export type ThemeChangeCallback = (theme: Theme) => void;

export default class ThemeManager {
    private current: Theme;
    private listeners: ThemeChangeCallback[] = [];

    constructor() {
        // Load saved theme or default to qbasic
        const savedId = this.loadSavedTheme();
        this.current = THEMES.find(t => t.id === savedId) || THEMES[0];
        this.apply(this.current);
    }

    get currentTheme(): Theme {
        return this.current;
    }

    setTheme(id: string): void {
        const theme = THEMES.find(t => t.id === id);
        if (!theme) return;
        this.current = theme;
        this.apply(theme);
        this.saveTheme(id);
        for (const cb of this.listeners) cb(theme);
    }

    onChange(cb: ThemeChangeCallback): void {
        this.listeners.push(cb);
    }

    private apply(theme: Theme): void {
        const root = document.documentElement;
        for (const [key, value] of Object.entries(theme.vars)) {
            root.style.setProperty(key, value);
        }
    }

    private saveTheme(id: string): void {
        try { localStorage.setItem('jbasic-theme', id); } catch (_) {}
    }

    private loadSavedTheme(): string {
        try { return localStorage.getItem('jbasic-theme') || 'qbasic'; } catch (_) { return 'qbasic'; }
    }
}
