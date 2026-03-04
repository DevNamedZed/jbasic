// Go to Definition for QBasic: F12 or Ctrl+Click jumps to SUB/FUNCTION/label declarations.

import { EditorView } from '@codemirror/view';
import { keymap } from '@codemirror/view';

function getWordAt(state: { doc: { lineAt(pos: number): { text: string; from: number } } }, pos: number): string | null {
    const line = state.doc.lineAt(pos);
    const offset = pos - line.from;
    const text = line.text;
    // Find word boundaries around offset
    let start = offset;
    let end = offset;
    while (start > 0 && /[\w$%!#&]/.test(text[start - 1])) start--;
    while (end < text.length && /[\w$%!#&]/.test(text[end])) end++;
    if (start === end) return null;
    return text.slice(start, end);
}

function findDefinition(doc: string, name: string): number | null {
    const upper = name.toUpperCase();
    const lines = doc.split('\n');
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trimStart().toUpperCase();
        // SUB name or FUNCTION name (with optional params)
        if (line.match(new RegExp(`^SUB\\s+${escapeRegExp(upper)}\\b`)) ||
            line.match(new RegExp(`^FUNCTION\\s+${escapeRegExp(upper)}\\b`))) {
            return i + 1; // 1-based line number
        }
        // Label: name followed by colon
        if (line.match(new RegExp(`^${escapeRegExp(upper)}\\s*:`))) {
            return i + 1;
        }
    }
    return null;
}

function escapeRegExp(s: string): string {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function goToDefinition(view: EditorView): boolean {
    const pos = view.state.selection.main.head;
    const word = getWordAt(view.state, pos);
    if (!word) return false;
    const doc = view.state.doc.toString();
    const line = findDefinition(doc, word);
    if (!line) return false;
    const lineObj = view.state.doc.line(line);
    view.dispatch({
        selection: { anchor: lineObj.from },
        scrollIntoView: true,
    });
    view.focus();
    return true;
}

export const qbasicDefinitionKeymap = keymap.of([
    { key: 'F12', run: goToDefinition },
]);

// Ctrl+Click handler
export const qbasicCtrlClickHandler = EditorView.domEventHandlers({
    mousedown(event, view) {
        if (!event.ctrlKey && !event.metaKey) return false;
        const pos = view.posAtCoords({ x: event.clientX, y: event.clientY });
        if (pos === null) return false;
        const word = getWordAt(view.state, pos);
        if (!word) return false;
        const doc = view.state.doc.toString();
        const line = findDefinition(doc, word);
        if (!line) return false;
        event.preventDefault();
        const lineObj = view.state.doc.line(line);
        view.dispatch({
            selection: { anchor: lineObj.from },
            scrollIntoView: true,
        });
        view.focus();
        return true;
    },
});
