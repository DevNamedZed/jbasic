// Code folding for QBasic: SUB/FUNCTION/IF/FOR/DO/WHILE/SELECT/TYPE blocks

import { foldService } from '@codemirror/language';

// Matches start keywords and their expected end patterns
const FOLD_PAIRS: [RegExp, RegExp][] = [
    [/^\s*SUB\s+/i, /^\s*END\s+SUB\b/i],
    [/^\s*FUNCTION\s+/i, /^\s*END\s+FUNCTION\b/i],
    [/^\s*TYPE\s+/i, /^\s*END\s+TYPE\b/i],
    [/^\s*SELECT\s+CASE\b/i, /^\s*END\s+SELECT\b/i],
    // Multi-line IF: line ends with THEN and nothing after it
    [/^\s*IF\b.*\bTHEN\s*$/i, /^\s*END\s+IF\b/i],
    [/^\s*FOR\s+/i, /^\s*NEXT\b/i],
    [/^\s*DO\b/i, /^\s*LOOP\b/i],
    [/^\s*WHILE\b/i, /^\s*WEND\b/i],
];

export const qbasicFoldService = foldService.of((state, lineStart) => {
    const line = state.doc.lineAt(lineStart);
    const text = line.text;

    for (const [startRe, endRe] of FOLD_PAIRS) {
        if (!startRe.test(text)) continue;

        // Search forward for matching end, handling nesting
        let depth = 1;
        for (let i = line.number + 1; i <= state.doc.lines; i++) {
            const nextLine = state.doc.line(i);
            const nextText = nextLine.text;
            if (startRe.test(nextText)) depth++;
            if (endRe.test(nextText)) {
                depth--;
                if (depth === 0) {
                    // Fold from end of start line to start of end line
                    return { from: line.to, to: nextLine.from - 1 };
                }
            }
        }
    }

    return null;
});
