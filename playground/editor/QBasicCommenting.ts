// QBasicCommenting — Ctrl+/ toggles line comments with ' prefix.

import { StateCommand } from '@codemirror/state';

export const toggleLineComment: StateCommand = ({ state, dispatch }) => {
    const changes: { from: number; to: number; insert: string }[] = [];
    const { from, to } = state.selection.main;
    const startLine = state.doc.lineAt(from).number;
    const endLine = state.doc.lineAt(to).number;

    // Check if all selected lines are commented
    let allCommented = true;
    for (let i = startLine; i <= endLine; i++) {
        const line = state.doc.line(i);
        const trimmed = line.text.trimStart();
        if (trimmed.length > 0 && !trimmed.startsWith("'")) {
            allCommented = false;
            break;
        }
    }

    if (allCommented) {
        // Remove comments
        for (let i = startLine; i <= endLine; i++) {
            const line = state.doc.line(i);
            const idx = line.text.indexOf("'");
            if (idx === -1) continue;
            // Remove ' and optional trailing space
            const removeLen = (line.text[idx + 1] === ' ') ? 2 : 1;
            changes.push({ from: line.from + idx, to: line.from + idx + removeLen, insert: '' });
        }
    } else {
        // Add comments
        for (let i = startLine; i <= endLine; i++) {
            const line = state.doc.line(i);
            changes.push({ from: line.from, to: line.from, insert: "' " });
        }
    }

    if (changes.length > 0) {
        dispatch(state.update({ changes }));
    }
    return true;
};
