// CodeMirror 6 linter for QBasic
// Runs the parser with error recovery and reports all syntax errors as diagnostics.

import { linter, Diagnostic } from '@codemirror/lint';
import Parser, { ParseError } from '../../src/language/Parser';

export const qbasicLinter = linter((view) => {
    const diagnostics: Diagnostic[] = [];
    const source = view.state.doc.toString();
    if (!source.trim()) return diagnostics;

    try {
        const parser = new Parser(source);
        const { errors } = parser.parseWithRecovery();

        for (const err of errors) {
            const lineNum = Math.max(1, Math.min(err.line, view.state.doc.lines));
            const line = view.state.doc.line(lineNum);
            diagnostics.push({
                from: line.from,
                to: line.to,
                severity: 'error',
                message: err.message || 'Syntax error',
            });
        }
    } catch (e: unknown) {
        // Fallback for unexpected errors
        if (e instanceof Error) {
            const line = view.state.doc.line(1);
            diagnostics.push({
                from: line.from,
                to: line.to,
                severity: 'error',
                message: e.message,
            });
        }
    }

    return diagnostics;
}, { delay: 300 });
