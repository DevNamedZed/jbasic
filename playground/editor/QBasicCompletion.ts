// CodeMirror 6 autocomplete for QBasic
// Provides keyword, builtin function, and user-defined SUB/FUNCTION completions.

import { CompletionContext, CompletionResult, Completion } from '@codemirror/autocomplete';

const KEYWORD_COMPLETIONS: Completion[] = [
    'AND', 'APPEND', 'AS', 'BASE', 'BEEP', 'CALL', 'CASE', 'CIRCLE',
    'CLOSE', 'CLS', 'COLOR', 'COMMON', 'CONST', 'DATA', 'DECLARE',
    'DEF', 'DIM', 'DO', 'DOUBLE', 'DRAW', 'ELSE', 'ELSEIF', 'END',
    'ERASE', 'ERROR', 'EXIT', 'FOR', 'FUNCTION', 'GET', 'GOSUB',
    'GOTO', 'IF', 'INPUT', 'INTEGER', 'IS', 'KILL', 'LET', 'LINE',
    'LOCATE', 'LONG', 'LOOP', 'MOD', 'NAME', 'NEXT', 'NOT', 'ON',
    'OPEN', 'OPTION', 'OR', 'OUTPUT', 'PAINT', 'PALETTE', 'PLAY',
    'PRESET', 'PRINT', 'PSET', 'PUT', 'RANDOMIZE', 'READ', 'REDIM',
    'REM', 'RESTORE', 'RESUME', 'RETURN', 'SCREEN', 'SELECT', 'SHARED',
    'SINGLE', 'SLEEP', 'SOUND', 'STATIC', 'STEP', 'STRING', 'SUB',
    'SWAP', 'THEN', 'TO', 'TYPE', 'UNTIL', 'USING', 'VIEW', 'WEND',
    'WHILE', 'WIDTH', 'WINDOW', 'WRITE', 'XOR',
].map(kw => ({ label: kw, type: 'keyword' }));

const BUILTIN_COMPLETIONS: Completion[] = [
    { label: 'ABS', detail: '(n)', info: 'Absolute value' },
    { label: 'ASC', detail: '(string$)', info: 'ASCII code of first character' },
    { label: 'ATN', detail: '(n)', info: 'Arctangent in radians' },
    { label: 'CDBL', detail: '(n)', info: 'Convert to double precision' },
    { label: 'CHR$', detail: '(code)', info: 'Character from ASCII code' },
    { label: 'CINT', detail: '(n)', info: 'Convert to integer (round)' },
    { label: 'CLNG', detail: '(n)', info: 'Convert to long integer' },
    { label: 'COMMAND$', detail: '', info: 'Command line arguments' },
    { label: 'COS', detail: '(angle)', info: 'Cosine of angle in radians' },
    { label: 'CSNG', detail: '(n)', info: 'Convert to single precision' },
    { label: 'CSRLIN', detail: '', info: 'Current cursor row' },
    { label: 'CVI', detail: '(string$)', info: 'Convert 2-byte string to integer' },
    { label: 'CVL', detail: '(string$)', info: 'Convert 4-byte string to long' },
    { label: 'CVS', detail: '(string$)', info: 'Convert 4-byte string to single' },
    { label: 'CVD', detail: '(string$)', info: 'Convert 8-byte string to double' },
    { label: 'DATE$', detail: '', info: 'Current date as string' },
    { label: 'ENVIRON$', detail: '(var$)', info: 'Environment variable value' },
    { label: 'EOF', detail: '(filenum)', info: 'End of file test' },
    { label: 'ERL', detail: '', info: 'Line number of last error' },
    { label: 'ERR', detail: '', info: 'Error code of last error' },
    { label: 'EXP', detail: '(n)', info: 'e raised to power n' },
    { label: 'FIX', detail: '(n)', info: 'Truncate to integer (toward zero)' },
    { label: 'FREEFILE', detail: '', info: 'Next available file number' },
    { label: 'HEX$', detail: '(n)', info: 'Hexadecimal string representation' },
    { label: 'INKEY$', detail: '', info: 'Read key from keyboard buffer' },
    { label: 'INPUT$', detail: '(n)', info: 'Read n characters from keyboard' },
    { label: 'INSTR', detail: '([start,] string$, search$)', info: 'Find position of substring' },
    { label: 'INT', detail: '(n)', info: 'Largest integer <= n' },
    { label: 'LBOUND', detail: '(array [, dim])', info: 'Lower bound of array dimension' },
    { label: 'LCASE$', detail: '(string$)', info: 'Convert to lowercase' },
    { label: 'LEFT$', detail: '(string$, n)', info: 'Leftmost n characters' },
    { label: 'LEN', detail: '(string$)', info: 'Length of string' },
    { label: 'LOC', detail: '(filenum)', info: 'Current position in file' },
    { label: 'LOF', detail: '(filenum)', info: 'Length of file in bytes' },
    { label: 'LOG', detail: '(n)', info: 'Natural logarithm' },
    { label: 'LTRIM$', detail: '(string$)', info: 'Remove leading spaces' },
    { label: 'MID$', detail: '(string$, start [, length])', info: 'Substring extraction' },
    { label: 'MKI$', detail: '(n)', info: 'Convert integer to 2-byte string' },
    { label: 'MKL$', detail: '(n)', info: 'Convert long to 4-byte string' },
    { label: 'MKS$', detail: '(n)', info: 'Convert single to 4-byte string' },
    { label: 'MKD$', detail: '(n)', info: 'Convert double to 8-byte string' },
    { label: 'OCT$', detail: '(n)', info: 'Octal string representation' },
    { label: 'POINT', detail: '(x, y)', info: 'Color of pixel at (x,y)' },
    { label: 'POS', detail: '(0)', info: 'Current cursor column' },
    { label: 'RIGHT$', detail: '(string$, n)', info: 'Rightmost n characters' },
    { label: 'RND', detail: '[(n)]', info: 'Random number between 0 and 1' },
    { label: 'RTRIM$', detail: '(string$)', info: 'Remove trailing spaces' },
    { label: 'SGN', detail: '(n)', info: 'Sign of number (-1, 0, or 1)' },
    { label: 'SIN', detail: '(angle)', info: 'Sine of angle in radians' },
    { label: 'SPACE$', detail: '(n)', info: 'String of n spaces' },
    { label: 'SQR', detail: '(n)', info: 'Square root' },
    { label: 'STR$', detail: '(n)', info: 'Convert number to string' },
    { label: 'STRING$', detail: '(n, char)', info: 'String of n copies of character' },
    { label: 'TAN', detail: '(angle)', info: 'Tangent of angle in radians' },
    { label: 'TIME$', detail: '', info: 'Current time as string' },
    { label: 'TIMER', detail: '', info: 'Seconds since midnight' },
    { label: 'UBOUND', detail: '(array [, dim])', info: 'Upper bound of array dimension' },
    { label: 'UCASE$', detail: '(string$)', info: 'Convert to uppercase' },
    { label: 'VAL', detail: '(string$)', info: 'Convert string to number' },
].map(b => ({ ...b, type: 'function' }));

function extractUserDefinitions(source: string): Completion[] {
    const completions: Completion[] = [];
    const seen = new Set<string>();
    // Match SUB and FUNCTION declarations
    const pattern = /^\s*(SUB|FUNCTION)\s+([a-zA-Z_][a-zA-Z0-9_]*\$?)\s*(\(.*?\))?/gim;
    let match;
    while ((match = pattern.exec(source)) !== null) {
        const kind = match[1].toUpperCase();
        const name = match[2];
        const params = match[3] || '';
        const key = name.toUpperCase();
        if (!seen.has(key)) {
            seen.add(key);
            completions.push({
                label: name,
                type: kind === 'SUB' ? 'class' : 'function',
                detail: params,
            });
        }
    }
    return completions;
}

export function qbasicCompletion(context: CompletionContext): CompletionResult | null {
    // Match word characters (plus $ for string functions)
    const word = context.matchBefore(/[a-zA-Z_][a-zA-Z0-9_]*\$?/);
    if (!word) return null;
    // Don't trigger on single character unless explicitly requested
    if (word.from === word.to && !context.explicit) return null;

    const source = context.state.doc.toString();
    const userDefs = extractUserDefinitions(source);

    return {
        from: word.from,
        options: [...KEYWORD_COMPLETIONS, ...BUILTIN_COMPLETIONS, ...userDefs],
        validFor: /^[a-zA-Z_][a-zA-Z0-9_]*\$?$/,
    };
}
