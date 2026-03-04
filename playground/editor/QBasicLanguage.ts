// CodeMirror 6 language mode for QBasic
// Uses StreamLanguage with a stream parser that tokenizes QBasic code.

import { StreamLanguage, StringStream } from '@codemirror/language';

const KEYWORDS = new Set([
    'AND', 'APPEND', 'AS', 'BASE', 'BEEP', 'CALL', 'CALLS', 'CASE',
    'CIRCLE', 'CLOSE', 'CLS', 'COLOR', 'COMMON', 'CONST', 'DATA',
    'DECLARE', 'DEF', 'DEFINT', 'DIM', 'DO', 'DOUBLE', 'DRAW', 'ELSE',
    'ELSEIF', 'END', 'ERASE', 'ERROR', 'EXIT', 'FOR', 'FUNCTION', 'GET',
    'GOSUB', 'GOTO', 'IF', 'INPUT', 'INTEGER', 'IS', 'KILL', 'LET',
    'LINE', 'LOCATE', 'LONG', 'LOOP', 'LPRINT', 'MOD', 'NAME', 'NEXT',
    'NOT', 'ON', 'OPEN', 'OPTION', 'OR', 'OUTPUT', 'PAINT', 'PALETTE',
    'PLAY', 'PRESET', 'PRINT', 'PSET', 'PUT', 'RANDOMIZE', 'READ',
    'REDIM', 'REM', 'RESTORE', 'RESUME', 'RETURN', 'SCREEN', 'SELECT',
    'SHARED', 'SINGLE', 'SLEEP', 'SOUND', 'STATIC', 'STEP', 'STRING',
    'SUB', 'SWAP', 'THEN', 'TO', 'TYPE', 'UNTIL', 'USING', 'VIEW',
    'WEND', 'WHILE', 'WIDTH', 'WINDOW', 'WRITE', 'XOR', 'EQV', 'IMP',
    'FIELD', 'LSET', 'RSET', 'CLEAR', 'RUN', 'SYSTEM', 'RANDOM',
    'BINARY', 'ACCESS', 'LOCK', 'LEN',
]);

const BUILTINS = new Set([
    'ABS', 'ASC', 'ATN', 'CDBL', 'CHR$', 'CINT', 'CLNG', 'COMMAND$',
    'COS', 'CSNG', 'CSRLIN', 'CVD', 'CVI', 'CVL', 'CVS', 'DATE$',
    'ENVIRON$', 'EOF', 'ERL', 'ERR', 'EXP', 'FIX', 'FRE', 'FREEFILE',
    'HEX$', 'INKEY$', 'INSTR', 'INT', 'LBOUND', 'LCASE$', 'LEFT$',
    'LEN', 'LOC', 'LOF', 'LOG', 'LPOS', 'LTRIM$', 'MID$', 'MKD$',
    'MKI$', 'MKL$', 'MKS$', 'OCT$', 'PEEK', 'POINT', 'POS', 'RIGHT$',
    'RND', 'RTRIM$', 'SEEK', 'SGN', 'SIN', 'SPACE$', 'SPC', 'SQR',
    'STR$', 'STRING$', 'TAB', 'TAN', 'TIME$', 'TIMER', 'UBOUND',
    'UCASE$', 'VAL', 'INPUT$',
]);

interface QBasicState {
    inComment: boolean;
}

const qbasicStreamParser = {
    name: 'qbasic',

    startState(): QBasicState {
        return { inComment: false };
    },

    token(stream: StringStream, state: QBasicState): string | null {
        // Start of line resets comment state
        if (stream.sol()) {
            state.inComment = false;
        }

        // If we're in a comment (after REM or '), consume to end
        if (state.inComment) {
            stream.skipToEnd();
            return 'comment';
        }

        // Skip whitespace
        if (stream.eatSpace()) return null;

        // Single-quote comment
        if (stream.peek() === "'") {
            stream.skipToEnd();
            return 'comment';
        }

        // String literal
        if (stream.peek() === '"') {
            stream.next();
            while (!stream.eol()) {
                if (stream.next() === '"') break;
            }
            return 'string';
        }

        // Hex/octal literal: &H or &O
        if (stream.peek() === '&') {
            const next = stream.string.charAt(stream.pos + 1).toUpperCase();
            if (next === 'H' || next === 'O') {
                stream.next(); // &
                stream.next(); // H or O
                if (next === 'H') {
                    stream.eatWhile(/[0-9a-fA-F]/);
                } else {
                    stream.eatWhile(/[0-7]/);
                }
                return 'number';
            }
        }

        // Number
        if (stream.match(/^[0-9]+\.?[0-9]*([eE][+-]?[0-9]+)?[#!%&]?/) ||
            stream.match(/^\.[0-9]+([eE][+-]?[0-9]+)?[#!%&]?/)) {
            return 'number';
        }

        // Word (keyword, builtin, or identifier)
        if (stream.match(/^[a-zA-Z_][a-zA-Z0-9_]*\$?/)) {
            const word = stream.current().toUpperCase();
            if (word === 'REM') {
                state.inComment = true;
                stream.skipToEnd();
                return 'comment';
            }
            if (KEYWORDS.has(word)) return 'keyword';
            if (BUILTINS.has(word)) return 'variableName.special';
            return 'variableName';
        }

        // Operators and punctuation
        stream.next();
        return null;
    },
};

export const qbasicLanguage = StreamLanguage.define(qbasicStreamParser);
