// EditorPanel — wraps CodeMirror 6 with QBasic language support.
// Provides the same public API as the original textarea-based editor.
// Supports dynamic theme switching via compartments.

import { EditorView, keymap, lineNumbers, highlightActiveLine, highlightActiveLineGutter, drawSelection } from '@codemirror/view';
import { EditorState, Compartment, StateEffect, StateField, Extension } from '@codemirror/state';
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands';
import { searchKeymap, highlightSelectionMatches, openSearchPanel as openSearchPanelCM, findNext as findNextCM } from '@codemirror/search';
import { closeBrackets, closeBracketsKeymap, autocompletion } from '@codemirror/autocomplete';
import { bracketMatching, indentOnInput, foldGutter, foldKeymap } from '@codemirror/language';
import { lintGutter } from '@codemirror/lint';
import { qbasicLanguage } from './editor/QBasicLanguage';
import { qbasicLinter } from './editor/QBasicLinter';
import { qbasicCompletion } from './editor/QBasicCompletion';
import { breakpointGutter, breakpointState, toggleBreakpoint, clearBreakpoints, getBreakpointLines, setBreakpointCallback } from './editor/BreakpointGutter';
import { qbasicHover, qbasicHoverTheme } from './editor/QBasicHover';
import { qbasicFoldService } from './editor/QBasicFolding';
import { qbasicDefinitionKeymap, qbasicCtrlClickHandler } from './editor/QBasicDefinition';
import { toggleLineComment } from './editor/QBasicCommenting';
import { paramHintState, paramHintTheme } from './editor/QBasicParameterHints';
import Minimap, { minimapPlugin } from './editor/Minimap';
import { HighlightStyle, syntaxHighlighting } from '@codemirror/language';
import { tags } from '@lezer/highlight';
import type { Theme } from './themes/ThemeManager';

export type CursorChangeCallback = (line: number, col: number) => void;
export type BreakpointToggleCallback = (line: number, active: boolean) => void;

// --- Error / current line highlight decorations ---

const errorLineEffect = StateEffect.define<number>(); // 0 = clear, else 1-based line
const currentLineEffect = StateEffect.define<number>();

const errorLineField = StateField.define<number>({
    create() { return 0; },
    update(val, tr) {
        for (const e of tr.effects) {
            if (e.is(errorLineEffect)) return e.value;
        }
        return val;
    },
});

const currentLineField = StateField.define<number>({
    create() { return 0; },
    update(val, tr) {
        for (const e of tr.effects) {
            if (e.is(currentLineEffect)) return e.value;
        }
        return val;
    },
});

// Theme for error/current line highlighting in the gutter
const lineHighlightTheme = EditorView.baseTheme({
    '.cm-errorLine': {
        backgroundColor: 'rgba(255, 0, 0, 0.15)',
    },
    '.cm-currentLine-debug': {
        backgroundColor: 'rgba(255, 255, 0, 0.15)',
    },
});

function buildEditorTheme(t: Theme): Extension {
    const c = t.editorColors;
    return EditorView.theme({
        '&': {
            backgroundColor: c.background,
            color: t.syntaxColors.variable,
            height: '100%',
            fontSize: '15px',
            fontFamily: '"Cascadia Mono", "Consolas", "Courier New", monospace',
        },
        '.cm-content': {
            caretColor: c.caret,
            lineHeight: '1.45',
            padding: '0',
        },
        '.cm-cursor, .cm-dropCursor': {
            borderLeftColor: c.caret,
            borderLeftWidth: '2px',
        },
        '&.cm-focused .cm-selectionBackground, .cm-selectionBackground': {
            backgroundColor: c.selection + ' !important',
        },
        '.cm-selectionMatch': {
            backgroundColor: c.searchMatch,
        },
        '.cm-gutters': {
            backgroundColor: c.gutterBg,
            color: c.gutterText,
            border: 'none',
            borderRight: '1px solid ' + c.gutterBorder,
        },
        '.cm-lineNumbers .cm-gutterElement': {
            padding: '0 8px 0 4px',
            minWidth: '40px',
        },
        '.cm-activeLineGutter': {
            backgroundColor: c.activeGutter,
            color: c.activeGutterText,
        },
        '.cm-activeLine': {
            backgroundColor: c.activeLine,
        },
        '.cm-breakpoint-gutter .cm-gutterElement': {
            color: c.breakpointColor,
            fontSize: '14px',
            padding: '0 2px',
            cursor: 'pointer',
            width: '16px',
            textAlign: 'center',
        },
        '.cm-matchingBracket': {
            backgroundColor: c.matchBracketBg,
            outline: '1px solid ' + c.matchBracketBorder,
        },
        '.cm-tooltip': {
            backgroundColor: c.tooltip,
            color: t.syntaxColors.variable,
            border: '1px solid ' + c.tooltipBorder,
        },
        '.cm-tooltip-autocomplete': {
            '& > ul > li': { padding: '2px 8px' },
            '& > ul > li[aria-selected]': {
                backgroundColor: c.selection,
                color: t.syntaxColors.keyword,
            },
        },
        '.cm-panels': {
            backgroundColor: c.panelBg,
            color: t.syntaxColors.variable,
        },
        '.cm-panels.cm-panels-top': {
            borderBottom: '1px solid ' + c.panelBorder,
        },
        '.cm-searchMatch': {
            backgroundColor: c.searchMatch,
            outline: '1px solid ' + c.searchMatchBorder,
        },
        '.cm-panel.cm-search': {
            backgroundColor: c.panelBg,
            color: t.syntaxColors.variable,
            '& input, & button, & label': { color: t.syntaxColors.variable },
            '& input': { backgroundColor: c.background, border: '1px solid ' + c.panelBorder },
            '& button': { backgroundColor: c.selection, border: '1px solid ' + c.panelBorder, cursor: 'pointer' },
        },
        '.cm-diagnostic-error': {
            borderLeft: '3px solid ' + c.breakpointColor,
        },
        '.cm-lintRange-error': {
            backgroundImage: 'none',
            textDecoration: 'wavy underline ' + c.breakpointColor,
            textDecorationSkipInk: 'none',
        },
    }, { dark: t.isDark });
}

function buildSyntaxHighlight(t: Theme): Extension {
    const s = t.syntaxColors;
    return syntaxHighlighting(HighlightStyle.define([
        { tag: tags.keyword, color: s.keyword, fontWeight: s.keywordBold ? 'bold' : undefined },
        { tag: tags.string, color: s.string },
        { tag: tags.comment, color: s.comment },
        { tag: tags.number, color: s.number },
        { tag: tags.variableName, color: s.variable },
        { tag: [tags.special(tags.variableName)], color: s.builtin },
        { tag: tags.operator, color: s.operator },
        { tag: tags.punctuation, color: s.operator },
    ]));
}

export default class EditorPanel {
    private view: EditorView;
    private container: HTMLElement;
    private readOnlyCompartment: Compartment;
    private themeCompartment: Compartment;
    private highlightCompartment: Compartment;
    private wrapCompartment: Compartment;
    private fontSizeCompartment: Compartment;
    private wrapped = false;
    private fontSize = 15;
    private onCursorChange: CursorChangeCallback;
    private onContentChange: (() => void) | null = null;
    private saveTimer: ReturnType<typeof setTimeout> | null = null;
    private minimap: Minimap;

    constructor(container: HTMLElement, onCursorChange: CursorChangeCallback, theme?: Theme) {
        this.container = container;
        this.onCursorChange = onCursorChange;
        this.readOnlyCompartment = new Compartment();
        this.themeCompartment = new Compartment();
        this.highlightCompartment = new Compartment();
        this.wrapCompartment = new Compartment();
        this.fontSizeCompartment = new Compartment();

        // Restore font size from localStorage
        try {
            const saved = localStorage.getItem('jbasic-font-size');
            if (saved) this.fontSize = Math.max(10, Math.min(30, parseInt(saved)));
        } catch (_) {}

        // Minimap
        this.minimap = new Minimap(container);

        // Import default theme
        const defaultTheme = theme || require('./themes/qbasic').qbasicTheme;

        const extensions = [
            lineNumbers(),
            breakpointGutter,
            breakpointState,
            lintGutter(),
            foldGutter(),
            qbasicFoldService,
            highlightActiveLine(),
            highlightActiveLineGutter(),
            drawSelection(),
            errorLineField,
            currentLineField,
            lineHighlightTheme,
            history(),
            bracketMatching(),
            closeBrackets(),
            indentOnInput(),
            highlightSelectionMatches(),
            qbasicLanguage,
            this.highlightCompartment.of(buildSyntaxHighlight(defaultTheme)),
            qbasicLinter,
            autocompletion({
                override: [qbasicCompletion],
                activateOnTyping: true,
            }),
            qbasicHover,
            qbasicHoverTheme,
            paramHintState,
            paramHintTheme,
            qbasicDefinitionKeymap,
            qbasicCtrlClickHandler,
            minimapPlugin(this.minimap),
            keymap.of([
                { key: 'Ctrl-/', run: toggleLineComment },
                ...closeBracketsKeymap,
                ...defaultKeymap,
                ...searchKeymap,
                ...historyKeymap,
                ...foldKeymap,
                indentWithTab,
            ]),
            this.themeCompartment.of(buildEditorTheme(defaultTheme)),
            this.readOnlyCompartment.of(EditorState.readOnly.of(false)),
            this.wrapCompartment.of([]),
            this.fontSizeCompartment.of(EditorView.theme({ '&': { fontSize: this.fontSize + 'px' } })),
            EditorView.updateListener.of((update) => {
                if (update.selectionSet || update.docChanged) {
                    this.reportCursor();
                }
                if (update.docChanged) {
                    this.scheduleSave();
                    if (this.onContentChange) this.onContentChange();
                }
            }),
            EditorState.tabSize.of(4),
        ];

        this.view = new EditorView({
            state: EditorState.create({ doc: '', extensions }),
            parent: container,
        });
    }

    setTheme(theme: Theme): void {
        this.view.dispatch({
            effects: [
                this.themeCompartment.reconfigure(buildEditorTheme(theme)),
                this.highlightCompartment.reconfigure(buildSyntaxHighlight(theme)),
            ],
        });
    }

    getValue(): string {
        return this.view.state.doc.toString();
    }

    setValue(value: string): void {
        this.view.dispatch({
            changes: { from: 0, to: this.view.state.doc.length, insert: value },
            effects: [
                errorLineEffect.of(0),
                currentLineEffect.of(0),
                clearBreakpoints.of(undefined),
            ],
        });
        this.saveToStorage();
    }

    focus(): void {
        this.view.focus();
    }

    highlightErrorLine(lineNumber: number): void {
        if (lineNumber < 1 || lineNumber > this.view.state.doc.lines) return;
        const line = this.view.state.doc.line(lineNumber);
        this.view.dispatch({
            effects: errorLineEffect.of(lineNumber),
            selection: { anchor: line.from, head: line.to },
            scrollIntoView: true,
        });
        this.view.focus();
    }

    clearErrorLine(): void {
        if (this.view.state.field(errorLineField) !== 0) {
            this.view.dispatch({ effects: errorLineEffect.of(0) });
        }
    }

    highlightCurrentLine(lineNumber: number): void {
        if (lineNumber < 1 || lineNumber > this.view.state.doc.lines) return;
        const line = this.view.state.doc.line(lineNumber);
        this.view.dispatch({
            effects: currentLineEffect.of(lineNumber),
            selection: { anchor: line.from },
            scrollIntoView: true,
        });
    }

    clearCurrentLine(): void {
        if (this.view.state.field(currentLineField) !== 0) {
            this.view.dispatch({ effects: currentLineEffect.of(0) });
        }
    }

    setReadOnly(readOnly: boolean): void {
        this.view.dispatch({
            effects: this.readOnlyCompartment.reconfigure(EditorState.readOnly.of(readOnly)),
        });
    }

    getBreakpoints(): number[] {
        return getBreakpointLines(this.view.state);
    }

    setBreakpointToggleCallback(cb: BreakpointToggleCallback): void {
        setBreakpointCallback(cb);
    }

    setContentChangeCallback(cb: () => void): void {
        this.onContentChange = cb;
    }

    goToLine(lineNumber: number): void {
        if (lineNumber < 1 || lineNumber > this.view.state.doc.lines) return;
        const line = this.view.state.doc.line(lineNumber);
        this.view.dispatch({
            selection: { anchor: line.from },
            scrollIntoView: true,
        });
        this.view.focus();
    }

    getLineCount(): number {
        return this.view.state.doc.lines;
    }

    toggleWrap(): boolean {
        this.wrapped = !this.wrapped;
        this.view.dispatch({
            effects: this.wrapCompartment.reconfigure(
                this.wrapped ? EditorView.lineWrapping : []
            ),
        });
        return this.wrapped;
    }

    setFontSize(size: number): void {
        this.fontSize = Math.max(10, Math.min(30, size));
        this.view.dispatch({
            effects: this.fontSizeCompartment.reconfigure(
                EditorView.theme({ '&': { fontSize: this.fontSize + 'px' } })
            ),
        });
        try { localStorage.setItem('jbasic-font-size', String(this.fontSize)); } catch (_) {}
    }

    getFontSize(): number {
        return this.fontSize;
    }

    toggleComment(): void {
        toggleLineComment(this.view);
    }

    toggleMinimap(): boolean {
        return this.minimap.toggle();
    }

    getView(): EditorView {
        return this.view;
    }

    toggleBreakpointAtCursor(): void {
        const pos = this.view.state.selection.main.head;
        const line = this.view.state.doc.lineAt(pos);
        const existing = getBreakpointLines(this.view.state);
        const on = !existing.includes(line.number);
        this.view.dispatch({ effects: toggleBreakpoint.of({ pos: line.from, on }) });
    }

    clearAllBreakpoints(): void {
        this.view.dispatch({ effects: clearBreakpoints.of(undefined) });
    }

    insertAtCursor(text: string): void {
        const pos = this.view.state.selection.main.head;
        this.view.dispatch({ changes: { from: pos, insert: text } });
        this.view.focus();
    }

    openSearch(): void {
        openSearchPanelCM(this.view);
    }

    findNext(): void {
        findNextCM(this.view);
    }

    openReplace(): void {
        // openSearchPanel opens with replace when Ctrl+H is used;
        // we just open the search panel and user can toggle replace
        openSearchPanelCM(this.view);
    }

    loadFromStorage(): boolean {
        try {
            const saved = localStorage.getItem('jbasic-source');
            if (saved) {
                this.view.dispatch({
                    changes: { from: 0, to: this.view.state.doc.length, insert: saved },
                });
                return true;
            }
        } catch (_) {}
        return false;
    }

    private saveToStorage(): void {
        try {
            localStorage.setItem('jbasic-source', this.view.state.doc.toString());
        } catch (_) {}
    }

    private scheduleSave(): void {
        if (this.saveTimer !== null) clearTimeout(this.saveTimer);
        this.saveTimer = setTimeout(() => {
            this.saveToStorage();
            this.saveTimer = null;
        }, 500);
    }

    private reportCursor(): void {
        const pos = this.view.state.selection.main.head;
        const line = this.view.state.doc.lineAt(pos);
        this.onCursorChange(line.number, pos - line.from + 1);
    }
}
