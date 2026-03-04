// CodeMirror 6 hover tooltip for QBasic keywords and builtin functions.
// Hovering over a known keyword/function shows a tooltip with its signature and description.

import { hoverTooltip, Tooltip } from '@codemirror/view';
import { EditorView } from '@codemirror/view';

const DOCS: Record<string, string> = {
    // Statements
    'BEEP': 'BEEP — Sound the PC speaker',
    'CALL': 'CALL subname [(arguments)] — Call a SUB procedure',
    'CIRCLE': 'CIRCLE (x, y), radius [, color [, start, end [, aspect]]] — Draw a circle or arc',
    'CLOSE': 'CLOSE [[#]filenum [, [#]filenum...]] — Close file(s)',
    'CLS': 'CLS — Clear the screen',
    'COLOR': 'COLOR [foreground] [, background] — Set text/graphics colors',
    'COMMON': 'COMMON [SHARED] variable-list — Share variables between modules',
    'CONST': 'CONST name = expression — Define a constant',
    'DATA': 'DATA value [, value...] — Store data for READ statements',
    'DECLARE': 'DECLARE SUB|FUNCTION name [(params)] — Forward declaration',
    'DEF': 'DEF FNname [(params)] = expression — Define a user function',
    'DIM': 'DIM [SHARED] variable(subscripts) [AS type] — Declare array or typed variable',
    'DO': 'DO [{WHILE|UNTIL} condition] ... LOOP [{WHILE|UNTIL} condition] — Loop structure',
    'DRAW': 'DRAW commandstring$ — Draw using turtle graphics commands',
    'ELSE': 'ELSE — Alternative branch of IF statement',
    'ELSEIF': 'ELSEIF condition THEN — Additional conditional branch',
    'END': 'END [IF|SUB|FUNCTION|SELECT|TYPE] — End program or block',
    'ERASE': 'ERASE arrayname [, arrayname...] — Erase arrays',
    'ERROR': 'ERROR errorcode — Simulate an error',
    'EXIT': 'EXIT {FOR|DO|SUB|FUNCTION} — Exit a loop or procedure',
    'FIELD': 'FIELD [#]filenum, width AS var$ [, width AS var$...] — Define random file fields',
    'FOR': 'FOR var = start TO end [STEP increment] ... NEXT — Counted loop',
    'FUNCTION': 'FUNCTION name [(params)] ... END FUNCTION — Define a function',
    'GET': 'GET [#]filenum [, record] — Read a record from random file; or GET (x1,y1)-(x2,y2), array — Capture screen region',
    'GOSUB': 'GOSUB label — Call a subroutine',
    'GOTO': 'GOTO label — Jump to a label',
    'IF': 'IF condition THEN ... [ELSE ...] [END IF] — Conditional execution',
    'INPUT': 'INPUT [;] ["prompt"{;|,}] variable [, variable...] — Read user input',
    'KILL': 'KILL filename$ — Delete a file',
    'LET': 'LET variable = expression — Assign a value (LET is optional)',
    'LINE': 'LINE [(x1,y1)]-(x2,y2) [, color [, B[F]]] — Draw a line or box',
    'LOCATE': 'LOCATE [row] [, col] — Move text cursor',
    'LOOP': 'LOOP [{WHILE|UNTIL} condition] — End of DO loop',
    'LPRINT': 'LPRINT [expression-list] — Print to printer (routes to screen)',
    'LSET': 'LSET stringvar$ = value$ — Left-justify string in field variable',
    'NAME': 'NAME oldname$ AS newname$ — Rename a file',
    'NEXT': 'NEXT [variable] — End of FOR loop',
    'ON': 'ON expression GOTO|GOSUB label-list — Computed branch',
    'OPEN': 'OPEN filename$ FOR mode AS [#]filenum [LEN = reclen] — Open a file',
    'OPTION': 'OPTION BASE {0|1} — Set default lower bound for arrays',
    'PAINT': 'PAINT (x, y) [, color [, border]] — Flood fill an area',
    'PALETTE': 'PALETTE [attribute, color] — Remap EGA/VGA palette colors',
    'PLAY': 'PLAY commandstring$ — Play music using MML notation',
    'PRESET': 'PRESET (x, y) [, color] — Set a pixel (default: background color)',
    'PRINT': 'PRINT [expression-list] [;|,] — Display output',
    'PSET': 'PSET (x, y) [, color] — Set a pixel',
    'PUT': 'PUT [#]filenum [, record] — Write a record to random file; or PUT (x,y), array [, action] — Draw sprite',
    'RANDOMIZE': 'RANDOMIZE [seed] — Seed the random number generator',
    'READ': 'READ variable [, variable...] — Read values from DATA statements',
    'REDIM': 'REDIM [SHARED] array(subscripts) — Resize a dynamic array',
    'REM': 'REM comment — Comment (or use single quote)',
    'RESTORE': 'RESTORE [label] — Reset DATA pointer',
    'RESUME': 'RESUME [NEXT | label] — Resume after error handler',
    'RETURN': 'RETURN [label] — Return from GOSUB',
    'RSET': 'RSET stringvar$ = value$ — Right-justify string in field variable',
    'SCREEN': 'SCREEN mode — Set graphics mode (0=text, 1=320x200, 7=320x200/16, 12=640x480, 13=320x200/256)',
    'SELECT': 'SELECT CASE expression ... END SELECT — Multi-way branch',
    'SHARED': 'SHARED variable-list — Share module-level variables in a SUB/FUNCTION',
    'SLEEP': 'SLEEP [seconds] — Pause execution',
    'SOUND': 'SOUND frequency, duration — Generate a tone',
    'STATIC': 'STATIC variable-list — Preserve variables between calls',
    'SUB': 'SUB name [(params)] ... END SUB — Define a subroutine',
    'SWAP': 'SWAP variable1, variable2 — Exchange values',
    'TYPE': 'TYPE typename ... END TYPE — Define a user-defined type',
    'VIEW': 'VIEW PRINT [toprow TO bottomrow] — Set text viewport',
    'WHILE': 'WHILE condition ... WEND — Loop while condition is true',
    'WIDTH': 'WIDTH columns [, rows] — Set screen text dimensions',
    'WINDOW': 'WINDOW [(x1,y1)-(x2,y2)] — Define logical coordinate system',
    'WRITE': 'WRITE [#filenum,] expression-list — Write data (comma-delimited)',

    // Functions
    'ABS': 'ABS(n) — Absolute value of n',
    'ASC': 'ASC(string$) — ASCII code of first character',
    'ATN': 'ATN(n) — Arctangent of n in radians',
    'CDBL': 'CDBL(n) — Convert n to double precision',
    'CHR$': 'CHR$(code) — Character from ASCII code',
    'CINT': 'CINT(n) — Convert n to integer (rounds)',
    'CLNG': 'CLNG(n) — Convert n to long integer',
    'COMMAND$': 'COMMAND$ — Command line arguments string',
    'COS': 'COS(angle) — Cosine of angle in radians',
    'CSNG': 'CSNG(n) — Convert n to single precision',
    'CSRLIN': 'CSRLIN — Current cursor row position',
    'CVI': 'CVI(string$) — Convert 2-byte string to integer',
    'CVL': 'CVL(string$) — Convert 4-byte string to long integer',
    'CVS': 'CVS(string$) — Convert 4-byte string to single precision',
    'CVD': 'CVD(string$) — Convert 8-byte string to double precision',
    'DATE$': 'DATE$ — Current date as "mm-dd-yyyy"',
    'ENVIRON$': 'ENVIRON$(variable$) — Environment variable value',
    'EOF': 'EOF(filenum) — True if at end of file',
    'ERL': 'ERL — Line number where last error occurred',
    'ERR': 'ERR — Error code of last error',
    'EXP': 'EXP(n) — e raised to the power n',
    'FIX': 'FIX(n) — Truncate n to integer (toward zero)',
    'FRE': 'FRE(n) — Free memory (compatibility stub)',
    'FREEFILE': 'FREEFILE — Next available file number',
    'HEX$': 'HEX$(n) — Hexadecimal string of n',
    'INKEY$': 'INKEY$ — Read key from keyboard buffer (non-blocking)',
    'INPUT$': 'INPUT$(n [, #filenum]) — Read n characters',
    'INSTR': 'INSTR([start,] string$, search$) — Position of search$ in string$',
    'INT': 'INT(n) — Largest integer not greater than n',
    'LBOUND': 'LBOUND(array [, dimension]) — Lower bound of array',
    'LCASE$': 'LCASE$(string$) — Convert to lowercase',
    'LEFT$': 'LEFT$(string$, n) — Leftmost n characters',
    'LEN': 'LEN(string$) — Length of string',
    'LOC': 'LOC(filenum) — Current position in file',
    'LOF': 'LOF(filenum) — Length of file in bytes',
    'LOG': 'LOG(n) — Natural logarithm of n',
    'LPOS': 'LPOS(n) — Printer column position (stub)',
    'LTRIM$': 'LTRIM$(string$) — Remove leading spaces',
    'MID$': 'MID$(string$, start [, length]) — Substring of string$',
    'MKI$': 'MKI$(n) — Convert integer to 2-byte string',
    'MKL$': 'MKL$(n) — Convert long to 4-byte string',
    'MKS$': 'MKS$(n) — Convert single to 4-byte string',
    'MKD$': 'MKD$(n) — Convert double to 8-byte string',
    'OCT$': 'OCT$(n) — Octal string of n',
    'PEEK': 'PEEK(address) — Read byte from memory (stub)',
    'POINT': 'POINT(x, y) — Color of pixel at screen position',
    'POS': 'POS(0) — Current cursor column position',
    'RIGHT$': 'RIGHT$(string$, n) — Rightmost n characters',
    'RND': 'RND[(n)] — Random number 0 to 1',
    'RTRIM$': 'RTRIM$(string$) — Remove trailing spaces',
    'SEEK': 'SEEK(filenum) — Current file position (stub)',
    'SGN': 'SGN(n) — Sign: -1, 0, or 1',
    'SIN': 'SIN(angle) — Sine of angle in radians',
    'SPACE$': 'SPACE$(n) — String of n spaces',
    'SQR': 'SQR(n) — Square root of n',
    'STR$': 'STR$(n) — Convert number to string',
    'STRING$': 'STRING$(n, char) — String of n copies of character',
    'TAN': 'TAN(angle) — Tangent of angle in radians',
    'TIME$': 'TIME$ — Current time as "hh:mm:ss"',
    'TIMER': 'TIMER — Seconds elapsed since midnight',
    'UBOUND': 'UBOUND(array [, dimension]) — Upper bound of array',
    'UCASE$': 'UCASE$(string$) — Convert to uppercase',
    'VAL': 'VAL(string$) — Convert string to number',

    // Operators
    'AND': 'expr1 AND expr2 — Bitwise/logical AND',
    'OR': 'expr1 OR expr2 — Bitwise/logical OR',
    'XOR': 'expr1 XOR expr2 — Bitwise/logical exclusive OR',
    'NOT': 'NOT expr — Bitwise/logical NOT',
    'MOD': 'expr1 MOD expr2 — Integer remainder',
    'EQV': 'expr1 EQV expr2 — Bitwise equivalence (XNOR)',
    'IMP': 'expr1 IMP expr2 — Bitwise implication',
};

function getWordAt(doc: string, pos: number): { word: string; from: number; to: number } | null {
    // Find word boundaries around pos
    let start = pos;
    let end = pos;
    while (start > 0 && /[a-zA-Z0-9_$]/.test(doc[start - 1])) start--;
    while (end < doc.length && /[a-zA-Z0-9_$]/.test(doc[end])) end++;
    if (start === end) return null;
    return { word: doc.slice(start, end), from: start, to: end };
}

export const qbasicHover = hoverTooltip((view, pos) => {
    const doc = view.state.doc.toString();
    const result = getWordAt(doc, pos);
    if (!result) return null;

    const upper = result.word.toUpperCase();
    const info = DOCS[upper];
    if (!info) return null;

    return {
        pos: result.from,
        end: result.to,
        above: true,
        create(): { dom: HTMLElement } {
            const dom = document.createElement('div');
            dom.className = 'cm-qbasic-hover';

            // Split at — to separate signature from description
            const dashIdx = info.indexOf(' \u2014 ');
            if (dashIdx >= 0) {
                const sig = document.createElement('div');
                sig.className = 'cm-qbasic-hover-sig';
                sig.textContent = info.substring(0, dashIdx);
                dom.appendChild(sig);

                const desc = document.createElement('div');
                desc.className = 'cm-qbasic-hover-desc';
                desc.textContent = info.substring(dashIdx + 3);
                dom.appendChild(desc);
            } else {
                dom.textContent = info;
            }

            return { dom };
        },
    } as Tooltip;
});

export const qbasicHoverTheme = EditorView.baseTheme({
    '.cm-qbasic-hover': {
        padding: '4px 8px',
        maxWidth: '400px',
        fontFamily: 'var(--font-mono, monospace)',
        fontSize: '13px',
    },
    '.cm-qbasic-hover-sig': {
        color: '#ffffff',
        fontWeight: 'bold',
        marginBottom: '2px',
    },
    '.cm-qbasic-hover-desc': {
        color: '#aaaaaa',
    },
});
