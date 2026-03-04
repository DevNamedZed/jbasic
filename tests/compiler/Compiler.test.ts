import Parser from '../../src/language/Parser';
import Compiler from '../../src/compiler/Compiler';
import { QBRuntime, QBRuntimeIO } from '../../src/compiler/QBRuntime';

function compileSource(source: string): string {
    const parser = new Parser(source);
    const module = parser.parse();
    const compiler = new Compiler();
    const result = compiler.compile(module);
    expect(result.errors).toEqual([]);
    return result.code;
}

/** Run compiled code and capture output, optionally with IO and pre-loaded virtual files. */
async function runCompiled(
    source: string,
    options?: { io?: QBRuntimeIO; virtualFiles?: Record<string, string> }
): Promise<{ output: string; qb: QBRuntime }> {
    const parser = new Parser(source);
    const module = parser.parse();
    const compiler = new Compiler();
    const result = compiler.compile(module);
    expect(result.errors).toEqual([]);

    // Create a runtime that captures output
    let output = '';
    const qb = new QBRuntime(
        (text) => { output += text; },
        async (prompt) => { output += prompt; return ''; },
        () => { output = ''; },
        options?.io
    );

    // Pre-load virtual files
    if (options?.virtualFiles) {
        for (const [name, content] of Object.entries(options.virtualFiles)) {
            qb.setVirtualFile(name, content);
        }
    }

    // Extract the body of main(), strip the require line and QBRuntime instantiation
    const code = result.code;
    const mainStart = code.indexOf('async function main() {') + 'async function main() {'.length;
    const mainEnd = code.lastIndexOf('}', code.lastIndexOf('main().catch'));
    let body = code.substring(mainStart, mainEnd);

    // Remove the "const qb = new QBRuntime();" line — we inject our own qb
    body = body.replace(/const qb = new QBRuntime\(\);/, '');

    const fn = new Function('qb', 'Math', `return (async function() {\n${body}\n})()`);
    await fn(qb, Math);

    return { output, qb };
}

/** Backwards-compatible helper that returns just the output string. */
async function runCompiledSimple(source: string): Promise<string> {
    const { output } = await runCompiled(source);
    return output;
}

describe('Compiler', () => {
    test('compiles Hello World', () => {
        const code = compileSource('PRINT "Hello, World!"');
        expect(code).toContain('qb.print');
        expect(code).toContain('Hello, World!');
    });

    test('compiles variable assignment', () => {
        const code = compileSource('x = 42');
        expect(code).toContain('qb.setVar("X", 42)');
    });

    test('compiles FOR loop', () => {
        const code = compileSource('FOR i = 1 TO 10\nPRINT i\nNEXT i');
        expect(code).toContain('__step');
        expect(code).toContain('__end');
        expect(code).toContain('qb.setVar("I"');
    });

    test('compiles IF/THEN/ELSE', () => {
        const code = compileSource('IF x > 0 THEN\nPRINT "pos"\nELSE\nPRINT "neg"\nEND IF');
        expect(code).toContain('if (');
        expect(code).toContain('} else {');
    });

    test('compiles DO WHILE loop', () => {
        const code = compileSource('DO WHILE x < 10\nx = x + 1\nLOOP');
        expect(code).toContain('while (');
    });

    test('compiles SUB declaration and call', () => {
        const code = compileSource('Greet "World"\nSUB Greet (who$)\nPRINT who$\nEND SUB');
        expect(code).toContain('async function __sub_GREET');
        expect(code).toContain('await __sub_GREET');
    });

    test('compiles FUNCTION declaration', () => {
        const code = compileSource('PRINT Double(5)\nFUNCTION Double (n)\nDouble = n * 2\nEND FUNCTION');
        expect(code).toContain('async function __fn_DOUBLE');
        expect(code).toContain('return __ret');
    });

    test('compiles DIM array', () => {
        const code = compileSource('DIM a(10)');
        expect(code).toContain('qb.dimArray("A"');
    });

    test('compiles SELECT CASE', () => {
        const code = compileSource('SELECT CASE x\nCASE 1\nPRINT "one"\nCASE 2, 3\nPRINT "two or three"\nCASE ELSE\nPRINT "other"\nEND SELECT');
        expect(code).toContain('__select_');
        expect(code).toContain('} else {');
    });

    test('compiles DATA/READ', () => {
        const code = compileSource('DATA 1, 2, 3\nREAD a, b, c');
        expect(code).toContain('qb.setData([1, 2, 3])');
        expect(code).toContain('qb.read()');
    });

    test('compiles string functions', () => {
        const code = compileSource('PRINT LEN("hello")');
        expect(code).toContain('qb.len(');
    });

    test('compiles math functions', () => {
        const code = compileSource('PRINT SQR(16)');
        expect(code).toContain('qb.sqr(');
    });

    test('compiles CLS', () => {
        const code = compileSource('CLS');
        expect(code).toContain('qb.cls()');
    });

    test('compiles SLEEP', () => {
        const code = compileSource('SLEEP 1');
        expect(code).toContain('await qb.sleep(');
    });

    test('compiles EXIT FOR as break', () => {
        const code = compileSource('FOR i = 1 TO 10\nIF i = 5 THEN EXIT FOR\nNEXT i');
        expect(code).toContain('break; // EXIT FOR');
    });

    test('compiles GOTO with state machine', () => {
        const code = compileSource('GOTO done\nPRINT "skip"\ndone:\nPRINT "done"');
        expect(code).toContain('__pc');
        expect(code).toContain('switch (__pc)');
    });

    test('compiles binary operators', () => {
        const code = compileSource('x = 5 + 3 * 2');
        expect(code).toContain('+');
        expect(code).toContain('*');
    });

    test('compiles comparison operators returning -1/0', () => {
        const code = compileSource('x = (5 > 3)');
        expect(code).toContain('? -1 : 0');
    });

    test('compiles SWAP', () => {
        const code = compileSource('SWAP a, b');
        expect(code).toContain('qb.swap(');
    });
});

describe('Compiler + Runtime (end-to-end)', () => {
    test('Hello World output', async () => {
        const output = await runCompiledSimple('PRINT "Hello!"');
        expect(output).toContain('Hello!');
    });

    test('variable assignment and print', async () => {
        const output = await runCompiledSimple('x = 42\nPRINT x');
        expect(output).toContain('42');
    });

    test('FOR loop', async () => {
        const output = await runCompiledSimple('FOR i = 1 TO 5\nPRINT i;\nNEXT i');
        expect(output).toContain('1');
        expect(output).toContain('5');
    });

    test('IF/THEN/ELSE', async () => {
        const output = await runCompiledSimple('x = 10\nIF x > 5 THEN\nPRINT "big"\nELSE\nPRINT "small"\nEND IF');
        expect(output).toContain('big');
    });

    test('string operations', async () => {
        const output = await runCompiledSimple('PRINT LEN("hello")');
        expect(output).toContain('5');
    });

    test('math operations', async () => {
        const output = await runCompiledSimple('PRINT ABS(-7)');
        expect(output).toContain('7');
    });

    test('DATA/READ', async () => {
        const output = await runCompiledSimple('DATA 10, 20, 30\nREAD a\nREAD b\nREAD c\nPRINT a + b + c');
        expect(output).toContain('60');
    });

    test('DO WHILE loop', async () => {
        const output = await runCompiledSimple('x = 0\nDO WHILE x < 3\nx = x + 1\nLOOP\nPRINT x');
        expect(output).toContain('3');
    });

    test('SELECT CASE', async () => {
        const output = await runCompiledSimple(`x = 2
SELECT CASE x
CASE 1
PRINT "one"
CASE 2
PRINT "two"
CASE ELSE
PRINT "other"
END SELECT`);
        expect(output).toContain('two');
    });

    test('SWAP', async () => {
        const output = await runCompiledSimple('a = 1\nb = 2\nSWAP a, b\nPRINT a; b');
        expect(output).toContain('2');
        expect(output).toContain('1');
    });

    test('array operations', async () => {
        const output = await runCompiledSimple('DIM a(5)\na(3) = 42\nPRINT a(3)');
        expect(output).toContain('42');
    });

    test('nested FOR loops', async () => {
        const output = await runCompiledSimple('total = 0\nFOR i = 1 TO 3\nFOR j = 1 TO 3\ntotal = total + 1\nNEXT j\nNEXT i\nPRINT total');
        expect(output).toContain('9');
    });

    test('string concatenation', async () => {
        const output = await runCompiledSimple('a$ = "Hello"\nb$ = " World"\nPRINT a$ + b$');
        expect(output).toContain('Hello World');
    });
});

describe('QBRuntime', () => {
    test('string functions', () => {
        const qb = new QBRuntime();
        expect(qb.len('hello')).toBe(5);
        expect(qb.left$('hello', 3)).toBe('hel');
        expect(qb.right$('hello', 3)).toBe('llo');
        expect(qb.mid$('hello', 2, 3)).toBe('ell');
        expect(qb.ucase$('hello')).toBe('HELLO');
        expect(qb.lcase$('HELLO')).toBe('hello');
        expect(qb.chr$(65)).toBe('A');
        expect(qb.asc('A')).toBe(65);
        expect(qb.ltrim$('  hi')).toBe('hi');
        expect(qb.rtrim$('hi  ')).toBe('hi');
        expect(qb.space$(3)).toBe('   ');
        expect(qb.string$(3, 'x')).toBe('xxx');
    });

    test('math functions', () => {
        const qb = new QBRuntime();
        expect(qb.abs(-5)).toBe(5);
        expect(qb.int(3.7)).toBe(3);
        expect(qb.int(-3.7)).toBe(-4);
        expect(qb.fix(3.7)).toBe(3);
        expect(qb.fix(-3.7)).toBe(-3);
        expect(qb.sgn(5)).toBe(1);
        expect(qb.sgn(0)).toBe(0);
        expect(qb.sgn(-5)).toBe(-1);
        expect(qb.sqr(16)).toBe(4);
        expect(qb.cint(3.6)).toBe(4);
    });

    test('array operations', () => {
        const qb = new QBRuntime();
        qb.dimArray('A', [5]);
        qb.setArray('A', [0], 10);
        qb.setArray('A', [4], 50);
        expect(qb.getArray('A', [0])).toBe(10);
        expect(qb.getArray('A', [4])).toBe(50);
        expect(qb.getArray('A', [2])).toBe(0); // default value
    });

    test('DATA/READ', () => {
        const qb = new QBRuntime();
        qb.setData([1, 'hello', 3.14]);
        expect(qb.read()).toBe(1);
        expect(qb.read()).toBe('hello');
        expect(qb.read()).toBe(3.14);
    });

    test('INSTR', () => {
        const qb = new QBRuntime();
        expect(qb.instr('hello world', 'world')).toBe(7);
        expect(qb.instr('hello world', 'xyz')).toBe(0);
        expect(qb.instr(7, 'hello world', 'l')).toBe(10);
    });

    test('VAL and STR$', () => {
        const qb = new QBRuntime();
        expect(qb.val('42')).toBe(42);
        expect(qb.val('  3.14  ')).toBe(3.14);
        expect(qb.val('abc')).toBe(0);
        expect(qb.str$(42)).toBe(' 42');
        expect(qb.str$(-7)).toBe('-7');
    });

    test('bitwise operations', () => {
        const qb = new QBRuntime();
        expect(qb.bitwiseAnd(15, 9)).toBe(9);
        expect(qb.bitwiseOr(15, 9)).toBe(15);
        expect(qb.bitwiseXor(15, 9)).toBe(6);
        expect(qb.bitwiseNot(0)).toBe(-1);
    });

    test('SWAP', () => {
        const qb = new QBRuntime();
        qb.setVar('A', 10);
        qb.setVar('B', 20);
        qb.swap('A', 'B');
        expect(qb.getVar('A')).toBe(20);
        expect(qb.getVar('B')).toBe(10);
    });

    test('HEX$ and OCT$', () => {
        const qb = new QBRuntime();
        expect(qb.hex$(255)).toBe('FF');
        expect(qb.oct$(8)).toBe('10');
    });

    test('registerType and dimTypeVar', () => {
        const qb = new QBRuntime();
        qb.registerType('PERSON', [
            { name: 'NAME', typeName: 'STRING' },
            { name: 'AGE', typeName: 'INTEGER' },
        ]);
        qb.dimTypeVar('P', 'PERSON');
        expect(qb.getVar('P.NAME')).toBe('');
        expect(qb.getVar('P.AGE')).toBe(0);
        qb.setVar('P.NAME', 'Alice');
        qb.setVar('P.AGE', 30);
        expect(qb.getVar('P.NAME')).toBe('Alice');
        expect(qb.getVar('P.AGE')).toBe(30);
    });

    test('registerType and dimTypeArray', () => {
        const qb = new QBRuntime();
        qb.registerType('VEC', [
            { name: 'X', typeName: 'INTEGER' },
            { name: 'Y', typeName: 'INTEGER' },
        ]);
        qb.dimTypeArray('POINTS', 'VEC', [5]);
        qb.setArray('POINTS.X', [0], 10);
        qb.setArray('POINTS.Y', [0], 20);
        expect(qb.getArray('POINTS.X', [0])).toBe(10);
        expect(qb.getArray('POINTS.Y', [0])).toBe(20);
        expect(qb.getArray('POINTS.X', [1])).toBe(0);
    });

    test('file I/O roundtrip', () => {
        const qb = new QBRuntime();
        qb.openFile('test.txt', 'OUTPUT', 1);
        qb.printFile(1, 'Hello\n');
        qb.printFile(1, 'World\n');
        qb.closeFile(1);

        qb.openFile('test.txt', 'INPUT', 1);
        expect(qb.eof(1)).toBe(0);
        expect(qb.lineInputFile(1)).toBe('Hello');
        expect(qb.lineInputFile(1)).toBe('World');
        expect(qb.eof(1)).toBe(-1);
        qb.closeFile(1);
    });

    test('file I/O inputFile with commas', () => {
        const qb = new QBRuntime();
        qb.setVirtualFile('data.csv', '"Alice",30\n"Bob",25\n');
        qb.openFile('data.csv', 'INPUT', 1);
        expect(qb.inputFile(1)).toBe('Alice');
        expect(qb.inputFile(1)).toBe('30');
        expect(qb.inputFile(1)).toBe('Bob');
        expect(qb.inputFile(1)).toBe('25');
        qb.closeFile(1);
    });

    test('freefile', () => {
        const qb = new QBRuntime();
        expect(qb.freefile()).toBe(1);
        qb.openFile('a.txt', 'OUTPUT', 1);
        expect(qb.freefile()).toBe(2);
        qb.openFile('b.txt', 'OUTPUT', 2);
        expect(qb.freefile()).toBe(3);
        qb.closeFile(1);
        expect(qb.freefile()).toBe(1);
    });

    test('EOF detection', () => {
        const qb = new QBRuntime();
        qb.setVirtualFile('small.txt', 'one\n');
        qb.openFile('small.txt', 'INPUT', 1);
        expect(qb.eof(1)).toBe(0);
        qb.lineInputFile(1);
        expect(qb.eof(1)).toBe(-1);
        qb.closeFile(1);
    });

    test('killFile and nameFile', () => {
        const qb = new QBRuntime();
        qb.setVirtualFile('old.txt', 'data');
        expect(qb.getVirtualFile('old.txt')).toBe('data');
        qb.nameFile('old.txt', 'new.txt');
        expect(qb.getVirtualFile('old.txt')).toBeUndefined();
        expect(qb.getVirtualFile('new.txt')).toBe('data');
        qb.killFile('new.txt');
        expect(qb.getVirtualFile('new.txt')).toBeUndefined();
    });

    test('graphics forwarding', () => {
        const calls: string[] = [];
        const io: QBRuntimeIO = {
            screen: (mode) => calls.push(`screen(${mode})`),
            color: (fg, bg) => calls.push(`color(${fg},${bg})`),
            locate: (r, c) => calls.push(`locate(${r},${c})`),
            pset: (x, y, c) => calls.push(`pset(${x},${y},${c})`),
        };
        const qb = new QBRuntime(undefined, undefined, undefined, io);
        qb.screen(13);
        qb.color(14, 1);
        qb.locate(5, 10);
        qb.pset(100, 50, 4);
        expect(calls).toEqual([
            'screen(13)',
            'color(14,1)',
            'locate(5,10)',
            'pset(100,50,4)',
        ]);
    });
});

// ── New compilation shape tests ──────────────────────────

describe('Compiler (new features)', () => {
    test('TYPE emits qb.registerType', () => {
        const code = compileSource('TYPE Vec\nx AS INTEGER\ny AS INTEGER\nEND TYPE');
        expect(code).toContain('qb.registerType("Vec"');
        expect(code).toContain('name: "x"');
    });

    test('DIM AS TypeName emits qb.dimTypeVar', () => {
        const code = compileSource('TYPE Pt\nx AS INTEGER\nEND TYPE\nDIM p AS Pt');
        expect(code).toContain('qb.dimTypeVar("P", "Pt")');
    });

    test('DIM array AS TypeName emits qb.dimTypeArray', () => {
        const code = compileSource('TYPE Pt\nx AS INTEGER\nEND TYPE\nDIM pts(10) AS Pt');
        expect(code).toContain('qb.dimTypeArray("PTS", "Pt"');
    });

    test('SCREEN emits qb.screen', () => {
        const code = compileSource('SCREEN 13');
        expect(code).toContain('qb.screen(');
        expect(code).not.toContain('// SCREEN');
    });

    test('COLOR emits qb.color', () => {
        const code = compileSource('COLOR 14, 1');
        expect(code).toContain('qb.color(');
        expect(code).not.toContain('// COLOR');
    });

    test('LOCATE emits qb.locate', () => {
        const code = compileSource('LOCATE 10, 5');
        expect(code).toContain('qb.locate(');
    });

    test('SOUND emits qb.soundPlay', () => {
        const code = compileSource('SOUND 440, 18');
        expect(code).toContain('qb.soundPlay(');
    });

    test('PLAY emits qb.playMusic', () => {
        const code = compileSource('PLAY "CDEFG"');
        expect(code).toContain('qb.playMusic(');
    });

    test('BEEP emits qb.beepSound', () => {
        const code = compileSource('BEEP');
        expect(code).toContain('qb.beepSound()');
    });

    test('PSET emits qb.pset', () => {
        const code = compileSource('PSET (100, 50), 4');
        expect(code).toContain('qb.pset(');
    });

    test('LINE emits qb.lineDraw', () => {
        const code = compileSource('LINE (0, 0)-(100, 100), 15');
        expect(code).toContain('qb.lineDraw(');
    });

    test('CIRCLE emits qb.circleDraw', () => {
        const code = compileSource('CIRCLE (160, 100), 50, 14');
        expect(code).toContain('qb.circleDraw(');
    });

    test('PAINT emits qb.paintFill', () => {
        const code = compileSource('PAINT (160, 100), 4');
        expect(code).toContain('qb.paintFill(');
    });

    test('PALETTE emits qb.paletteSetting', () => {
        const code = compileSource('PALETTE 0, 63');
        expect(code).toContain('qb.paletteSetting(');
    });

    test('OPEN emits qb.openFile', () => {
        const code = compileSource('OPEN "test.txt" FOR OUTPUT AS #1');
        expect(code).toContain('qb.openFile(');
        expect(code).not.toContain('// OPEN');
    });

    test('CLOSE emits qb.closeFile', () => {
        const code = compileSource('CLOSE #1');
        expect(code).toContain('qb.closeFile(');
        expect(code).not.toContain('// CLOSE');
    });

    test('ON ERROR GOTO emits __errorHandler', () => {
        const code = compileSource('ON ERROR GOTO handler\nPRINT "ok"\nhandler:\nRESUME NEXT');
        expect(code).toContain('__errorHandler');
        expect(code).toContain('try {');
    });

    test('INKEY$ emits qb.inkeyRead', () => {
        const code = compileSource('a$ = INKEY$');
        expect(code).toContain('qb.inkeyRead()');
    });

    test('EOF emits qb.eof', () => {
        const code = compileSource('PRINT EOF(1)');
        expect(code).toContain('qb.eof(');
    });

    test('FREEFILE emits qb.freefile', () => {
        const code = compileSource('f = FREEFILE');
        expect(code).toContain('qb.freefile()');
    });

    test('DRAW emits qb.drawCmd', () => {
        const code = compileSource('DRAW "U10 R10 D10 L10"');
        expect(code).toContain('qb.drawCmd(');
    });

    test('KILL emits qb.killFile', () => {
        const code = compileSource('KILL "test.txt"');
        expect(code).toContain('qb.killFile(');
    });
});

// ── New end-to-end tests ─────────────────────────────────

describe('Compiler + Runtime (new features e2e)', () => {
    test('TYPE: define, dim, set fields, print', async () => {
        const { output } = await runCompiled(`
TYPE Person
name AS STRING
age AS INTEGER
END TYPE
DIM p AS Person
p.name = "Alice"
p.age = 30
PRINT p.name
PRINT p.age
`);
        expect(output).toContain('Alice');
        expect(output).toContain('30');
    });

    test('TYPE array: dim arr AS T, set fields, print', async () => {
        const { output } = await runCompiled(`
TYPE Vec
x AS INTEGER
y AS INTEGER
END TYPE
DIM pts(5) AS Vec
pts(2).x = 42
pts(2).y = 99
PRINT pts(2).x
PRINT pts(2).y
`);
        expect(output).toContain('42');
        expect(output).toContain('99');
    });

    test('graphics: mock IO receives screen/color/locate calls', async () => {
        const calls: string[] = [];
        const io: QBRuntimeIO = {
            screen: (mode) => calls.push(`screen(${mode})`),
            color: (fg, bg) => calls.push(`color(${fg},${bg})`),
            locate: (r, c) => calls.push(`locate(${r},${c})`),
        };
        await runCompiled('SCREEN 13\nCOLOR 14, 1\nLOCATE 5, 10', { io });
        expect(calls).toContain('screen(13)');
        expect(calls).toContain('color(14,1)');
        expect(calls).toContain('locate(5,10)');
    });

    test('file I/O: write then read roundtrip', async () => {
        const { output } = await runCompiled(`
OPEN "data.txt" FOR OUTPUT AS #1
PRINT #1, "Hello"
PRINT #1, "World"
CLOSE #1
OPEN "data.txt" FOR INPUT AS #1
LINE INPUT #1, a$
LINE INPUT #1, b$
CLOSE #1
PRINT a$
PRINT b$
`);
        expect(output).toContain('Hello');
        expect(output).toContain('World');
    });

    test('file I/O: EOF detection loop', async () => {
        const { output } = await runCompiled(`
OPEN "nums.txt" FOR OUTPUT AS #1
PRINT #1, "10"
PRINT #1, "20"
PRINT #1, "30"
CLOSE #1
total = 0
OPEN "nums.txt" FOR INPUT AS #1
DO WHILE NOT EOF(1)
LINE INPUT #1, x$
total = total + VAL(x$)
LOOP
CLOSE #1
PRINT total
`);
        expect(output).toContain('60');
    });

    test('file I/O: FREEFILE returns next available channel', async () => {
        const { output } = await runCompiled(`
f = FREEFILE
PRINT f
`);
        expect(output).toContain('1');
    });

    test('DRAW command forwards to IO', async () => {
        const calls: string[] = [];
        const io: QBRuntimeIO = {
            draw: (cmd) => calls.push(`draw(${cmd})`),
        };
        await runCompiled('DRAW "U10 R10"', { io });
        expect(calls).toContain('draw(U10 R10)');
    });

    test('SOUND forwards to IO', async () => {
        const calls: string[] = [];
        const io: QBRuntimeIO = {
            sound: (f, d) => calls.push(`sound(${f},${d})`),
        };
        await runCompiled('SOUND 440, 18', { io });
        expect(calls).toContain('sound(440,18)');
    });
});

// ── Scoping, By-Ref, SHARED, STATIC, WINDOW, RANDOM tests ──

describe('Compiler: Scoping & By-Ref', () => {
    test('SUB local variable does not clobber global', async () => {
        const output = await runCompiledSimple(`
x = 10
SetLocal
PRINT x
SUB SetLocal
    x = 999
END SUB
`);
        // trim() removes QBasic leading space; the key is that we get 10 not 999
        expect(output.trim()).toBe('10');
    });

    test('FUNCTION local variable isolated from global', async () => {
        const output = await runCompiledSimple(`
x = 42
PRINT GetX()
PRINT x
FUNCTION GetX ()
    x = 0
    GetX = x
END FUNCTION
`);
        const lines = output.trim().split('\n').map(s => s.trim());
        expect(lines[0]).toBe('0');  // FUNCTION returned 0
        expect(lines[1]).toBe('42'); // global x unchanged
    });

    test('SUB modifies parameter and caller sees change (by-ref)', async () => {
        const output = await runCompiledSimple(`
a = 5
DoubleIt a
PRINT a
SUB DoubleIt (x)
    x = x * 2
END SUB
`);
        expect(output.trim()).toBe('10');
    });

    test('expression arg is not written back (no by-ref for expressions)', async () => {
        const output = await runCompiledSimple(`
a = 5
DoubleIt a + 0
PRINT a
SUB DoubleIt (x)
    x = x * 2
END SUB
`);
        expect(output.trim()).toBe('5');
    });

    test('SUB emits pushScope/popScope', () => {
        const code = compileSource('CALL MySub(1)\nSUB MySub(x)\nPRINT x\nEND SUB');
        expect(code).toContain('qb.pushScope()');
        expect(code).toContain('qb.popScope(__wb)');
    });

    test('CALL emits writeback array', () => {
        const code = compileSource('a = 1\nDoStuff a\nSUB DoStuff(x)\nx = 2\nEND SUB');
        expect(code).toContain('{param: "X", caller: "A"}');
    });
});

describe('Compiler: SHARED variables', () => {
    test('SHARED inside SUB accesses global variable', async () => {
        const output = await runCompiledSimple(`
g = 100
ShowGlobal
SUB ShowGlobal
    SHARED g
    PRINT g
    g = 200
END SUB
PRINT g
`);
        const lines = output.trim().split('\n').map(s => s.trim());
        expect(lines[0]).toBe('100');
    });

    test('SHARED: writes inside SUB affect global', async () => {
        const output = await runCompiledSimple(`
g = 100
ModifyGlobal
PRINT g
SUB ModifyGlobal
    SHARED g
    g = 200
END SUB
`);
        expect(output.trim()).toBe('200');
    });

    test('DIM SHARED at module level accessible from SUB', async () => {
        const output = await runCompiledSimple(`
DIM SHARED total
total = 42
PrintTotal
SUB PrintTotal
    PRINT total
END SUB
`);
        expect(output.trim()).toBe('42');
    });

    test('DIM SHARED emits qb.addDimShared', () => {
        const code = compileSource('DIM SHARED x');
        expect(code).toContain('qb.addDimShared("X")');
    });

    test('SHARED in SUB emits qb.addShared', () => {
        const code = compileSource('CALL Foo\nSUB Foo\nSHARED x\nEND SUB');
        expect(code).toContain('qb.addShared("X")');
    });
});

describe('Compiler: STATIC variables', () => {
    test('STATIC preserves value across SUB calls (print inside SUB)', async () => {
        const output = await runCompiledSimple(`
Counter
Counter
Counter
SUB Counter
    STATIC count
    count = count + 1
    PRINT count
END SUB
`);
        const lines = output.trim().split('\n').map(s => s.trim());
        expect(lines[0]).toBe('1');
        expect(lines[1]).toBe('2');
        expect(lines[2]).toBe('3');
    });

    test('STATIC emits qb.declareStatic', () => {
        const code = compileSource('CALL Foo\nSUB Foo\nSTATIC x\nEND SUB');
        expect(code).toContain('qb.declareStatic("FOO", "X")');
    });
});

describe('Compiler: WINDOW coordinate mapping', () => {
    test('PSET with WINDOW maps coordinates', async () => {
        const calls: { x: number; y: number; c: number }[] = [];
        const io: QBRuntimeIO = {
            screen: () => {},
            pset: (x, y, c) => calls.push({ x, y, c }),
            window: () => {},
        };
        await runCompiled(`
SCREEN 12
WINDOW (0, 0)-(100, 100)
PSET (50, 50), 7
`, { io });
        expect(calls.length).toBe(1);
        // 50/100 * (640-1) ≈ 320
        expect(calls[0].x).toBeCloseTo(320, -1);
        // Y inverted: (1 - 50/100) * (480-1) ≈ 240
        expect(calls[0].y).toBeCloseTo(240, -1);
        expect(calls[0].c).toBe(7);
    });

    test('LINE with WINDOW maps coordinates', async () => {
        const calls: { x1: number; y1: number; x2: number; y2: number }[] = [];
        const io: QBRuntimeIO = {
            screen: () => {},
            line: (x1, y1, x2, y2) => calls.push({ x1, y1, x2, y2 }),
            window: () => {},
        };
        await runCompiled(`
SCREEN 9
WINDOW (0, 0)-(100, 100)
LINE (0, 0)-(100, 100), 15
`, { io });
        expect(calls.length).toBe(1);
        // (0,0) maps to (0, 349) — bottom-left in physical
        expect(calls[0].x1).toBe(0);
        expect(calls[0].y1).toBe(349);
        // (100,100) maps to (639, 0) — top-right in physical
        expect(calls[0].x2).toBe(639);
        expect(calls[0].y2).toBe(0);
    });
});

describe('Compiler: RANDOM file I/O', () => {
    test('FIELD + LSET + PUT# + GET# roundtrip', async () => {
        const output = await runCompiledSimple(`
OPEN "TEST.DAT" FOR RANDOM AS #1 LEN = 20
FIELD #1, 10 AS N$, 10 AS V$
LSET N$ = "Hello"
LSET V$ = "World"
PUT #1, 1
LSET N$ = ""
LSET V$ = ""
GET #1, 1
PRINT N$
PRINT V$
CLOSE #1
`);
        const lines = output.trim().split('\n');
        expect(lines[0]).toContain('Hello');
        expect(lines[1]).toContain('World');
    });

    test('MKI$/CVI roundtrip', async () => {
        const output = await runCompiledSimple(`
x$ = MKI$(12345)
PRINT CVI(x$)
`);
        expect(output.trim()).toBe('12345');
    });

    test('MKL$/CVL roundtrip', async () => {
        const output = await runCompiledSimple(`
x$ = MKL$(100000)
PRINT CVL(x$)
`);
        expect(output.trim()).toBe('100000');
    });

    test('MKS$/CVS roundtrip', async () => {
        const output = await runCompiledSimple(`
x$ = MKS$(3.14)
y = CVS(x$)
PRINT y
`);
        // Float32 precision — 3.14 becomes approximately 3.140000104904175
        expect(output.trim()).toMatch(/3\.14/);
    });
});

describe('Compiler: Array pass-by-reference', () => {
    test('SUB modifies passed array — caller sees changes', async () => {
        const output = await runCompiledSimple(`
DIM a(5)
a(1) = 10
a(2) = 20
FillArray a()
PRINT a(1)
PRINT a(2)
SUB FillArray (arr())
    arr(1) = 100
    arr(2) = 200
END SUB
`);
        const lines = output.trim().split('\n').map(s => s.trim());
        expect(lines[0]).toBe('100');
        expect(lines[1]).toBe('200');
    });
});

// ── PRINT comma separator ────────────────────────────────

describe('Compiler: PRINT comma separator', () => {
    it('PRINT with commas produces 14-char tab zones', async () => {
        const { output } = await runCompiled(`PRINT 1, 2, 3`);
        // Each number is formatted with spaces, comma tabs to 14-char zones
        // " 1 " then pad to col 14, " 2 " then pad to col 28, " 3 " then newline
        expect(output).toContain(' 1 ');
        expect(output).toContain(' 2 ');
        expect(output).toContain(' 3 ');
        // The total length before newline should show tab zone padding
        const line = output.replace('\n', '');
        expect(line.length).toBeGreaterThan(20); // Much wider than " 1  2  3 " without tabs
    });

    it('shape: compilePrint emits qb.printCommaTab()', () => {
        const code = compileSource(`PRINT 1, 2`);
        expect(code).toContain('qb.printCommaTab()');
    });

    it('PRINT # with commas emits qb.printCommaTab()', () => {
        const code = compileSource(`
OPEN "test.txt" FOR OUTPUT AS #1
PRINT #1, 1, 2
CLOSE #1
`);
        expect(code).toContain('qb.printCommaTab()');
    });
});

// ── PEEK/POKE stubs ──────────────────────────────────────

describe('Compiler: PEEK/POKE', () => {
    it('PEEK compiles to qb.peek()', () => {
        const code = compileSource(`x = PEEK(0)`);
        expect(code).toContain('qb.peek(');
    });

    it('PEEK returns 0 at runtime', async () => {
        const { output } = await runCompiled(`PRINT PEEK(12345)`);
        expect(output.trim()).toBe('0');
    });

    it('POKE compiles as no-op comment', () => {
        const code = compileSource(`POKE 1234, 56`);
        expect(code).toContain('POKE');
        expect(code).not.toContain('qb.poke');
    });
});

// ── GOTO in SUB/FUNCTION ────────────────────────────────

describe('Compiler: GOTO in SUB/FUNCTION', () => {
    it('SUB with GOTO uses state machine', () => {
        const code = compileSource(`
TestSub
SUB TestSub
    GOTO skip
    PRINT "bad"
skip:
    PRINT "good"
END SUB
`);
        // The SUB body should contain state machine constructs
        expect(code).toContain('__pc');
        expect(code).toContain('switch');
        expect(code).toContain('"skip"');
    });

    it('SUB with GOTO executes correctly (e2e)', async () => {
        const { output } = await runCompiled(`
TestSub
SUB TestSub
    GOTO skip
    PRINT "bad"
skip:
    PRINT "good"
END SUB
`);
        expect(output.trim()).toBe('good');
    });

    it('SUB without GOTO does NOT use state machine', () => {
        const code = compileSource(`
TestSub
SUB TestSub
    PRINT "hello"
END SUB
`);
        // Simple SUB should NOT have __pc or switch
        const subStart = code.indexOf('__sub_TESTSUB');
        const subEnd = code.indexOf('}', code.indexOf('qb.popScope', subStart));
        const subBody = code.substring(subStart, subEnd);
        expect(subBody).not.toContain('__pc');
        expect(subBody).not.toContain('switch');
    });

    it('FUNCTION with GOTO executes correctly (e2e)', async () => {
        const { output } = await runCompiled(`
PRINT TestFunc()
FUNCTION TestFunc()
    GOTO compute
    TestFunc = 0
    GOTO done
compute:
    TestFunc = 42
done:
END FUNCTION
`);
        expect(output.trim()).toBe('42');
    });

    it('SUB with GOSUB/RETURN executes correctly (e2e)', async () => {
        const { output } = await runCompiled(`
TestSub
SUB TestSub
    GOSUB helper
    PRINT "after"
    EXIT SUB
helper:
    PRINT "helper"
    RETURN
END SUB
`);
        const lines = output.trim().split('\n').map(s => s.trim());
        expect(lines[0]).toBe('helper');
        expect(lines[1]).toBe('after');
    });
});

// ── ON TIMER/KEY events ─────────────────────────────────

describe('Compiler: ON TIMER/KEY events', () => {
    it('ON TIMER compiles to qb.onTimerSet()', () => {
        const code = compileSource(`
ON TIMER(5) GOSUB handler
TIMER ON
END
handler:
PRINT "tick"
RETURN
`);
        expect(code).toContain('qb.onTimerSet(');
        expect(code).toContain('qb.timerOn()');
    });

    it('ON KEY compiles to qb.onKeySet()', () => {
        const code = compileSource(`
ON KEY(1) GOSUB handler
KEY ON
END
handler:
PRINT "key"
RETURN
`);
        expect(code).toContain('qb.onKeySet(');
        expect(code).toContain('qb.keyOn()');
    });

    it('TIMER OFF/STOP compile correctly', () => {
        const code = compileSource(`
ON TIMER(1) GOSUB handler
TIMER ON
TIMER OFF
TIMER STOP
END
handler:
RETURN
`);
        expect(code).toContain('qb.timerOn()');
        expect(code).toContain('qb.timerOff()');
        expect(code).toContain('qb.timerStop()');
    });

    it('state machine includes checkTimerEvent', () => {
        const code = compileSource(`
ON TIMER(1) GOSUB handler
TIMER ON
END
handler:
RETURN
`);
        expect(code).toContain('checkTimerEvent');
        expect(code).toContain('__gosubStack');
    });
});

// ── $DYNAMIC / $STATIC metacommands ──────────────────────
describe('Compiler: $DYNAMIC/$STATIC metacommands', () => {
    it("'$DYNAMIC compiles to qb.setAllocMode", () => {
        const code = compileSource(`
'$DYNAMIC
DIM a(10)
`);
        expect(code).toContain('qb.setAllocMode("dynamic")');
    });

    it("REM $STATIC compiles to qb.setAllocMode", () => {
        const code = compileSource(`
REM $STATIC
DIM a(10)
`);
        expect(code).toContain('qb.setAllocMode("static")');
    });

    it("$STATIC ERASE zeroes array at runtime", async () => {
        const { output } = await runCompiled(`
REM $STATIC
DIM a(5)
a(3) = 99
ERASE a
PRINT a(3)
`);
        expect(output).toContain(' 0 ');
    });

    it("$DYNAMIC ERASE deletes array for re-DIM", async () => {
        const { output } = await runCompiled(`
'$DYNAMIC
DIM a(5)
a(3) = 99
ERASE a
DIM a(10)
PRINT a(3)
PRINT a(8)
`);
        expect(output).toBe(' 0 \n 0 \n');
    });
});
