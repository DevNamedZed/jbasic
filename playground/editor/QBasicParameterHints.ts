// QBasicParameterHints — signature popup inside parentheses.
// Shows parameter hints for builtin functions and user SUB/FUNCTIONs.

import { StateField, EditorState } from '@codemirror/state';
import { showTooltip, Tooltip, EditorView } from '@codemirror/view';

interface Signature {
    name: string;
    params: string[];
    desc: string;
}

const SIGNATURES: Record<string, Signature> = {
    'ABS': { name: 'ABS', params: ['n'], desc: 'Absolute value' },
    'ASC': { name: 'ASC', params: ['string$'], desc: 'ASCII code of first character' },
    'ATN': { name: 'ATN', params: ['n'], desc: 'Arctangent in radians' },
    'CDBL': { name: 'CDBL', params: ['n'], desc: 'Convert to double' },
    'CHR$': { name: 'CHR$', params: ['code'], desc: 'Character from ASCII' },
    'CINT': { name: 'CINT', params: ['n'], desc: 'Round to integer' },
    'CLNG': { name: 'CLNG', params: ['n'], desc: 'Round to long integer' },
    'COS': { name: 'COS', params: ['angle'], desc: 'Cosine in radians' },
    'CSNG': { name: 'CSNG', params: ['n'], desc: 'Convert to single' },
    'CVI': { name: 'CVI', params: ['string$'], desc: 'Convert 2-byte string to integer' },
    'CVL': { name: 'CVL', params: ['string$'], desc: 'Convert 4-byte string to long' },
    'CVS': { name: 'CVS', params: ['string$'], desc: 'Convert 4-byte string to single' },
    'CVD': { name: 'CVD', params: ['string$'], desc: 'Convert 8-byte string to double' },
    'EOF': { name: 'EOF', params: ['filenum'], desc: 'True if at end of file' },
    'EXP': { name: 'EXP', params: ['n'], desc: 'e raised to power n' },
    'FIX': { name: 'FIX', params: ['n'], desc: 'Truncate toward zero' },
    'HEX$': { name: 'HEX$', params: ['n'], desc: 'Hexadecimal string' },
    'INPUT$': { name: 'INPUT$', params: ['n', '#filenum'], desc: 'Read n characters' },
    'INSTR': { name: 'INSTR', params: ['[start,]', 'string$', 'search$'], desc: 'Find substring position' },
    'INT': { name: 'INT', params: ['n'], desc: 'Largest integer <= n' },
    'LBOUND': { name: 'LBOUND', params: ['array', '[dimension]'], desc: 'Lower bound of array' },
    'LCASE$': { name: 'LCASE$', params: ['string$'], desc: 'Convert to lowercase' },
    'LEFT$': { name: 'LEFT$', params: ['string$', 'n'], desc: 'Leftmost n characters' },
    'LEN': { name: 'LEN', params: ['string$'], desc: 'Length of string' },
    'LOG': { name: 'LOG', params: ['n'], desc: 'Natural logarithm' },
    'LTRIM$': { name: 'LTRIM$', params: ['string$'], desc: 'Remove leading spaces' },
    'MID$': { name: 'MID$', params: ['string$', 'start', '[length]'], desc: 'Substring' },
    'MKI$': { name: 'MKI$', params: ['n'], desc: 'Integer to 2-byte string' },
    'MKL$': { name: 'MKL$', params: ['n'], desc: 'Long to 4-byte string' },
    'MKS$': { name: 'MKS$', params: ['n'], desc: 'Single to 4-byte string' },
    'MKD$': { name: 'MKD$', params: ['n'], desc: 'Double to 8-byte string' },
    'OCT$': { name: 'OCT$', params: ['n'], desc: 'Octal string' },
    'POINT': { name: 'POINT', params: ['x', 'y'], desc: 'Color of pixel' },
    'RIGHT$': { name: 'RIGHT$', params: ['string$', 'n'], desc: 'Rightmost n characters' },
    'RTRIM$': { name: 'RTRIM$', params: ['string$'], desc: 'Remove trailing spaces' },
    'SGN': { name: 'SGN', params: ['n'], desc: 'Sign: -1, 0, or 1' },
    'SIN': { name: 'SIN', params: ['angle'], desc: 'Sine in radians' },
    'SPACE$': { name: 'SPACE$', params: ['n'], desc: 'String of n spaces' },
    'SQR': { name: 'SQR', params: ['n'], desc: 'Square root' },
    'STR$': { name: 'STR$', params: ['n'], desc: 'Number to string' },
    'STRING$': { name: 'STRING$', params: ['n', 'char'], desc: 'Repeat character n times' },
    'TAN': { name: 'TAN', params: ['angle'], desc: 'Tangent in radians' },
    'UBOUND': { name: 'UBOUND', params: ['array', '[dimension]'], desc: 'Upper bound of array' },
    'UCASE$': { name: 'UCASE$', params: ['string$'], desc: 'Convert to uppercase' },
    'VAL': { name: 'VAL', params: ['string$'], desc: 'String to number' },
    'LOF': { name: 'LOF', params: ['filenum'], desc: 'Length of file' },
    'LOC': { name: 'LOC', params: ['filenum'], desc: 'Current file position' },
    'SEEK': { name: 'SEEK', params: ['filenum'], desc: 'File position' },
    'COLOR': { name: 'COLOR', params: ['[foreground]', '[background]'], desc: 'Set colors' },
    'LOCATE': { name: 'LOCATE', params: ['[row]', '[col]'], desc: 'Move cursor' },
    'SOUND': { name: 'SOUND', params: ['frequency', 'duration'], desc: 'Generate tone' },
    'CIRCLE': { name: 'CIRCLE', params: ['(x,y)', 'radius', '[color]', '[start]', '[end]', '[aspect]'], desc: 'Draw circle/arc' },
    'PAINT': { name: 'PAINT', params: ['(x,y)', '[color]', '[border]'], desc: 'Flood fill' },
    'WIDTH': { name: 'WIDTH', params: ['columns', '[rows]'], desc: 'Set text dimensions' },
};

function findCallContext(doc: string, pos: number): { funcName: string; paramIndex: number } | null {
    // Scan backwards from cursor to find opening paren and function name
    let depth = 0;
    let commas = 0;
    let i = pos - 1;

    while (i >= 0) {
        const ch = doc[i];
        if (ch === ')') {
            depth++;
        } else if (ch === '(') {
            if (depth === 0) {
                // Found our opening paren — extract function name
                let nameEnd = i;
                let nameStart = nameEnd - 1;
                while (nameStart >= 0 && /[a-zA-Z0-9_$]/.test(doc[nameStart])) nameStart--;
                nameStart++;
                if (nameStart >= nameEnd) return null;
                const funcName = doc.slice(nameStart, nameEnd).trim();
                if (!funcName) return null;
                return { funcName, paramIndex: commas };
            }
            depth--;
        } else if (ch === ',' && depth === 0) {
            commas++;
        } else if (ch === '\n') {
            // Don't scan past more than current statement context
            // Allow multi-line but stop at blank lines
            if (i > 0 && doc[i - 1] === '\n') return null;
        }
        i--;
    }
    return null;
}

function scanUserSignatures(doc: string): Record<string, Signature> {
    const sigs: Record<string, Signature> = {};
    const re = /^\s*(SUB|FUNCTION)\s+(\w+[$!#%&]?)\s*(?:\(([^)]*)\))?/gim;
    let m: RegExpExecArray | null;
    while ((m = re.exec(doc)) !== null) {
        const kind = m[1].toUpperCase();
        const name = m[2];
        const paramStr = m[3] || '';
        const params = paramStr.split(',').map(p => p.trim()).filter(p => p.length > 0);
        sigs[name.toUpperCase()] = { name, params, desc: kind === 'SUB' ? 'User subroutine' : 'User function' };
    }
    return sigs;
}

function getParamHintTooltip(state: EditorState): Tooltip | null {
    const pos = state.selection.main.head;
    const doc = state.doc.toString();

    const ctx = findCallContext(doc, pos);
    if (!ctx) return null;

    const upper = ctx.funcName.toUpperCase();
    const userSigs = scanUserSignatures(doc);
    const sig = SIGNATURES[upper] || userSigs[upper];
    if (!sig || sig.params.length === 0) return null;

    // Find the opening paren position for tooltip placement
    let parenPos = pos - 1;
    let depth = 0;
    let commas = 0;
    while (parenPos >= 0) {
        const ch = doc[parenPos];
        if (ch === ')') depth++;
        else if (ch === '(') {
            if (depth === 0) break;
            depth--;
        } else if (ch === ',' && depth === 0) commas++;
        parenPos--;
    }

    return {
        pos: parenPos,
        above: true,
        strictSide: true,
        create(): { dom: HTMLElement } {
            const dom = document.createElement('div');
            dom.className = 'cm-param-hint';

            const sigLine = document.createElement('div');
            sigLine.className = 'cm-param-hint-sig';

            const nameSpan = document.createElement('span');
            nameSpan.textContent = sig.name + '(';
            nameSpan.style.color = '#fff';
            sigLine.appendChild(nameSpan);

            sig.params.forEach((p, i) => {
                if (i > 0) {
                    const comma = document.createElement('span');
                    comma.textContent = ', ';
                    comma.style.color = '#888';
                    sigLine.appendChild(comma);
                }
                const paramSpan = document.createElement('span');
                paramSpan.textContent = p;
                if (i === ctx.paramIndex) {
                    paramSpan.style.fontWeight = 'bold';
                    paramSpan.style.color = '#55ffff';
                    paramSpan.style.textDecoration = 'underline';
                } else {
                    paramSpan.style.color = '#aaa';
                }
                sigLine.appendChild(paramSpan);
            });

            const close = document.createElement('span');
            close.textContent = ')';
            close.style.color = '#fff';
            sigLine.appendChild(close);

            dom.appendChild(sigLine);

            if (sig.desc) {
                const descLine = document.createElement('div');
                descLine.className = 'cm-param-hint-desc';
                descLine.textContent = sig.desc;
                dom.appendChild(descLine);
            }

            return { dom };
        },
    };
}

export const paramHintState = StateField.define<Tooltip | null>({
    create(state) {
        return getParamHintTooltip(state);
    },
    update(value, tr) {
        if (tr.docChanged || tr.selection) {
            return getParamHintTooltip(tr.state);
        }
        return value;
    },
    provide: f => showTooltip.from(f),
});

export const paramHintTheme = EditorView.baseTheme({
    '.cm-param-hint': {
        padding: '4px 8px',
        maxWidth: '450px',
        fontFamily: 'var(--font-mono, monospace)',
        fontSize: '13px',
    },
    '.cm-param-hint-sig': {
        whiteSpace: 'nowrap',
    },
    '.cm-param-hint-desc': {
        color: '#888',
        fontSize: '12px',
        marginTop: '2px',
    },
});
