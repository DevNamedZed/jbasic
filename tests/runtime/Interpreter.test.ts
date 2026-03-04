import JBasic, { TestIO } from '../../src/JBasic';

async function runProgram(source: string, inputQueue: string[] = []): Promise<string> {
    const io = new TestIO();
    io.inputQueue = inputQueue;
    const jbasic = new JBasic(io);
    const result = await jbasic.run(source);
    if (result.hasErrors) {
        throw new Error(result.firstError!.toString());
    }
    return io.output;
}

describe('Interpreter', () => {
    describe('PRINT', () => {
        test('prints string literal', async () => {
            const output = await runProgram('PRINT "Hello, World!"');
            expect(output).toBe('Hello, World!\n');
        });

        test('prints number', async () => {
            const output = await runProgram('PRINT 42');
            expect(output).toBe(' 42 \n');
        });

        test('prints empty line', async () => {
            const output = await runProgram('PRINT');
            expect(output).toBe('\n');
        });

        test('prints multiple values', async () => {
            const output = await runProgram('PRINT "a"; "b"; "c"');
            expect(output).toBe('abc\n');
        });

        test('trailing semicolon suppresses newline', async () => {
            const output = await runProgram('PRINT "hello";');
            expect(output).toBe('hello');
        });

        test('prints expression result', async () => {
            const output = await runProgram('PRINT 2 + 3');
            expect(output).toBe(' 5 \n');
        });
    });

    describe('Variables', () => {
        test('numeric variable assignment', async () => {
            const output = await runProgram('x = 10\nPRINT x');
            expect(output).toBe(' 10 \n');
        });

        test('string variable assignment', async () => {
            const output = await runProgram('name$ = "Alice"\nPRINT name$');
            expect(output).toBe('Alice\n');
        });

        test('variable defaults to 0', async () => {
            const output = await runProgram('PRINT x');
            expect(output).toBe(' 0 \n');
        });

        test('string variable defaults to empty', async () => {
            const output = await runProgram('PRINT x$');
            expect(output).toBe('\n');
        });
    });

    describe('Arithmetic', () => {
        test('addition', async () => {
            const output = await runProgram('PRINT 3 + 4');
            expect(output).toBe(' 7 \n');
        });

        test('subtraction', async () => {
            const output = await runProgram('PRINT 10 - 3');
            expect(output).toBe(' 7 \n');
        });

        test('multiplication', async () => {
            const output = await runProgram('PRINT 6 * 7');
            expect(output).toBe(' 42 \n');
        });

        test('division', async () => {
            const output = await runProgram('PRINT 10 / 4');
            expect(output).toBe(' 2.5 \n');
        });

        test('integer division', async () => {
            const output = await runProgram('PRINT 10 \\ 3');
            expect(output).toBe(' 3 \n');
        });

        test('integer division rounds operands first', async () => {
            const output = await runProgram('PRINT 7.7 \\ 2.3');
            expect(output).toBe(' 4 \n');
        });

        test('modulo', async () => {
            const output = await runProgram('PRINT 10 MOD 3');
            expect(output).toBe(' 1 \n');
        });

        test('exponentiation', async () => {
            const output = await runProgram('PRINT 2 ^ 3');
            expect(output).toBe(' 8 \n');
        });

        test('unary negation', async () => {
            const output = await runProgram('PRINT -5');
            expect(output).toBe('-5 \n');
        });

        test('operator precedence', async () => {
            const output = await runProgram('PRINT 2 + 3 * 4');
            expect(output).toBe(' 14 \n');
        });

        test('parentheses override precedence', async () => {
            const output = await runProgram('PRINT (2 + 3) * 4');
            expect(output).toBe(' 20 \n');
        });
    });

    describe('String operations', () => {
        test('string concatenation with +', async () => {
            const output = await runProgram('PRINT "Hello" + " " + "World"');
            expect(output).toBe('Hello World\n');
        });

        test('LEN function', async () => {
            const output = await runProgram('PRINT LEN("Hello")');
            expect(output).toBe(' 5 \n');
        });

        test('LEFT$ function', async () => {
            const output = await runProgram('PRINT LEFT$("Hello", 3)');
            expect(output).toBe('Hel\n');
        });

        test('RIGHT$ function', async () => {
            const output = await runProgram('PRINT RIGHT$("Hello", 3)');
            expect(output).toBe('llo\n');
        });

        test('MID$ function', async () => {
            const output = await runProgram('PRINT MID$("Hello", 2, 3)');
            expect(output).toBe('ell\n');
        });

        test('UCASE$ function', async () => {
            const output = await runProgram('PRINT UCASE$("hello")');
            expect(output).toBe('HELLO\n');
        });

        test('CHR$ function', async () => {
            const output = await runProgram('PRINT CHR$(65)');
            expect(output).toBe('A\n');
        });

        test('ASC function', async () => {
            const output = await runProgram('PRINT ASC("A")');
            expect(output).toBe(' 65 \n');
        });

        test('STR$ function', async () => {
            const output = await runProgram('PRINT STR$(42)');
            expect(output).toBe(' 42\n');
        });

        test('VAL function', async () => {
            const output = await runProgram('PRINT VAL("123")');
            expect(output).toBe(' 123 \n');
        });
    });

    describe('Math functions', () => {
        test('ABS', async () => {
            const output = await runProgram('PRINT ABS(-5)');
            expect(output).toBe(' 5 \n');
        });

        test('INT', async () => {
            const output = await runProgram('PRINT INT(3.7)');
            expect(output).toBe(' 3 \n');
        });

        test('SQR', async () => {
            const output = await runProgram('PRINT SQR(16)');
            expect(output).toBe(' 4 \n');
        });

        test('SGN', async () => {
            const output = await runProgram('PRINT SGN(-5); SGN(0); SGN(5)');
            expect(output).toContain('-1');
            expect(output).toContain(' 0 ');
            expect(output).toContain(' 1 ');
        });
    });

    describe('Comparison and logic', () => {
        test('equality returns -1 for true', async () => {
            const output = await runProgram('PRINT 5 = 5');
            expect(output).toBe('-1 \n');
        });

        test('inequality', async () => {
            const output = await runProgram('PRINT 5 <> 3');
            expect(output).toBe('-1 \n');
        });

        test('NOT operator', async () => {
            const output = await runProgram('PRINT NOT 0');
            expect(output).toBe('-1 \n');
        });

        test('AND operator', async () => {
            // In QBasic -1 AND -1 = -1 (bitwise)
            const output = await runProgram('x = -1\ny = -1\nPRINT x AND y');
            expect(output).toBe('-1 \n');
        });
    });

    describe('IF statement', () => {
        test('single-line IF true', async () => {
            const output = await runProgram('x = 5\nIF x > 0 THEN PRINT "positive"');
            expect(output).toBe('positive\n');
        });

        test('single-line IF false', async () => {
            const output = await runProgram('x = -1\nIF x > 0 THEN PRINT "positive"');
            expect(output).toBe('');
        });

        test('single-line IF ELSE', async () => {
            const output = await runProgram('x = -1\nIF x > 0 THEN PRINT "positive" ELSE PRINT "negative"');
            expect(output).toBe('negative\n');
        });

        test('multi-line IF', async () => {
            const output = await runProgram('x = 5\nIF x > 0 THEN\nPRINT "positive"\nEND IF');
            expect(output).toBe('positive\n');
        });

        test('multi-line IF ELSE', async () => {
            const output = await runProgram('x = -1\nIF x > 0 THEN\nPRINT "yes"\nELSE\nPRINT "no"\nEND IF');
            expect(output).toBe('no\n');
        });

        test('multi-line IF ELSEIF', async () => {
            const src = [
                'x = 0',
                'IF x > 0 THEN',
                '  PRINT "positive"',
                'ELSEIF x < 0 THEN',
                '  PRINT "negative"',
                'ELSE',
                '  PRINT "zero"',
                'END IF'
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe('zero\n');
        });
    });

    describe('FOR loop', () => {
        test('basic FOR loop', async () => {
            const src = [
                'FOR i = 1 TO 5',
                '  PRINT i;',
                'NEXT i',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe(' 1  2  3  4  5 ');
        });

        test('FOR loop with STEP', async () => {
            const src = [
                'FOR i = 0 TO 10 STEP 2',
                '  PRINT i;',
                'NEXT',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe(' 0  2  4  6  8  10 ');
        });

        test('FOR loop with negative STEP', async () => {
            const src = [
                'FOR i = 5 TO 1 STEP -1',
                '  PRINT i;',
                'NEXT',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe(' 5  4  3  2  1 ');
        });

        test('nested FOR loops', async () => {
            const src = [
                'FOR i = 1 TO 3',
                '  FOR j = 1 TO 2',
                '    PRINT i * 10 + j;',
                '  NEXT j',
                'NEXT i',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe(' 11  12  21  22  31  32 ');
        });
    });

    describe('WHILE loop', () => {
        test('basic WHILE loop', async () => {
            const src = [
                'x = 1',
                'WHILE x <= 5',
                '  PRINT x;',
                '  x = x + 1',
                'WEND',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe(' 1  2  3  4  5 ');
        });
    });

    describe('DO loop', () => {
        test('DO WHILE loop', async () => {
            const src = [
                'x = 1',
                'DO WHILE x <= 3',
                '  PRINT x;',
                '  x = x + 1',
                'LOOP',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe(' 1  2  3 ');
        });

        test('DO UNTIL loop', async () => {
            const src = [
                'x = 1',
                'DO UNTIL x > 3',
                '  PRINT x;',
                '  x = x + 1',
                'LOOP',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe(' 1  2  3 ');
        });
    });

    describe('GOTO and GOSUB', () => {
        test('GOTO skips code', async () => {
            const src = [
                'PRINT "before"',
                'GOTO 20',
                '10 PRINT "skipped"',
                '20 PRINT "after"',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe('before\nafter\n');
        });

        test('GOSUB and RETURN', async () => {
            const src = [
                'GOSUB 100',
                'PRINT "after"',
                'END',
                '100 PRINT "sub"',
                'RETURN',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe('sub\nafter\n');
        });
    });

    describe('SUB and FUNCTION', () => {
        test('SUB call', async () => {
            const src = [
                'CALL Greet("World")',
                'SUB Greet (name$)',
                '  PRINT "Hello, "; name$',
                'END SUB',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe('Hello, World\n');
        });

        test('FUNCTION call', async () => {
            const src = [
                'PRINT Add(3, 4)',
                'FUNCTION Add (a, b)',
                '  Add = a + b',
                'END FUNCTION',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe(' 7 \n');
        });

        test('FUNCTION with loop executes without blocking', async () => {
            const src = [
                'PRINT SumUpTo(100)',
                'FUNCTION SumUpTo (n)',
                '  total = 0',
                '  FOR i = 1 TO n',
                '    total = total + i',
                '  NEXT i',
                '  SumUpTo = total',
                'END FUNCTION',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe(' 5050 \n');
        });

        test('FUNCTION calling another FUNCTION', async () => {
            const src = [
                'PRINT Outer(5)',
                'FUNCTION Inner (x)',
                '  Inner = x * x',
                'END FUNCTION',
                'FUNCTION Outer (n)',
                '  total = 0',
                '  FOR i = 1 TO n',
                '    total = total + Inner(i)',
                '  NEXT i',
                '  Outer = total',
                'END FUNCTION',
            ].join('\n');
            const output = await runProgram(src);
            // 1^2 + 2^2 + 3^2 + 4^2 + 5^2 = 1+4+9+16+25 = 55
            expect(output).toBe(' 55 \n');
        });
    });

    describe('Arrays', () => {
        test('array assignment and access', async () => {
            const src = [
                'DIM arr(5)',
                'arr(0) = 10',
                'arr(1) = 20',
                'PRINT arr(0); arr(1)',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe(' 10  20 \n');
        });

        test('auto-created array', async () => {
            const src = [
                'a(3) = 42',
                'PRINT a(3)',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe(' 42 \n');
        });

        test('array subscript out of range throws error', async () => {
            const src = 'DIM a(5)\na(10) = 1';
            await expect(runProgram(src)).rejects.toThrow('Subscript out of range');
        });

        test('wrong number of dimensions throws error', async () => {
            const src = 'DIM a(5, 5)\nPRINT a(3)';
            await expect(runProgram(src)).rejects.toThrow('Wrong number of dimensions');
        });
    });

    describe('DATA and READ', () => {
        test('DATA and READ', async () => {
            const src = [
                'DATA 10, 20, 30',
                'READ a, b, c',
                'PRINT a + b + c',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe(' 60 \n');
        });
    });

    describe('SELECT CASE', () => {
        test('SELECT CASE with match', async () => {
            const src = [
                'x = 2',
                'SELECT CASE x',
                'CASE 1',
                '  PRINT "one"',
                'CASE 2',
                '  PRINT "two"',
                'CASE 3',
                '  PRINT "three"',
                'END SELECT',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe('two\n');
        });

        test('SELECT CASE ELSE', async () => {
            const src = [
                'x = 99',
                'SELECT CASE x',
                'CASE 1',
                '  PRINT "one"',
                'CASE ELSE',
                '  PRINT "other"',
                'END SELECT',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe('other\n');
        });
    });

    describe('CLS', () => {
        test('CLS clears output', async () => {
            const io = new TestIO();
            const jbasic = new JBasic(io);
            await jbasic.run('PRINT "hello"\nCLS\nPRINT "world"');
            expect(io.output).toBe('world\n');
        });

        test('CLS with mode argument parses correctly', async () => {
            const io = new TestIO();
            const jbasic = new JBasic(io);
            await jbasic.run('CLS 2\nPRINT "ok"');
            expect(io.output).toContain('ok');
        });
    });

    describe('END', () => {
        test('END stops execution', async () => {
            const src = [
                'PRINT "before"',
                'END',
                'PRINT "after"',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe('before\n');
        });
    });

    describe('Complex programs', () => {
        test('FizzBuzz', async () => {
            const src = [
                'FOR i = 1 TO 15',
                '  IF i MOD 15 = 0 THEN',
                '    PRINT "FizzBuzz"',
                '  ELSEIF i MOD 3 = 0 THEN',
                '    PRINT "Fizz"',
                '  ELSEIF i MOD 5 = 0 THEN',
                '    PRINT "Buzz"',
                '  ELSE',
                '    PRINT i',
                '  END IF',
                'NEXT i',
            ].join('\n');
            const output = await runProgram(src);
            const lines = output.trim().split('\n');
            expect(lines.length).toBe(15);
            expect(lines[0].trim()).toBe('1');
            expect(lines[2].trim()).toBe('Fizz');
            expect(lines[4].trim()).toBe('Buzz');
            expect(lines[14].trim()).toBe('FizzBuzz');
        });

        test('Fibonacci', async () => {
            const src = [
                'a = 0',
                'b = 1',
                'FOR i = 1 TO 10',
                '  PRINT a;',
                '  c = a + b',
                '  a = b',
                '  b = c',
                'NEXT i',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toContain(' 0 ');
            expect(output).toContain(' 1 ');
            expect(output).toContain(' 34 ');
        });

        test('factorial function', async () => {
            const src = [
                'PRINT Factorial(5)',
                'FUNCTION Factorial (n)',
                '  IF n <= 1 THEN',
                '    Factorial = 1',
                '  ELSE',
                '    Factorial = n * Factorial(n - 1)',
                '  END IF',
                'END FUNCTION',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe(' 120 \n');
        });
    });

    describe('ON GOTO / ON GOSUB', () => {
        test('ON n GOTO branches to correct label', async () => {
            const src = [
                'x = 2',
                'ON x GOTO 10, 20, 30',
                'PRINT "none"',
                'END',
                '10 PRINT "ten"',
                'END',
                '20 PRINT "twenty"',
                'END',
                '30 PRINT "thirty"',
                'END',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe('twenty\n');
        });

        test('ON n GOTO out of range is no-op', async () => {
            const src = [
                'x = 5',
                'ON x GOTO 10, 20',
                'PRINT "continued"',
                'END',
                '10 PRINT "ten"',
                'END',
                '20 PRINT "twenty"',
                'END',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe('continued\n');
        });

        test('ON n GOSUB branches and returns', async () => {
            const src = [
                'x = 1',
                'ON x GOSUB 100, 200',
                'PRINT "back"',
                'END',
                '100 PRINT "sub1"',
                'RETURN',
                '200 PRINT "sub2"',
                'RETURN',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe('sub1\nback\n');
        });
    });

    describe('CONST', () => {
        test('CONST assigns value', async () => {
            const src = [
                'CONST PI = 3.14159',
                'PRINT PI',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toContain('3.14159');
        });

        test('CONST prevents reassignment', async () => {
            const src = [
                'CONST MAX = 100',
                'MAX = 200',
            ].join('\n');
            await expect(runProgram(src)).rejects.toThrow(/Cannot reassign constant/);
        });
    });

    describe('WRITE statement', () => {
        test('WRITE outputs comma-separated values', async () => {
            const src = 'WRITE 1, 2, 3';
            const output = await runProgram(src);
            expect(output).toBe('1,2,3\n');
        });

        test('WRITE quotes strings', async () => {
            const src = 'WRITE "hello", 42, "world"';
            const output = await runProgram(src);
            expect(output).toBe('"hello",42,"world"\n');
        });

        test('WRITE # outputs to file channel', async () => {
            const src = [
                'OPEN "test.dat" FOR OUTPUT AS #1',
                'WRITE #1, "Alice", 25',
                'WRITE #1, "Bob", 30',
                'CLOSE #1',
                'OPEN "test.dat" FOR INPUT AS #1',
                'LINE INPUT #1, a$',
                'LINE INPUT #1, b$',
                'CLOSE #1',
                'PRINT a$',
                'PRINT b$',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe('"Alice",25\n"Bob",30\n');
        });

        test('WRITE # / INPUT # roundtrip', async () => {
            const src = [
                'OPEN "data.dat" FOR OUTPUT AS #1',
                'WRITE #1, "Alice", 25',
                'WRITE #1, "Bob", 30',
                'CLOSE #1',
                'OPEN "data.dat" FOR INPUT AS #1',
                'INPUT #1, name$, age%',
                'PRINT name$; age%',
                'INPUT #1, name$, age%',
                'PRINT name$; age%',
                'CLOSE #1',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe('Alice 25 \nBob 30 \n');
        });
    });

    describe('DEF FN', () => {
        test('DEF FN defines and calls inline function', async () => {
            const src = [
                'DEF FNSquare(x) = x * x',
                'PRINT FNSquare(5)',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe(' 25 \n');
        });

        test('DEF FN with multiple parameters', async () => {
            const src = [
                'DEF FNAdd(a, b) = a + b',
                'PRINT FNAdd(3, 7)',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe(' 10 \n');
        });
    });

    describe('INPUT prompt', () => {
        test('INPUT with semicolon shows question mark', async () => {
            const io = new TestIO();
            io.inputQueue = ['hello'];
            const jbasic = new JBasic(io);
            await jbasic.run('INPUT "Name"; a$\nPRINT a$');
            expect(io.lastPrompt).toBe('Name? ');
        });

        test('INPUT with comma suppresses question mark', async () => {
            const io = new TestIO();
            io.inputQueue = ['hello'];
            const jbasic = new JBasic(io);
            await jbasic.run('INPUT "Name", a$\nPRINT a$');
            expect(io.lastPrompt).toBe('Name');
        });

        test('INPUT with no prompt shows question mark', async () => {
            const io = new TestIO();
            io.inputQueue = ['42'];
            const jbasic = new JBasic(io);
            await jbasic.run('INPUT x\nPRINT x');
            expect(io.lastPrompt).toBe('? ');
        });
    });

    describe('LINE INPUT', () => {
        test('LINE INPUT reads entire line including commas', async () => {
            const src = [
                'LINE INPUT "Enter: "; a$',
                'PRINT a$',
            ].join('\n');
            const output = await runProgram(src, ['hello, world, test']);
            expect(output).toBe('hello, world, test\n');
        });
    });

    describe('SHARED variables', () => {
        test('SHARED makes global variable accessible in SUB', async () => {
            const src = [
                'x = 42',
                'CALL SetX',
                'PRINT x',
                'SUB SetX',
                '  SHARED x',
                '  x = 100',
                'END SUB',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe(' 100 \n');
        });

        test('without SHARED, SUB has its own scope', async () => {
            const src = [
                'x = 42',
                'CALL SetX',
                'PRINT x',
                'SUB SetX',
                '  x = 100',
                'END SUB',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe(' 42 \n');
        });
    });

    describe('STATIC variables', () => {
        test('STATIC preserves value between calls', async () => {
            const src = [
                'CALL Counter',
                'CALL Counter',
                'CALL Counter',
                'SUB Counter',
                '  STATIC n',
                '  n = n + 1',
                '  PRINT n',
                'END SUB',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe(' 1 \n 2 \n 3 \n');
        });
    });

    describe('ON ERROR GOTO', () => {
        test('ON ERROR GOTO catches runtime errors', async () => {
            const src = [
                'ON ERROR GOTO handler',
                'x = 1 / 0',
                'PRINT "after error"',
                'END',
                'handler:',
                'PRINT "caught error"',
                'RESUME NEXT',
            ].join('\n');
            const output = await runProgram(src);
            // RESUME NEXT goes to statement after the error (PRINT "after error")
            expect(output).toBe('caught error\nafter error\n');
        });

        test('ERR and ERL report error info', async () => {
            const src = [
                'ON ERROR GOTO handler',
                'x = 1 / 0',
                'END',
                'handler:',
                'PRINT ERR',
                'RESUME NEXT',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toContain('5');
        });
    });

    describe('Built-in functions', () => {
        test('HEX$ converts to hex', async () => {
            const output = await runProgram('PRINT HEX$(255)');
            expect(output).toBe('FF\n');
        });

        test('OCT$ converts to octal', async () => {
            const output = await runProgram('PRINT OCT$(8)');
            expect(output).toBe('10\n');
        });

        test('DATE$ returns current date', async () => {
            const output = await runProgram('PRINT DATE$');
            expect(output).toMatch(/\d{2}-\d{2}-\d{4}/);
        });

        test('TIME$ returns current time', async () => {
            const output = await runProgram('PRINT TIME$');
            expect(output).toMatch(/\d{2}:\d{2}:\d{2}/);
        });
    });

    describe('SELECT CASE in FUNCTION', () => {
        test('SELECT CASE works inside FUNCTION', async () => {
            const src = [
                'PRINT Describe(1)',
                'PRINT Describe(2)',
                'PRINT Describe(99)',
                'FUNCTION Describe(n)',
                '  SELECT CASE n',
                '    CASE 1',
                '      Describe = 10',
                '    CASE 2',
                '      Describe = 20',
                '    CASE ELSE',
                '      Describe = -1',
                '  END SELECT',
                'END FUNCTION',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe(' 10 \n 20 \n-1 \n');
        });
    });

    describe('ERASE', () => {
        test('erases an array so it can be re-DIMmed', async () => {
            const src = [
                'DIM a(5)',
                'a(3) = 99',
                'ERASE a',
                'DIM a(10)',
                'PRINT a(3)',
                'PRINT a(8)',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe(' 0 \n 0 \n');
        });

        test('erases multiple arrays', async () => {
            const src = [
                'DIM a(5)',
                'DIM b$(3)',
                'a(1) = 42',
                'b$(1) = "hello"',
                'ERASE a, b$',
                'DIM a(2)',
                'DIM b$(2)',
                'PRINT a(1)',
                'PRINT b$(1)',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe(' 0 \n\n');
        });
    });

    describe('REDIM', () => {
        test('re-dimensions an existing array', async () => {
            const src = [
                'DIM a(5)',
                'a(3) = 99',
                'REDIM a(20)',
                'PRINT a(3)',
                'a(15) = 42',
                'PRINT a(15)',
            ].join('\n');
            const output = await runProgram(src);
            // REDIM erases contents and creates new array
            expect(output).toBe(' 0 \n 42 \n');
        });

        test('DIM on already-dimensioned array is an error', async () => {
            const src = [
                'DIM a(5)',
                'DIM a(10)',
            ].join('\n');
            await expect(runProgram(src)).rejects.toThrow('Array already dimensioned');
        });
    });

    describe('$DYNAMIC/$STATIC metacommands', () => {
        test("'$STATIC makes ERASE zero array instead of deleting", async () => {
            const src = [
                "'$STATIC",
                'DIM a(5)',
                'a(3) = 99',
                'ERASE a',
                'PRINT a(3)',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe(' 0 \n');
        });

        test("REM $STATIC works as metacommand", async () => {
            const src = [
                'REM $STATIC',
                'DIM a(5)',
                'a(3) = 99',
                'ERASE a',
                'PRINT a(3)',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe(' 0 \n');
        });

        test("'$DYNAMIC allows ERASE then re-DIM", async () => {
            const src = [
                "'$DYNAMIC",
                'DIM a(5)',
                'a(3) = 99',
                'ERASE a',
                'DIM a(10)',
                'PRINT a(3)',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe(' 0 \n');
        });

        test("$STATIC prevents re-DIM after ERASE", async () => {
            const src = [
                "'$STATIC",
                'DIM a(5)',
                'ERASE a',
                'DIM a(10)',
            ].join('\n');
            await expect(runProgram(src)).rejects.toThrow('Array already dimensioned');
        });
    });

    describe('TYPE', () => {
        test('user-defined TYPE with field access', async () => {
            const src = [
                'TYPE PersonType',
                '  FirstName AS STRING',
                '  Age AS INTEGER',
                'END TYPE',
                '',
                'DIM person AS PersonType',
                'person.FirstName = "Alice"',
                'person.Age = 30',
                'PRINT person.FirstName',
                'PRINT person.Age',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe('Alice\n 30 \n');
        });

        test('multiple TYPE instances', async () => {
            const src = [
                'TYPE Point',
                '  x AS INTEGER',
                '  y AS INTEGER',
                'END TYPE',
                '',
                'DIM p1 AS Point',
                'DIM p2 AS Point',
                'p1.x = 10',
                'p1.y = 20',
                'p2.x = 30',
                'p2.y = 40',
                'PRINT p1.x + p2.x',
                'PRINT p1.y + p2.y',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe(' 40 \n 60 \n');
        });

        test('TYPE fields default to correct values', async () => {
            const src = [
                'TYPE Record',
                '  label AS STRING',
                '  value AS INTEGER',
                'END TYPE',
                '',
                'DIM r AS Record',
                'PRINT r.label',
                'PRINT r.value',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe('\n 0 \n');
        });
    });

    describe('File I/O', () => {
        test('OPEN FOR OUTPUT, PRINT #, CLOSE creates file', async () => {
            const io = new TestIO();
            const jbasic = new JBasic(io);
            const src = [
                'OPEN "test.txt" FOR OUTPUT AS #1',
                'PRINT #1, "Hello"',
                'PRINT #1, "World"',
                'CLOSE #1',
            ].join('\n');
            const result = await jbasic.run(src);
            expect(result.hasErrors).toBe(false);
            expect(jbasic.getVirtualFile('test.txt')).toBe('Hello\nWorld\n');
        });

        test('OPEN FOR INPUT reads file data', async () => {
            const io = new TestIO();
            const jbasic = new JBasic(io);
            jbasic.setVirtualFile('data.txt', 'Alice\nBob\n');
            const src = [
                'OPEN "data.txt" FOR INPUT AS #1',
                'LINE INPUT #1, a$',
                'LINE INPUT #1, b$',
                'CLOSE #1',
                'PRINT a$',
                'PRINT b$',
            ].join('\n');
            const result = await jbasic.run(src);
            expect(result.hasErrors).toBe(false);
            expect(io.output).toBe('Alice\nBob\n');
        });

        test('INPUT # reads comma-delimited values', async () => {
            const io = new TestIO();
            const jbasic = new JBasic(io);
            jbasic.setVirtualFile('data.csv', '"John",25\n"Jane",30\n');
            const src = [
                'OPEN "data.csv" FOR INPUT AS #1',
                'INPUT #1, name$, age',
                'PRINT name$; age',
                'INPUT #1, name$, age',
                'PRINT name$; age',
                'CLOSE #1',
            ].join('\n');
            const result = await jbasic.run(src);
            expect(result.hasErrors).toBe(false);
            expect(io.output).toBe('John 25 \nJane 30 \n');
        });

        test('EOF returns -1 at end of file', async () => {
            const io = new TestIO();
            const jbasic = new JBasic(io);
            jbasic.setVirtualFile('small.txt', 'line1\nline2\n');
            const src = [
                'OPEN "small.txt" FOR INPUT AS #1',
                'DO WHILE NOT EOF(1)',
                '  LINE INPUT #1, x$',
                '  PRINT x$',
                'LOOP',
                'CLOSE #1',
            ].join('\n');
            const result = await jbasic.run(src);
            expect(result.hasErrors).toBe(false);
            expect(io.output).toBe('line1\nline2\n');
        });

        test('FREEFILE returns next available file number', async () => {
            const src = [
                'PRINT FREEFILE',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe(' 1 \n');
        });

        test('PRINT #n USING formats file output', async () => {
            const io = new TestIO();
            const jbasic = new JBasic(io);
            const src = [
                'OPEN "out.txt" FOR OUTPUT AS #1',
                'PRINT #1, USING "##.##"; 3.14',
                'CLOSE #1',
                'OPEN "out.txt" FOR INPUT AS #2',
                'LINE INPUT #2, x$',
                'CLOSE #2',
                'PRINT x$',
            ].join('\n');
            const result = await jbasic.run(src);
            expect(result.hasErrors).toBe(false);
            expect(io.output).toBe(' 3.14\n');
        });

        test('OPEN FOR APPEND adds to existing file', async () => {
            const io = new TestIO();
            const jbasic = new JBasic(io);
            jbasic.setVirtualFile('log.txt', 'existing\n');
            const src = [
                'OPEN "log.txt" FOR APPEND AS #1',
                'PRINT #1, "appended"',
                'CLOSE #1',
            ].join('\n');
            const result = await jbasic.run(src);
            expect(result.hasErrors).toBe(false);
            expect(jbasic.getVirtualFile('log.txt')).toBe('existing\nappended\n');
        });
    });

    describe('By-reference parameters', () => {
        test('SUB modifies caller variable by reference', async () => {
            const src = [
                'x = 10',
                'CALL Double(x)',
                'PRINT x',
                '',
                'SUB Double(n)',
                '  n = n * 2',
                'END SUB',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe(' 20 \n');
        });

        test('FUNCTION modifies caller variable by reference', async () => {
            const src = [
                'x = 5',
                'result = AddAndClear(x)',
                'PRINT result',
                'PRINT x',
                '',
                'FUNCTION AddAndClear(n)',
                '  AddAndClear = n + 10',
                '  n = 0',
                'END FUNCTION',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe(' 15 \n 0 \n');
        });
    });

    describe('PRINT USING', () => {
        test('formats numbers with # pattern', async () => {
            const output = await runProgram('PRINT USING "###.##"; 3.14159');
            expect(output).toBe('  3.14\n');
        });

        test('formats multiple values', async () => {
            const output = await runProgram('PRINT USING "## x ##"; 5; 10');
            expect(output).toBe(' 5 x 10\n');
        });

        test('formats strings with &', async () => {
            const output = await runProgram('PRINT USING "Name: &"; "Alice"');
            expect(output).toBe('Name: Alice\n');
        });

        test('formats numbers with comma thousands separator', async () => {
            const output = await runProgram('PRINT USING "#,###"; 1234');
            expect(output).toBe('1,234\n');
        });

        test('comma format pads smaller numbers', async () => {
            const output = await runProgram('PRINT USING "#,###"; 99');
            expect(output).toBe('   99\n');
        });

        test('comma format with decimals', async () => {
            const output = await runProgram('PRINT USING "##,###.##"; 1234.56');
            expect(output).toBe(' 1,234.56\n');
        });

        test('leading + shows sign for positive', async () => {
            const output = await runProgram('PRINT USING "+###.##"; 3.14');
            expect(output).toBe('+  3.14\n');
        });

        test('leading + shows sign for negative', async () => {
            const output = await runProgram('PRINT USING "+###.##"; -3.14');
            expect(output).toBe('-  3.14\n');
        });

        test('trailing + shows sign', async () => {
            const output = await runProgram('PRINT USING "###.##+"; 3.14');
            expect(output).toBe('  3.14+\n');
        });

        test('trailing - shows minus only for negative', async () => {
            const output = await runProgram('PRINT USING "###.##-"; -3.14');
            expect(output).toBe('  3.14-\n');
        });

        test('trailing - shows space for positive', async () => {
            const output = await runProgram('PRINT USING "###.##-"; 3.14');
            expect(output).toBe('  3.14 \n');
        });

        test('$$ floating dollar sign', async () => {
            const output = await runProgram('PRINT USING "$$###.##"; 1.5');
            expect(output).toBe('   $1.50\n');
        });

        test('** asterisk fill', async () => {
            const output = await runProgram('PRINT USING "**###.##"; 1.5');
            expect(output).toBe('****1.50\n');
        });

        test('_ literal escape', async () => {
            const output = await runProgram('PRINT USING "_###.## items"; 5');
            expect(output).toBe('# 5.00 items\n');
        });

        test('^^^^ scientific notation', async () => {
            const output = await runProgram('PRINT USING "##.##^^^^"; 123.45');
            expect(output).toMatch(/1\.23E\+0*2/);
        });
    });

    describe('MID$ assignment', () => {
        test('replaces substring in variable', async () => {
            const src = [
                'a$ = "Hello World"',
                'MID$(a$, 7, 5) = "Earth"',
                'PRINT a$',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe('Hello Earth\n');
        });

        test('respects length limit', async () => {
            const src = [
                'a$ = "ABCDEFGH"',
                'MID$(a$, 3, 2) = "XY"',
                'PRINT a$',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe('ABXYEFGH\n');
        });
    });

    describe('SELECT CASE ranges', () => {
        test('CASE range with TO', async () => {
            const src = [
                'x = 5',
                'SELECT CASE x',
                '  CASE 1 TO 3',
                '    PRINT "low"',
                '  CASE 4 TO 6',
                '    PRINT "mid"',
                '  CASE 7 TO 10',
                '    PRINT "high"',
                'END SELECT',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe('mid\n');
        });

        test('CASE IS with comparison', async () => {
            const src = [
                'x = 100',
                'SELECT CASE x',
                '  CASE IS < 50',
                '    PRINT "small"',
                '  CASE IS >= 50',
                '    PRINT "big"',
                'END SELECT',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe('big\n');
        });
    });

    describe('RANDOMIZE seeding', () => {
        test('RANDOMIZE produces repeatable sequences', async () => {
            const src = [
                'RANDOMIZE 42',
                'a = RND',
                'b = RND',
                'RANDOMIZE 42',
                'c = RND',
                'd = RND',
                'IF a = c AND b = d THEN PRINT "same"',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe('same\n');
        });
    });

    describe('Keywords as variable names', () => {
        test('WIDTH and other keywords can be used as variable names', async () => {
            const src = [
                'width = 40',
                'height = 20',
                'screen = 13',
                'color = 7',
                'PRINT width; height; screen; color',
            ].join('\n');
            const output = await runProgram(src);
            expect(output).toBe(' 40  20  13  7 \n');
        });
    });

    describe('Sound commands', () => {
        test('SOUND dispatches to IO', async () => {
            const io = new TestIO();
            const jbasic = new JBasic(io);
            await jbasic.run('SOUND 440, 18');
            // SOUND dispatches through IO - TestIO has no-op for sound
            // Just verify no errors
        });

        test('BEEP dispatches to IO', async () => {
            const io = new TestIO();
            const jbasic = new JBasic(io);
            const result = await jbasic.run('BEEP');
            expect(result.hasErrors).toBe(false);
        });

        test('PLAY dispatches to IO', async () => {
            const io = new TestIO();
            const jbasic = new JBasic(io);
            const result = await jbasic.run('PLAY "O2 L8 CDEFG"');
            expect(result.hasErrors).toBe(false);
        });
    });

    describe('MML Parser', () => {
        // Import MML parser for direct testing
        const { parseMML } = require('../../src/runtime/MMLParser');

        test('parses simple note sequence', () => {
            const notes = parseMML('C D E');
            expect(notes.length).toBe(3);
            // C4 ≈ 261.63 Hz
            expect(notes[0].frequency).toBeCloseTo(261.63, 0);
            // D4 ≈ 293.66 Hz
            expect(notes[1].frequency).toBeCloseTo(293.66, 0);
            // E4 ≈ 329.63 Hz
            expect(notes[2].frequency).toBeCloseTo(329.63, 0);
        });

        test('parses octave changes', () => {
            const notes = parseMML('O3 C > C');
            expect(notes.length).toBe(2);
            // C3 and C4 should be an octave apart (2:1 ratio)
            expect(notes[1].frequency / notes[0].frequency).toBeCloseTo(2, 1);
        });

        test('parses sharps and flats', () => {
            const notes = parseMML('C C# D');
            expect(notes.length).toBe(3);
            // C# should be between C and D
            expect(notes[1].frequency).toBeGreaterThan(notes[0].frequency);
            expect(notes[1].frequency).toBeLessThan(notes[2].frequency);
        });

        test('parses note lengths', () => {
            const notes = parseMML('T120 C4 C8');
            expect(notes.length).toBe(2);
            // Quarter note should be ~2x duration of eighth note
            expect(notes[0].duration / notes[1].duration).toBeCloseTo(2, 1);
        });

        test('parses dotted notes', () => {
            const notes = parseMML('T120 C4. C4');
            expect(notes.length).toBe(2);
            // Dotted note should be 1.5x normal
            expect(notes[0].duration / notes[1].duration).toBeCloseTo(1.5, 1);
        });

        test('parses rests', () => {
            const notes = parseMML('C P4 D');
            expect(notes.length).toBe(3);
            expect(notes[1].frequency).toBe(0); // Rest has 0 frequency
        });

        test('parses tempo', () => {
            const slow = parseMML('T60 C4');
            const fast = parseMML('T120 C4');
            // At T60, quarter note = 1000ms; at T120, quarter note = 500ms
            expect(slow[0].duration / fast[0].duration).toBeCloseTo(2, 1);
        });
    });

    describe('Graphics commands', () => {
        async function runGraphics(source: string): Promise<TestIO> {
            const io = new TestIO();
            const jbasic = new JBasic(io);
            const result = await jbasic.run(source);
            if (result.hasErrors) {
                throw new Error(result.firstError!.toString());
            }
            return io;
        }

        test('SCREEN sets mode', async () => {
            const io = await runGraphics('SCREEN 13');
            expect(io.screenMode).toBe(13);
            expect(io.graphicsCalls).toContainEqual({ cmd: 'screen', args: [13] });
        });

        test('COLOR sets foreground and background', async () => {
            const io = await runGraphics('COLOR 14, 1');
            expect(io.graphicsCalls).toContainEqual({ cmd: 'color', args: [14, 1] });
        });

        test('PSET sets a pixel', async () => {
            const io = await runGraphics('SCREEN 13\nPSET (100, 50), 4');
            expect(io.graphicsCalls).toContainEqual({ cmd: 'pset', args: [100, 50, 4] });
            expect(io.pixels.get('100,50')).toBe(4);
        });

        test('LINE draws a line', async () => {
            const io = await runGraphics('SCREEN 13\nLINE (10, 20)-(100, 200), 15');
            expect(io.graphicsCalls).toContainEqual({ cmd: 'line', args: [10, 20, 100, 200, 15, undefined] });
        });

        test('LINE with B draws a box', async () => {
            const io = await runGraphics('SCREEN 13\nLINE (0, 0)-(50, 50), 14, B');
            const lineCall = io.graphicsCalls.find(c => c.cmd === 'line');
            expect(lineCall).toBeDefined();
            expect(lineCall!.args).toEqual([0, 0, 50, 50, 14, 'B']);
        });

        test('LINE with BF draws a filled box', async () => {
            const io = await runGraphics('SCREEN 13\nLINE (0, 0)-(50, 50), 14, BF');
            const lineCall = io.graphicsCalls.find(c => c.cmd === 'line');
            expect(lineCall).toBeDefined();
            expect(lineCall!.args).toEqual([0, 0, 50, 50, 14, 'BF']);
        });

        test('CIRCLE draws a circle', async () => {
            const io = await runGraphics('SCREEN 13\nCIRCLE (160, 100), 50, 12');
            expect(io.graphicsCalls).toContainEqual({ cmd: 'circle', args: [160, 100, 50, 12, undefined, undefined, undefined] });
        });

        test('CIRCLE with arc parameters', async () => {
            const src = 'SCREEN 13\nCIRCLE (100, 100), 40, 15, 0, 3.14159';
            const io = await runGraphics(src);
            const call = io.graphicsCalls.find(c => c.cmd === 'circle');
            expect(call).toBeDefined();
            expect(call!.args[0]).toBe(100); // x
            expect(call!.args[1]).toBe(100); // y
            expect(call!.args[2]).toBe(40);  // radius
            expect(call!.args[3]).toBe(15);  // color
            expect(call!.args[4]).toBeCloseTo(0); // start angle
            expect(call!.args[5] as number).toBeCloseTo(3.14159); // end angle
        });

        test('CIRCLE with aspect ratio', async () => {
            const src = 'SCREEN 13\nCIRCLE (100, 100), 40, 15, 0, 6.283, .5';
            const io = await runGraphics(src);
            const call = io.graphicsCalls.find(c => c.cmd === 'circle');
            expect(call).toBeDefined();
            expect(call!.args[4]).toBeCloseTo(0);     // start
            expect(call!.args[5] as number).toBeCloseTo(6.283); // end
            expect(call!.args[6] as number).toBeCloseTo(0.5);   // aspect
        });

        test('PAINT fills an area', async () => {
            const io = await runGraphics('SCREEN 13\nPAINT (100, 100), 9');
            expect(io.graphicsCalls).toContainEqual({ cmd: 'paint', args: [100, 100, 9] });
        });

        test('LOCATE moves cursor', async () => {
            const io = await runGraphics('LOCATE 10, 5');
            expect(io.graphicsCalls).toContainEqual({ cmd: 'locate', args: [10, 5] });
        });

        test('POINT reads pixel color', async () => {
            const src = [
                'SCREEN 13',
                'PSET (50, 50), 7',
                'c = POINT(50, 50)',
                'PRINT c',
            ].join('\n');
            const io = await runGraphics(src);
            expect(io.output).toBe(' 7 \n');
        });

        test('graphics commands work inside FUNCTION', async () => {
            const src = [
                'FUNCTION DrawBox()',
                '  LINE (0, 0)-(10, 10), 15, B',
                '  DrawBox = 1',
                'END FUNCTION',
                'x = DrawBox()',
                'PRINT x',
            ].join('\n');
            const io = await runGraphics(src);
            expect(io.output).toBe(' 1 \n');
            const lineCall = io.graphicsCalls.find(c => c.cmd === 'line');
            expect(lineCall).toBeDefined();
            expect(lineCall!.args).toEqual([0, 0, 10, 10, 15, 'B']);
        });

        test('GET captures sprite data into array', async () => {
            const src = [
                'SCREEN 13',
                'PSET (0, 0), 4',
                'PSET (1, 0), 5',
                'PSET (0, 1), 6',
                'PSET (1, 1), 7',
                'DIM sprite(20)',
                'GET (0, 0)-(1, 1), sprite',
                'PRINT sprite(0)', // width
                'PRINT sprite(1)', // height
                'PRINT sprite(2)', // pixel (0,0)
                'PRINT sprite(3)', // pixel (1,0)
                'PRINT sprite(4)', // pixel (0,1)
                'PRINT sprite(5)', // pixel (1,1)
            ].join('\n');
            const io = await runGraphics(src);
            expect(io.output).toBe(' 2 \n 2 \n 4 \n 5 \n 6 \n 7 \n');
        });

        test('PUT draws sprite data from array', async () => {
            const src = [
                'SCREEN 13',
                'PSET (0, 0), 4',
                'PSET (1, 0), 5',
                'DIM sprite(20)',
                'GET (0, 0)-(1, 0), sprite',
                'PUT (10, 10), sprite, PSET',
            ].join('\n');
            const io = await runGraphics(src);
            const putCall = io.graphicsCalls.find(c => c.cmd === 'putSprite');
            expect(putCall).toBeDefined();
            expect(putCall!.args).toEqual([10, 10, 'PSET']);
        });

        test('PUT defaults to XOR action', async () => {
            const src = [
                'SCREEN 13',
                'PSET (0, 0), 15',
                'DIM sprite(20)',
                'GET (0, 0)-(0, 0), sprite',
                'PUT (5, 5), sprite',
            ].join('\n');
            const io = await runGraphics(src);
            const putCall = io.graphicsCalls.find(c => c.cmd === 'putSprite');
            expect(putCall).toBeDefined();
            expect(putCall!.args).toEqual([5, 5, 'XOR']);
        });

        test('PUT with QBasic packed format data from DATA does not crash', async () => {
            // GORILLA.BAS loads banana sprites from DATA in QBasic packed format.
            // TestIO's putSprite has bounds check so it silently skips invalid data.
            // The important thing is this doesn't crash or hang.
            const src = [
                'SCREEN 9',
                'DIM sprite&(8)',
                'DATA 458758,202116096,471604224,943208448,943208448,943208448,471604224,202116096,0',
                'FOR i = 0 TO 8',
                '  READ sprite&(i)',
                'NEXT i',
                'PUT (100, 50), sprite&, PSET',
                'PRINT "done"',
            ].join('\n');
            const io = await runGraphics(src);
            // Program completes without crashing
            expect(io.output).toContain('done');
        });

        test('VIEW PRINT sets viewport', async () => {
            const io = await runGraphics('VIEW PRINT 9 TO 24');
            expect(io.graphicsCalls).toContainEqual({ cmd: 'viewPrint', args: [9, 24] });
        });

        test('VIEW PRINT without args resets viewport', async () => {
            const io = await runGraphics('VIEW PRINT');
            expect(io.graphicsCalls).toContainEqual({ cmd: 'viewPrint', args: [undefined, undefined] });
        });

        test('WIDTH sets text dimensions', async () => {
            const io = await runGraphics('WIDTH 80, 25');
            expect(io.graphicsCalls).toContainEqual({ cmd: 'width', args: [80, 25] });
        });
    });

    describe('GORILLA.BAS compatibility', () => {
        test('DIM with TO bounds', async () => {
            const result = await runProgram('DIM arr(1 TO 5)\narr(3) = 42\nPRINT arr(3)');
            expect(result).toBe(' 42 \n');
        });

        test('numeric type suffix (#)', async () => {
            const result = await runProgram('x# = 4 * ATN(1#)\nPRINT x# > 3.14');
            expect(result).toBe('-1 \n');
        });

        test('READ into array element', async () => {
            const result = await runProgram('DATA 10, 20, 30\nDIM a(3)\nFOR i = 0 TO 2\nREAD a(i)\nNEXT\nPRINT a(0); a(1); a(2)');
            expect(result).toBe(' 10  20  30 \n');
        });

        test('standalone END inside IF block', async () => {
            const result = await runProgram('x = 0\nIF x = 1 THEN\nEND\nELSE\nx = 42\nEND IF\nPRINT x');
            expect(result).toBe(' 42 \n');
        });

        test('REM keyword as comment', async () => {
            const result = await runProgram('REM This is a comment\nPRINT 42');
            expect(result).toBe(' 42 \n');
        });

        test('SUB with array parameter parses', async () => {
            const src = [
                'DIM a(5)',
                'a(1) = 10',
                'CALL FillArray(a())',
                'PRINT a(1)',
                'SUB FillArray(arr())',
                '  PRINT "in sub"',
                'END SUB',
            ].join('\n');
            // Verifies that arr() syntax in SUB param list and CALL parses without error
            const result = await runProgram(src);
            expect(result).toContain('in sub');
        });

        test('TYPE array field access: arr(i).field', async () => {
            const src = [
                'TYPE Point',
                '  x AS INTEGER',
                '  y AS INTEGER',
                'END TYPE',
                'DIM p(3) AS Point',
                'p(1).x = 10',
                'p(1).y = 20',
                'PRINT p(1).x; p(1).y',
            ].join('\n');
            const result = await runProgram(src);
            expect(result).toBe(' 10  20 \n');
        });

        test('float literal starting with dot (.5)', async () => {
            const result = await runProgram('PRINT .5 + .5');
            expect(result).toBe(' 1 \n');
        });

        test('hex literal &H', async () => {
            const result = await runProgram('PRINT &HFF');
            expect(result).toBe(' 255 \n');
        });

        test('hex literal &H0', async () => {
            const result = await runProgram('PRINT &H0');
            expect(result).toBe(' 0 \n');
        });

        test('octal literal &O', async () => {
            const result = await runProgram('PRINT &O17');
            expect(result).toBe(' 15 \n');
        });

        test('TYPE with trailing comments', async () => {
            const src = [
                "TYPE MyType",
                "  x AS INTEGER   'x coordinate",
                "  y AS INTEGER   'y coordinate",
                "END TYPE",
                "DIM p AS MyType",
                "p.x = 10",
                "p.y = 20",
                "PRINT p.x + p.y",
            ].join('\n');
            const result = await runProgram(src);
            expect(result).toBe(' 30 \n');
        });

        test('POKE statement (no-op)', async () => {
            const result = await runProgram('POKE 1047, &H0\nPRINT "ok"');
            expect(result).toBe('ok\n');
        });

        test('DEF SEG statement (no-op)', async () => {
            const result = await runProgram('DEF SEG = 0\nDEF SEG\nPRINT "ok"');
            expect(result).toBe('ok\n');
        });

        test('NIBBLES.BAS parses without error', () => {
            const fs = require('fs');
            const Parser = require('../../src/language/Parser').default;
            const src = fs.readFileSync('programs/NIBBLES.BAS', 'utf8');
            const parser = new Parser(src);
            const module = parser.parse();
            expect(module.statements.length).toBeGreaterThan(0);
        });

        test('DIM SHARED with multiple variables', async () => {
            const src = [
                'DIM SHARED x, arr(5)',
                'x = 42',
                'arr(2) = 99',
                'PRINT x; arr(2)',
            ].join('\n');
            const result = await runProgram(src);
            expect(result).toBe(' 42  99 \n');
        });

        test('RESTORE label resets DATA pointer', async () => {
            const src = [
                'DATA 1, 2, 3',
                'myData:',
                'DATA 10, 20, 30',
                'READ a, b, c',
                'RESTORE myData',
                'READ x, y, z',
                'PRINT x; y; z',
            ].join('\n');
            const result = await runProgram(src);
            expect(result).toBe(' 10  20  30 \n');
        });

        test('GORILLA.BAS parses without error', () => {
            const fs = require('fs');
            const Parser = require('../../src/language/Parser').default;
            const src = fs.readFileSync('programs/GORILLA.BAS', 'utf8');
            const parser = new Parser(src);
            const module = parser.parse();
            expect(module.statements.length).toBeGreaterThan(0);
            expect(module.subRoutines.length).toBeGreaterThan(0);
        });

        test('REMLINE.BAS parses without error', () => {
            const fs = require('fs');
            const Parser = require('../../src/language/Parser').default;
            const src = fs.readFileSync('programs/REMLINE.BAS', 'utf8');
            const parser = new Parser(src);
            const module = parser.parse();
            expect(module.statements.length).toBeGreaterThan(0);
        });
    });

    describe('Edge cases', () => {
        test('multi-dimensional array', async () => {
            const src = [
                'DIM grid(3, 3)',
                'grid(1, 2) = 42',
                'grid(2, 1) = 99',
                'PRINT grid(1, 2); grid(2, 1); grid(0, 0)',
            ].join('\n');
            const result = await runProgram(src);
            expect(result).toBe(' 42  99  0 \n');
        });

        test('nested GOSUB/RETURN', async () => {
            const src = [
                'GOSUB outer',
                'PRINT "done"',
                'END',
                'outer:',
                '  GOSUB inner',
                '  PRINT "outer"',
                'RETURN',
                'inner:',
                '  PRINT "inner"',
                'RETURN',
            ].join('\n');
            const result = await runProgram(src);
            expect(result).toBe('inner\nouter\ndone\n');
        });

        test('string comparison', async () => {
            const src = [
                'a$ = "apple"',
                'b$ = "banana"',
                'IF a$ < b$ THEN PRINT "a < b" ELSE PRINT "a >= b"',
            ].join('\n');
            const result = await runProgram(src);
            expect(result).toBe('a < b\n');
        });

        test('nested IF inside FOR inside SUB', async () => {
            const src = [
                'CALL CountEvens(1, 10)',
                'SUB CountEvens(lo, hi)',
                '  count = 0',
                '  FOR i = lo TO hi',
                '    IF i MOD 2 = 0 THEN count = count + 1',
                '  NEXT',
                '  PRINT count',
                'END SUB',
            ].join('\n');
            const result = await runProgram(src);
            expect(result).toBe(' 5 \n');
        });

        test('PRINT with TAB', async () => {
            const result = await runProgram('PRINT TAB(10); "hello"');
            expect(result).toContain('hello');
        });

        test('PRINT with SPC', async () => {
            const result = await runProgram('PRINT "a"; SPC(5); "b"');
            expect(result).toBe('a     b\n');
        });

        test('INSTR function', async () => {
            const result = await runProgram('PRINT INSTR("hello world", "world")');
            expect(result).toBe(' 7 \n');
        });

        test('STRING$ function', async () => {
            const result = await runProgram('PRINT STRING$(5, "*")');
            expect(result).toBe('*****\n');
        });

        test('EXIT FOR', async () => {
            const src = [
                'FOR i = 1 TO 100',
                '  IF i = 5 THEN EXIT FOR',
                'NEXT',
                'PRINT i',
            ].join('\n');
            const result = await runProgram(src);
            expect(result).toBe(' 5 \n');
        });

        test('DO LOOP with EXIT DO', async () => {
            const src = [
                'x = 0',
                'DO',
                '  x = x + 1',
                '  IF x = 3 THEN EXIT DO',
                'LOOP',
                'PRINT x',
            ].join('\n');
            const result = await runProgram(src);
            expect(result).toBe(' 3 \n');
        });

        test('UBOUND with dimensions', async () => {
            const result = await runProgram('DIM a(5, 10)\nPRINT UBOUND(a, 1); UBOUND(a, 2)');
            expect(result).toBe(' 5  10 \n');
        });

        test('multiple statements on one line with colon', async () => {
            const result = await runProgram('x = 1 : y = 2 : PRINT x + y');
            expect(result).toBe(' 3 \n');
        });

        test('DATA in SUB body', async () => {
            const src = [
                'CALL LoadData',
                'SUB LoadData',
                '  DATA 10, 20, 30',
                '  READ a, b, c',
                '  PRINT a + b + c',
                'END SUB',
            ].join('\n');
            const result = await runProgram(src);
            expect(result).toBe(' 60 \n');
        });

        test('FUNCTION returning string', async () => {
            const src = [
                'PRINT Greet$("World")',
                'FUNCTION Greet$(name$)',
                '  Greet$ = "Hello, " + name$ + "!"',
                'END FUNCTION',
            ].join('\n');
            const result = await runProgram(src);
            expect(result).toBe('Hello, World!\n');
        });
    });

    describe('CSRLIN and POS', () => {
        test('CSRLIN returns cursor row after LOCATE', async () => {
            const result = await runProgram('LOCATE 5, 10\nPRINT CSRLIN');
            expect(result).toBe(' 5 \n');
        });

        test('POS returns cursor column after LOCATE', async () => {
            const result = await runProgram('LOCATE 5, 10\nPRINT POS(0)');
            expect(result).toBe(' 10 \n');
        });

        test('cursor tracks PRINT newlines', async () => {
            const result = await runProgram([
                'PRINT "line1"',
                'PRINT "line2"',
                'PRINT CSRLIN',
            ].join('\n'));
            expect(result).toBe('line1\nline2\n 3 \n');
        });

        test('CLS resets cursor position', async () => {
            const result = await runProgram([
                'PRINT "hello"',
                'CLS',
                'PRINT CSRLIN; POS(0)',
            ].join('\n'));
            expect(result).toBe(' 1  1 \n');
        });
    });

    describe('ERROR statement', () => {
        test('ERROR raises runtime error with given code', async () => {
            const result = await runProgram([
                'ON ERROR GOTO handler',
                'ERROR 53',
                'END',
                'handler:',
                'PRINT "Error"; ERR',
                'RESUME NEXT',
            ].join('\n'));
            expect(result).toBe('Error 53 \n');
        });
    });

    describe('SCREEN() function', () => {
        test('SCREEN function returns 32 (space) as stub', async () => {
            const result = await runProgram('PRINT SCREEN(1, 1)');
            expect(result).toBe(' 32 \n');
        });
    });

    describe('NAME statement', () => {
        test('NAME renames a virtual file', async () => {
            const io = new TestIO();
            const jbasic = new JBasic(io);
            jbasic.setVirtualFile('OLD.TXT', 'hello');
            const result = await jbasic.run([
                'NAME "OLD.TXT" AS "NEW.TXT"',
                'OPEN "NEW.TXT" FOR INPUT AS #1',
                'LINE INPUT #1, a$',
                'CLOSE #1',
                'PRINT a$',
            ].join('\n'));
            expect(result.hasErrors).toBe(false);
            expect(io.output).toBe('hello\n');
        });
    });

    describe('DRAW statement', () => {
        test('DRAW produces line calls for cardinal directions', async () => {
            const io = new TestIO();
            const jbasic = new JBasic(io);
            await jbasic.run('DRAW "U10R10D10L10"');
            const lineCalls = io.graphicsCalls.filter(c => c.cmd === 'line');
            expect(lineCalls.length).toBe(4);
        });

        test('DRAW C command changes color', async () => {
            const io = new TestIO();
            const jbasic = new JBasic(io);
            await jbasic.run('DRAW "C4R10"');
            const lineCalls = io.graphicsCalls.filter(c => c.cmd === 'line');
            expect(lineCalls.length).toBe(1);
            expect(lineCalls[0].args[4]).toBe(4); // color
        });

        test('DRAW B prefix suppresses drawing', async () => {
            const io = new TestIO();
            const jbasic = new JBasic(io);
            await jbasic.run('DRAW "BR10"');
            const lineCalls = io.graphicsCalls.filter(c => c.cmd === 'line');
            expect(lineCalls.length).toBe(0);
        });
    });

    describe('KILL statement', () => {
        test('KILL deletes a virtual file', async () => {
            const io = new TestIO();
            const jbasic = new JBasic(io);
            jbasic.setVirtualFile('TEST.TXT', 'content');
            const result = await jbasic.run('KILL "TEST.TXT"');
            expect(result.hasErrors).toBe(false);
            expect(jbasic.getVirtualFile('TEST.TXT')).toBeUndefined();
        });

        test('KILL non-existent file raises error', async () => {
            const io = new TestIO();
            const jbasic = new JBasic(io);
            const result = await jbasic.run('KILL "NOPE.TXT"');
            expect(result.hasErrors).toBe(true);
        });
    });

    describe('OPTION BASE', () => {
        test('OPTION BASE 1 makes arrays 1-based', async () => {
            const result = await runProgram([
                'OPTION BASE 1',
                'DIM a(5)',
                'a(1) = 10',
                'a(5) = 50',
                'PRINT a(1); a(5)',
            ].join('\n'));
            expect(result).toBe(' 10  50 \n');
        });

        test('LBOUND returns OPTION BASE value', async () => {
            const result = await runProgram([
                'OPTION BASE 1',
                'DIM a(5)',
                'PRINT LBOUND(a)',
            ].join('\n'));
            expect(result).toBe(' 1 \n');
        });
    });

    describe('LPRINT statement', () => {
        test('LPRINT outputs like PRINT', async () => {
            const result = await runProgram('LPRINT "hello"');
            expect(result).toBe('hello\n');
        });
    });

    describe('Compatibility builtins', () => {
        test('COMMAND$ returns empty string', async () => {
            const result = await runProgram('PRINT LEN(COMMAND$)');
            expect(result).toBe(' 0 \n');
        });

        test('FRE returns a number', async () => {
            const result = await runProgram('PRINT FRE(0) > 0');
            expect(result).toBe('-1 \n');
        });

        test('SEEK returns file position', async () => {
            const io = new TestIO();
            const jbasic = new JBasic(io);
            jbasic.setVirtualFile('DATA.TXT', 'line1\nline2');
            const result = await jbasic.run([
                'OPEN "DATA.TXT" FOR INPUT AS #1',
                'LINE INPUT #1, a$',
                'PRINT SEEK(1)',
                'CLOSE #1',
            ].join('\n'));
            expect(result.hasErrors).toBe(false);
            expect(io.output).toBe(' 2 \n');
        });
    });

    // ─────────────────────────────────────────────────
    // NEW: Zero-coverage features
    // ─────────────────────────────────────────────────

    describe('Math functions (extended)', () => {
        test('FIX truncates toward zero (positive)', async () => {
            const output = await runProgram('PRINT FIX(3.7)');
            expect(output).toBe(' 3 \n');
        });

        test('FIX truncates toward zero (negative)', async () => {
            const output = await runProgram('PRINT FIX(-3.7)');
            expect(output).toBe('-3 \n');
        });

        test('INT floors (negative differs from FIX)', async () => {
            const output = await runProgram('PRINT INT(-3.7)');
            expect(output).toBe('-4 \n');
        });

        test('LOG natural logarithm', async () => {
            const output = await runProgram('PRINT INT(LOG(1) * 1000)');
            expect(output).toBe(' 0 \n');
        });

        test('EXP exponential', async () => {
            const output = await runProgram('PRINT INT(EXP(1) * 100)');
            expect(output).toBe(' 271 \n');
        });

        test('EXP and LOG are inverses', async () => {
            const output = await runProgram('PRINT INT(EXP(LOG(5)))');
            expect(output).toBe(' 5 \n');
        });

        test('ATN arctangent', async () => {
            // ATN(1) = pi/4 ≈ 0.7854
            const output = await runProgram('PRINT INT(ATN(1) * 10000)');
            expect(output).toBe(' 7853 \n');
        });

        test('CINT rounds to nearest integer', async () => {
            const output = await runProgram('PRINT CINT(3.7); CINT(3.2)');
            expect(output).toBe(' 4  3 \n');
        });

        test('CLNG converts to long integer', async () => {
            const output = await runProgram('PRINT CLNG(3.7)');
            expect(output).toBe(' 4 \n');
        });

        test('CSNG converts to single', async () => {
            const output = await runProgram('PRINT CSNG(3.14)');
            expect(output).toContain('3.14');
        });

        test('CDBL converts to double', async () => {
            const output = await runProgram('PRINT CDBL(42)');
            expect(output).toBe(' 42 \n');
        });

        test('COS function', async () => {
            const output = await runProgram('PRINT INT(COS(0) * 100)');
            expect(output).toBe(' 100 \n');
        });

        test('SIN function', async () => {
            // SIN(pi/2) ≈ 1
            const output = await runProgram('pi = ATN(1) * 4\nPRINT INT(SIN(pi / 2) * 100)');
            expect(output).toBe(' 100 \n');
        });

        test('TAN function', async () => {
            // TAN(0) = 0
            const output = await runProgram('PRINT TAN(0)');
            expect(output).toBe(' 0 \n');
        });
    });

    describe('String functions (extended)', () => {
        test('LCASE$ converts to lowercase', async () => {
            const output = await runProgram('PRINT LCASE$("HELLO World")');
            expect(output).toBe('hello world\n');
        });

        test('LTRIM$ trims leading spaces', async () => {
            const output = await runProgram('PRINT LTRIM$("   hello")');
            expect(output).toBe('hello\n');
        });

        test('RTRIM$ trims trailing spaces', async () => {
            const output = await runProgram('PRINT RTRIM$("hello   ") + "!"');
            expect(output).toBe('hello!\n');
        });

        test('STRING$ repeats character', async () => {
            const output = await runProgram('PRINT STRING$(5, "*")');
            expect(output).toBe('*****\n');
        });

        test('STRING$ with character code', async () => {
            const output = await runProgram('PRINT STRING$(3, 65)');
            expect(output).toBe('AAA\n');
        });

        test('SPACE$ creates spaces', async () => {
            const output = await runProgram('PRINT "A" + SPACE$(3) + "B"');
            expect(output).toBe('A   B\n');
        });

        test('HEX$ converts to hex string', async () => {
            const output = await runProgram('PRINT HEX$(255)');
            expect(output).toBe('FF\n');
        });

        test('OCT$ converts to octal string', async () => {
            const output = await runProgram('PRINT OCT$(8)');
            expect(output).toBe('10\n');
        });

        test('INSTR with start position', async () => {
            const output = await runProgram('PRINT INSTR(5, "hello hello", "hello")');
            expect(output).toBe(' 7 \n');
        });

        test('INSTR returns 0 when not found', async () => {
            const output = await runProgram('PRINT INSTR("hello", "xyz")');
            expect(output).toBe(' 0 \n');
        });

        test('VAL with decimal', async () => {
            const output = await runProgram('PRINT VAL("3.14")');
            expect(output).toBe(' 3.14 \n');
        });

        test('VAL with non-numeric returns 0', async () => {
            const output = await runProgram('PRINT VAL("abc")');
            expect(output).toBe(' 0 \n');
        });

        test('VAL with leading spaces', async () => {
            const output = await runProgram('PRINT VAL("  42  ")');
            expect(output).toBe(' 42 \n');
        });

        test('LEFT$ with n > length returns whole string', async () => {
            const output = await runProgram('PRINT LEFT$("Hi", 10)');
            expect(output).toBe('Hi\n');
        });

        test('RIGHT$ with n > length returns whole string', async () => {
            const output = await runProgram('PRINT RIGHT$("Hi", 10)');
            expect(output).toBe('Hi\n');
        });

        test('MID$ without length returns rest of string', async () => {
            const output = await runProgram('PRINT MID$("Hello World", 7)');
            expect(output).toBe('World\n');
        });
    });

    describe('Bitwise operations', () => {
        test('AND with positive numbers', async () => {
            const output = await runProgram('PRINT 15 AND 3');
            expect(output).toBe(' 3 \n');
        });

        test('AND with zero', async () => {
            const output = await runProgram('PRINT 5 AND 0');
            expect(output).toBe(' 0 \n');
        });

        test('OR operation', async () => {
            const output = await runProgram('PRINT 5 OR 3');
            expect(output).toBe(' 7 \n');
        });

        test('OR with zero', async () => {
            const output = await runProgram('PRINT 5 OR 0');
            expect(output).toBe(' 5 \n');
        });

        test('XOR operation', async () => {
            const output = await runProgram('PRINT 5 XOR 3');
            expect(output).toBe(' 6 \n');
        });

        test('XOR with same value gives zero', async () => {
            const output = await runProgram('PRINT 42 XOR 42');
            expect(output).toBe(' 0 \n');
        });

        test('NOT of -1 is 0', async () => {
            const output = await runProgram('PRINT NOT -1');
            expect(output).toBe(' 0 \n');
        });

        test('NOT of positive number is bitwise complement', async () => {
            // QBasic NOT is bitwise: NOT 5 = ~5 = -6
            const output = await runProgram('PRINT NOT 5');
            expect(output).toBe('-6 \n');
        });

        test('NOT in IF condition with comparison', async () => {
            // NOT applied to comparison result: (a$ = "b") returns 0, NOT 0 = -1 (truthy)
            const output = await runProgram('a$ = "hello"\nIF NOT a$ = "world" THEN PRINT "diff"');
            expect(output).toBe('diff\n');
        });

        test('EQV bitwise equivalence', async () => {
            // EQV = NOT (A XOR B) = XNOR
            // 5 EQV 3: ~(0101 ^ 0011) = ~0110 = ...11111001 = -7
            const output = await runProgram('PRINT 5 EQV 3');
            expect(output).toBe('-7 \n');
        });

        test('EQV same values gives -1', async () => {
            // A EQV A = NOT (A XOR A) = NOT 0 = -1
            const output = await runProgram('PRINT 42 EQV 42');
            expect(output).toBe('-1 \n');
        });

        test('IMP bitwise implication', async () => {
            // IMP = (NOT A) OR B
            // 5 IMP 3: (~0101) | 0011 = ...11111010 | 0011 = ...11111011 = -5
            const output = await runProgram('PRINT 5 IMP 3');
            expect(output).toBe('-5 \n');
        });

        test('IMP with 0 returns NOT of left', async () => {
            // 0 IMP 0 = (NOT 0) OR 0 = -1
            const output = await runProgram('PRINT 0 IMP 0');
            expect(output).toBe('-1 \n');
        });
    });

    describe('Arithmetic edge cases', () => {
        test('division by zero throws error', async () => {
            await expect(runProgram('PRINT 1 / 0')).rejects.toThrow();
        });

        test('integer division by zero throws error', async () => {
            await expect(runProgram('PRINT 1 \\ 0')).rejects.toThrow();
        });

        test('MOD by zero throws error', async () => {
            await expect(runProgram('PRINT 10 MOD 0')).rejects.toThrow();
        });

        test('negative exponent', async () => {
            const output = await runProgram('PRINT 2 ^ -2');
            expect(output).toBe(' 0.25 \n');
        });

        test('zero to the power of zero', async () => {
            const output = await runProgram('PRINT 0 ^ 0');
            expect(output).toBe(' 1 \n');
        });

        test('fractional exponent', async () => {
            const output = await runProgram('PRINT 4 ^ .5');
            expect(output).toBe(' 2 \n');
        });

        test('negative MOD', async () => {
            const output = await runProgram('PRINT -10 MOD 3');
            expect(output).toBe('-1 \n');
        });

        test('unary negation', async () => {
            const output = await runProgram('x = 5\nPRINT -x');
            expect(output).toBe('-5 \n');
        });
    });

    describe('FOR loop edge cases', () => {
        test('negative STEP', async () => {
            const output = await runProgram([
                'FOR i = 5 TO 1 STEP -2',
                '  PRINT i;',
                'NEXT',
            ].join('\n'));
            expect(output).toBe(' 5  3  1 ');
        });

        test('STEP larger than range executes once', async () => {
            const output = await runProgram([
                'FOR i = 1 TO 1 STEP 5',
                '  PRINT i',
                'NEXT',
            ].join('\n'));
            expect(output).toBe(' 1 \n');
        });

        test('loop does not execute when start > end with positive step', async () => {
            const output = await runProgram([
                'FOR i = 10 TO 1',
                '  PRINT "bad"',
                'NEXT',
                'PRINT "done"',
            ].join('\n'));
            expect(output).toBe('done\n');
        });

        test('fractional STEP', async () => {
            const output = await runProgram([
                'c = 0',
                'FOR i = 0 TO 1 STEP .5',
                '  c = c + 1',
                'NEXT',
                'PRINT c',
            ].join('\n'));
            expect(output).toBe(' 3 \n');
        });
    });

    describe('SELECT CASE edge cases', () => {
        test('no matching case without CASE ELSE', async () => {
            const output = await runProgram([
                'x = 99',
                'SELECT CASE x',
                'CASE 1',
                '  PRINT "one"',
                'CASE 2',
                '  PRINT "two"',
                'END SELECT',
                'PRINT "done"',
            ].join('\n'));
            expect(output).toBe('done\n');
        });

        test('IS with various operators', async () => {
            const output = await runProgram([
                'x = 5',
                'SELECT CASE x',
                'CASE IS <= 3',
                '  PRINT "low"',
                'CASE IS > 10',
                '  PRINT "high"',
                'CASE ELSE',
                '  PRINT "mid"',
                'END SELECT',
            ].join('\n'));
            expect(output).toBe('mid\n');
        });

        test('multiple values in one CASE', async () => {
            const output = await runProgram([
                'x = 3',
                'SELECT CASE x',
                'CASE 1, 2, 3',
                '  PRINT "found"',
                'CASE ELSE',
                '  PRINT "not found"',
                'END SELECT',
            ].join('\n'));
            expect(output).toBe('found\n');
        });
    });

    describe('Error handling edge cases', () => {
        test('RESUME NEXT skips past error line', async () => {
            const output = await runProgram([
                'ON ERROR GOTO handler',
                'PRINT 1 / 0',
                'PRINT "after"',
                'END',
                'handler:',
                'RESUME NEXT',
            ].join('\n'));
            expect(output).toBe('after\n');
        });

        test('ERR returns error code', async () => {
            const output = await runProgram([
                'ON ERROR GOTO handler',
                'ERROR 53',
                'END',
                'handler:',
                'PRINT ERR',
                'RESUME NEXT',
            ].join('\n'));
            expect(output).toContain('53');
        });

        test('ERL returns error line', async () => {
            const output = await runProgram([
                'ON ERROR GOTO handler',
                'x = 1',
                'y = 1 / 0',
                'END',
                'handler:',
                'PRINT ERL',
                'RESUME NEXT',
            ].join('\n'));
            // ERL should be the line with the error (line 3)
            expect(output).toContain('3');
        });
    });

    describe('Variable scoping edge cases', () => {
        test('SHARED in FUNCTION', async () => {
            const output = await runProgram([
                'x = 100',
                'PRINT GetX()',
                '',
                'FUNCTION GetX()',
                '  SHARED x',
                '  GetX = x',
                'END FUNCTION',
            ].join('\n'));
            expect(output).toBe(' 100 \n');
        });

        test('STATIC persists across calls', async () => {
            const output = await runProgram([
                'Counter',
                'Counter',
                'Counter',
                '',
                'SUB Counter',
                '  STATIC n',
                '  n = n + 1',
                '  PRINT n',
                'END SUB',
            ].join('\n'));
            expect(output).toBe(' 1 \n 2 \n 3 \n');
        });

        test('EXIT SUB returns early', async () => {
            const output = await runProgram([
                'Test 1',
                'Test 0',
                '',
                'SUB Test(flag)',
                '  IF flag = 0 THEN EXIT SUB',
                '  PRINT "executed"',
                'END SUB',
            ].join('\n'));
            expect(output).toBe('executed\n');
        });

        test('EXIT FUNCTION returns early', async () => {
            const output = await runProgram([
                'PRINT SafeDiv(10, 2)',
                'PRINT SafeDiv(10, 0)',
                '',
                'FUNCTION SafeDiv(a, b)',
                '  IF b = 0 THEN',
                '    SafeDiv = -1',
                '    EXIT FUNCTION',
                '  END IF',
                '  SafeDiv = a / b',
                'END FUNCTION',
            ].join('\n'));
            expect(output).toBe(' 5 \n-1 \n');
        });
    });

    describe('Array edge cases', () => {
        test('3D array', async () => {
            const output = await runProgram([
                'DIM a(2, 2, 2)',
                'a(1, 1, 1) = 42',
                'PRINT a(1, 1, 1)',
                'PRINT a(0, 0, 0)',
            ].join('\n'));
            expect(output).toBe(' 42 \n 0 \n');
        });

        test('UBOUND returns upper bound', async () => {
            const output = await runProgram([
                'DIM a(10)',
                'PRINT UBOUND(a)',
            ].join('\n'));
            expect(output).toBe(' 10 \n');
        });

        test('UBOUND with dimension argument', async () => {
            const output = await runProgram([
                'DIM a(5, 10)',
                'PRINT UBOUND(a, 1); UBOUND(a, 2)',
            ].join('\n'));
            expect(output).toBe(' 5  10 \n');
        });

        test('DIM same array twice is an error', async () => {
            await expect(runProgram([
                'DIM a(5)',
                'DIM a(10)',
            ].join('\n'))).rejects.toThrow();
        });

        test('auto-dimension on write with large index', async () => {
            const output = await runProgram([
                'a(15) = 5',
                'PRINT a(15)',
            ].join('\n'));
            expect(output).toBe(' 5 \n');
        });

        test('auto-dimension on read with large index returns 0', async () => {
            const output = await runProgram([
                'PRINT a(15)',
            ].join('\n'));
            expect(output).toBe(' 0 \n');
        });

        test('REDIM allows re-dimensioning', async () => {
            const output = await runProgram([
                'DIM a(5)',
                'a(3) = 99',
                'REDIM a(10)',
                'PRINT a(3)',
            ].join('\n'));
            // REDIM clears the array
            expect(output).toBe(' 0 \n');
        });
    });

    describe('PRINT formatting edge cases', () => {
        test('PRINT with comma tab stops', async () => {
            const output = await runProgram('PRINT "A",\n"B"');
            // Comma should produce a tab character
            expect(output).toContain('A');
        });

        test('PRINT number includes leading space', async () => {
            const output = await runProgram('PRINT 5');
            // QBasic: positive numbers have leading space, trailing space
            expect(output).toBe(' 5 \n');
        });

        test('PRINT negative number has minus sign', async () => {
            const output = await runProgram('PRINT -5');
            expect(output).toBe('-5 \n');
        });

        test('PRINT USING with ! (first char)', async () => {
            const output = await runProgram('PRINT USING "!"; "Hello"');
            expect(output).toBe('H\n');
        });

        test('PRINT USING with \\ \\ fixed width', async () => {
            const output = await runProgram('PRINT USING "\\   \\"; "Hello World"');
            expect(output).toBe('Hello\n');
        });

        test('PRINT USING negative number', async () => {
            const output = await runProgram('PRINT USING "###.##"; -3.14');
            expect(output).toBe(' -3.14\n');
        });
    });

    describe('File I/O edge cases', () => {
        test('LOF returns file length', async () => {
            const io = new TestIO();
            const jbasic = new JBasic(io);
            jbasic.setVirtualFile('test.txt', 'Hello World');
            const result = await jbasic.run([
                'OPEN "test.txt" FOR INPUT AS #1',
                'PRINT LOF(1)',
                'CLOSE #1',
            ].join('\n'));
            expect(result.hasErrors).toBe(false);
            expect(io.output).toBe(' 11 \n');
        });

        test('FREEFILE increments after OPEN', async () => {
            const output = await runProgram([
                'PRINT FREEFILE',
                'OPEN "a.txt" FOR OUTPUT AS #1',
                'PRINT FREEFILE',
                'CLOSE #1',
            ].join('\n'));
            expect(output).toBe(' 1 \n 2 \n');
        });

        test('writing and reading back multiple lines', async () => {
            const io = new TestIO();
            const jbasic = new JBasic(io);
            const result = await jbasic.run([
                'OPEN "out.txt" FOR OUTPUT AS #1',
                'PRINT #1, "line 1"',
                'PRINT #1, "line 2"',
                'PRINT #1, "line 3"',
                'CLOSE #1',
                'OPEN "out.txt" FOR INPUT AS #2',
                'DO WHILE NOT EOF(2)',
                '  LINE INPUT #2, x$',
                '  PRINT x$',
                'LOOP',
                'CLOSE #2',
            ].join('\n'));
            expect(result.hasErrors).toBe(false);
            expect(io.output).toBe('line 1\nline 2\nline 3\n');
        });

        test('PRINT # with comma uses tab zones', async () => {
            const io = new TestIO();
            const jbasic = new JBasic(io);
            const result = await jbasic.run([
                'OPEN "out.txt" FOR OUTPUT AS #1',
                'PRINT #1, "A", "B"',
                'CLOSE #1',
                'OPEN "out.txt" FOR INPUT AS #1',
                'LINE INPUT #1, x$',
                'CLOSE #1',
                'PRINT x$',
            ].join('\n'));
            expect(result.hasErrors).toBe(false);
            // "A" at pos 0, tab to col 14 (13 spaces), then "B"
            expect(io.output).toBe('A             B\n');
        });

        test('multiple OPEN and CLOSE cycles', async () => {
            const io = new TestIO();
            const jbasic = new JBasic(io);
            const result = await jbasic.run([
                'OPEN "out.txt" FOR OUTPUT AS #1',
                'PRINT #1, "first"',
                'CLOSE #1',
                'OPEN "out.txt" FOR APPEND AS #1',
                'PRINT #1, "second"',
                'CLOSE #1',
                'OPEN "out.txt" FOR INPUT AS #1',
                'LINE INPUT #1, a$',
                'LINE INPUT #1, b$',
                'CLOSE #1',
                'PRINT a$',
                'PRINT b$',
            ].join('\n'));
            expect(result.hasErrors).toBe(false);
            expect(io.output).toBe('first\nsecond\n');
        });
    });

    describe('RESTORE statement', () => {
        test('RESTORE without label resets to beginning', async () => {
            const output = await runProgram([
                'DATA 10, 20, 30',
                'READ a, b',
                'RESTORE',
                'READ c',
                'PRINT c',
            ].join('\n'));
            expect(output).toBe(' 10 \n');
        });

        test('RESTORE with label resets to specific DATA', async () => {
            const output = await runProgram([
                'DATA 1, 2',
                'second:',
                'DATA 10, 20',
                'READ a, b',
                'RESTORE second',
                'READ c',
                'PRINT c',
            ].join('\n'));
            expect(output).toBe(' 10 \n');
        });
    });

    describe('SWAP statement', () => {
        test('SWAP exchanges two variables', async () => {
            const output = await runProgram([
                'a = 1',
                'b = 2',
                'SWAP a, b',
                'PRINT a; b',
            ].join('\n'));
            expect(output).toBe(' 2  1 \n');
        });

        test('SWAP string variables', async () => {
            const output = await runProgram([
                'a$ = "hello"',
                'b$ = "world"',
                'SWAP a$, b$',
                'PRINT a$; " "; b$',
            ].join('\n'));
            expect(output).toBe('world hello\n');
        });
    });

    describe('DO LOOP variants', () => {
        test('DO UNTIL ... LOOP', async () => {
            const output = await runProgram([
                'x = 0',
                'DO UNTIL x >= 3',
                '  x = x + 1',
                'LOOP',
                'PRINT x',
            ].join('\n'));
            expect(output).toBe(' 3 \n');
        });

        test('DO ... LOOP UNTIL (executes at least once)', async () => {
            const output = await runProgram([
                'x = 10',
                'DO',
                '  PRINT x',
                '  x = x + 1',
                'LOOP UNTIL x >= 10',
            ].join('\n'));
            // Executes once because condition checked at end
            expect(output).toBe(' 10 \n');
        });

        test('DO ... LOOP WHILE', async () => {
            const output = await runProgram([
                'x = 1',
                'DO',
                '  PRINT x;',
                '  x = x + 1',
                'LOOP WHILE x <= 3',
            ].join('\n'));
            expect(output).toBe(' 1  2  3 ');
        });

        test('EXIT DO breaks out of loop', async () => {
            const output = await runProgram([
                'DO',
                '  PRINT "once"',
                '  EXIT DO',
                '  PRINT "never"',
                'LOOP',
                'PRINT "done"',
            ].join('\n'));
            expect(output).toBe('once\ndone\n');
        });
    });

    describe('WHILE WEND', () => {
        test('basic WHILE/WEND loop', async () => {
            const output = await runProgram([
                'x = 1',
                'WHILE x <= 3',
                '  PRINT x;',
                '  x = x + 1',
                'WEND',
            ].join('\n'));
            expect(output).toBe(' 1  2  3 ');
        });

        test('WHILE false never executes', async () => {
            const output = await runProgram([
                'WHILE 0',
                '  PRINT "never"',
                'WEND',
                'PRINT "done"',
            ].join('\n'));
            expect(output).toBe('done\n');
        });
    });

    describe('GOSUB and RETURN', () => {
        test('nested GOSUB', async () => {
            const output = await runProgram([
                'GOSUB outer',
                'PRINT "done"',
                'END',
                'outer:',
                '  PRINT "outer"',
                '  GOSUB inner',
                'RETURN',
                'inner:',
                '  PRINT "inner"',
                'RETURN',
            ].join('\n'));
            expect(output).toBe('outer\ninner\ndone\n');
        });
    });

    describe('ON n GOTO/GOSUB edge cases', () => {
        test('ON GOTO with out of range value falls through', async () => {
            const output = await runProgram([
                'n = 5',
                'ON n GOTO one, two, three',
                'PRINT "fallthrough"',
                'END',
                'one: PRINT "1": END',
                'two: PRINT "2": END',
                'three: PRINT "3": END',
            ].join('\n'));
            expect(output).toBe('fallthrough\n');
        });

        test('ON GOTO with zero falls through', async () => {
            const output = await runProgram([
                'n = 0',
                'ON n GOTO one, two',
                'PRINT "fallthrough"',
                'END',
                'one: PRINT "1": END',
                'two: PRINT "2": END',
            ].join('\n'));
            expect(output).toBe('fallthrough\n');
        });
    });

    describe('Hex and octal literals', () => {
        test('&H hex literal', async () => {
            const output = await runProgram('PRINT &HFF');
            expect(output).toBe(' 255 \n');
        });

        test('&O octal literal', async () => {
            const output = await runProgram('PRINT &O77');
            expect(output).toBe(' 63 \n');
        });
    });

    describe('DATE$ and TIME$', () => {
        test('DATE$ returns a string', async () => {
            const output = await runProgram('PRINT LEN(DATE$)');
            // DATE$ should be MM-DD-YYYY = 10 chars
            expect(output).toBe(' 10 \n');
        });

        test('TIME$ returns a string', async () => {
            const output = await runProgram('PRINT LEN(TIME$)');
            // TIME$ should be HH:MM:SS = 8 chars
            expect(output).toBe(' 8 \n');
        });
    });

    describe('TIMER function', () => {
        test('TIMER returns seconds since midnight', async () => {
            const output = await runProgram([
                'IF TIMER >= 0 AND TIMER < 86400 THEN PRINT "ok"',
            ].join('\n'));
            expect(output).toBe('ok\n');
        });

        test('TIMER advances after enough statements (simulated clock)', async () => {
            // TIMER is based on statement counter, quantized to 18.2 Hz.
            // A FOR loop of 2000 iterations provides enough simulated time
            // to cross at least one tick boundary.
            const output = await runProgram([
                't1# = TIMER',
                'FOR i# = 1 TO 2000: NEXT i#',
                't2# = TIMER',
                'IF t2# > t1# THEN PRINT "ok" ELSE PRINT "same"',
            ].join('\n'));
            expect(output).toBe('ok\n');
        });
    });

    describe('Multi-statement line (colon separator)', () => {
        test('multiple statements on one line', async () => {
            const output = await runProgram('x = 1 : y = 2 : PRINT x + y');
            expect(output).toBe(' 3 \n');
        });

        test('IF THEN with colon-separated statements', async () => {
            const output = await runProgram('x = 5 : IF x > 0 THEN PRINT "a" : PRINT "b"');
            expect(output).toContain('a');
        });
    });

    describe('COMMON statement', () => {
        test('COMMON SHARED is parsed without error', async () => {
            const output = await runProgram([
                'COMMON SHARED x, y',
                'x = 10',
                'PRINT x',
            ].join('\n'));
            expect(output).toBe(' 10 \n');
        });
    });

    describe('Compatibility stubs', () => {
        test('COMMAND$ returns empty string', async () => {
            const output = await runProgram('PRINT LEN(COMMAND$)');
            expect(output).toBe(' 0 \n');
        });

        test('ENVIRON$ returns empty string', async () => {
            const output = await runProgram('PRINT LEN(ENVIRON$("PATH"))');
            expect(output).toBe(' 0 \n');
        });

        test('FRE returns a number', async () => {
            const output = await runProgram('IF FRE(0) > 0 THEN PRINT "ok"');
            expect(output).toBe('ok\n');
        });

        test('PEEK returns 0', async () => {
            const output = await runProgram('PRINT PEEK(0)');
            expect(output).toBe(' 0 \n');
        });

        test('SADD returns 0', async () => {
            const output = await runProgram('a$ = "hi"\nPRINT SADD(a$)');
            expect(output).toBe(' 0 \n');
        });

        test('VARPTR returns 0', async () => {
            const output = await runProgram('x = 5\nPRINT VARPTR(x)');
            expect(output).toBe(' 0 \n');
        });
    });

    describe('? shorthand for PRINT', () => {
        test('? prints expression', async () => {
            const output = await runProgram('? 42');
            expect(output).toBe(' 42 \n');
        });

        test('? with string', async () => {
            const output = await runProgram('? "hello"');
            expect(output).toBe('hello\n');
        });

        test('? inside IF block', async () => {
            const output = await runProgram('IF 1 THEN\n? "yes"\nEND IF');
            expect(output).toBe('yes\n');
        });
    });

    describe('DEF FN edge cases', () => {
        test('DEF FN with expression', async () => {
            const output = await runProgram([
                'DEF FNDouble(x) = x * 2',
                'PRINT FNDouble(21)',
            ].join('\n'));
            expect(output).toBe(' 42 \n');
        });

        test('DEF FN with multiple calls', async () => {
            const output = await runProgram([
                'DEF FNSquare(x) = x * x',
                'PRINT FNSquare(3); FNSquare(4); FNSquare(5)',
            ].join('\n'));
            expect(output).toBe(' 9  16  25 \n');
        });
    });

    describe('TYPE edge cases', () => {
        test('TYPE array access with index', async () => {
            const output = await runProgram([
                'TYPE Point',
                '  x AS INTEGER',
                '  y AS INTEGER',
                'END TYPE',
                'DIM p(3) AS Point',
                'p(1).x = 10',
                'p(1).y = 20',
                'PRINT p(1).x; p(1).y',
            ].join('\n'));
            expect(output).toBe(' 10  20 \n');
        });

        test('TYPE array DIM creates compound field arrays', async () => {
            const output = await runProgram([
                'TYPE P',
                '  x AS INTEGER',
                '  y AS INTEGER',
                'END TYPE',
                'DIM a(5) AS P',
                'a(3).x = 42',
                'a(3).y = 99',
                'PRINT a(3).x',
                'PRINT a(3).y',
                'PRINT a(0).x',
            ].join('\n'));
            expect(output).toBe(' 42 \n 99 \n 0 \n');
        });

        test('TYPE array DIM with TO bounds', async () => {
            const output = await runProgram([
                'TYPE XYPoint',
                '  XCoor AS INTEGER',
                '  YCoor AS INTEGER',
                'END TYPE',
                'DIM BCoor(0 TO 30) AS XYPoint',
                'BCoor(15).XCoor = 100',
                'BCoor(15).YCoor = 200',
                'PRINT BCoor(15).XCoor; BCoor(15).YCoor',
            ].join('\n'));
            expect(output).toBe(' 100  200 \n');
        });

        test('TYPE default values', async () => {
            const output = await runProgram([
                'TYPE Info',
                '  value AS INTEGER',
                '  name AS STRING',
                'END TYPE',
                'DIM i AS Info',
                'PRINT i.value',
                'PRINT LEN(i.name)',
            ].join('\n'));
            expect(output).toBe(' 0 \n 0 \n');
        });
    });

    describe('OPTION BASE edge cases', () => {
        test('OPTION BASE 0 is default', async () => {
            const output = await runProgram([
                'DIM a(5)',
                'a(0) = 42',
                'PRINT a(0)',
            ].join('\n'));
            expect(output).toBe(' 42 \n');
        });

        test('LBOUND reflects OPTION BASE', async () => {
            const output = await runProgram([
                'OPTION BASE 1',
                'DIM a(5)',
                'PRINT LBOUND(a)',
            ].join('\n'));
            expect(output).toBe(' 1 \n');
        });

        test('DIM with TO bounds stores actual lower and upper', async () => {
            const output = await runProgram([
                'DIM a(5 TO 10)',
                'PRINT LBOUND(a); UBOUND(a)',
            ].join('\n'));
            expect(output).toBe(' 5  10 \n');
        });

        test('DIM with TO bounds allows access within range', async () => {
            const output = await runProgram([
                'DIM a(5 TO 10)',
                'a(5) = 100',
                'a(10) = 200',
                'PRINT a(5); a(10)',
            ].join('\n'));
            expect(output).toBe(' 100  200 \n');
        });

        test('DIM with TO bounds rejects out-of-range access', async () => {
            await expect(runProgram([
                'DIM a(5 TO 10)',
                'a(4) = 1',
            ].join('\n'))).rejects.toThrow('Subscript out of range');
        });
    });

    describe('String comparison', () => {
        test('string equality', async () => {
            const output = await runProgram([
                'IF "hello" = "hello" THEN PRINT "match"',
            ].join('\n'));
            expect(output).toBe('match\n');
        });

        test('string inequality', async () => {
            const output = await runProgram([
                'IF "a" < "b" THEN PRINT "less"',
            ].join('\n'));
            expect(output).toBe('less\n');
        });

        test('string greater than', async () => {
            const output = await runProgram([
                'IF "z" > "a" THEN PRINT "greater"',
            ].join('\n'));
            expect(output).toBe('greater\n');
        });
    });

    describe('SLEEP command', () => {
        test('SLEEP 0 returns immediately', async () => {
            const output = await runProgram([
                'SLEEP 0',
                'PRINT "done"',
            ].join('\n'));
            expect(output).toBe('done\n');
        });
    });

    describe('Classic QBasic programs', () => {
        test('GORILLA.BAS parses and initializes', async () => {
            const fs = require('fs');
            const Parser = require('../../src/language/Parser').default;
            const source = fs.readFileSync(require('path').join(__dirname, '../../programs/GORILLA.BAS'), 'utf-8');
            // Verify it parses without error
            const parser = new Parser(source);
            const module = parser.parse();
            expect(module.statements.length).toBeGreaterThan(0);
            expect(module.subRoutines.length).toBeGreaterThan(10);
        });

        test('GORILLA-style TYPE array pattern works', async () => {
            const output = await runProgram([
                'TYPE XYPoint',
                '  XCoor AS INTEGER',
                '  YCoor AS INTEGER',
                'END TYPE',
                'DIM BCoor(0 TO 30) AS XYPoint',
                'DIM GWidth AS INTEGER',
                'GWidth = 640',
                '',
                'SUB SetCoords (n AS INTEGER)',
                '  SHARED BCoor() AS XYPoint',
                '  SHARED GWidth AS INTEGER',
                '  FOR i = 0 TO n',
                '    BCoor(i).XCoor = i * 10',
                '    BCoor(i).YCoor = i * 20',
                '  NEXT i',
                'END SUB',
                '',
                'CALL SetCoords(5)',
                'PRINT BCoor(3).XCoor; BCoor(3).YCoor',
                'PRINT BCoor(5).XCoor; BCoor(5).YCoor',
            ].join('\n'));
            expect(output).toBe(' 30  60 \n 50  100 \n');
        });

        test('TYPE array passed as SUB parameter (GORILLA CALL pattern)', async () => {
            const output = await runProgram([
                'TYPE XYPoint',
                '  XCoor AS INTEGER',
                '  YCoor AS INTEGER',
                'END TYPE',
                'DIM BCoor(0 TO 10) AS XYPoint',
                '',
                'SUB FillCoords (arr() AS XYPoint)',
                '  arr(1).XCoor = 100',
                '  arr(1).YCoor = 200',
                '  arr(2).XCoor = 300',
                '  arr(2).YCoor = 400',
                'END SUB',
                '',
                'CALL FillCoords(BCoor())',
                'PRINT BCoor(1).XCoor; BCoor(1).YCoor',
                'PRINT BCoor(2).XCoor; BCoor(2).YCoor',
            ].join('\n'));
            expect(output).toBe(' 100  200 \n 300  400 \n');
        });

        test('DIM SHARED at module level is accessible and writable from SUBs', async () => {
            const output = await runProgram([
                'DIM SHARED LastBuilding',
                'DIM SHARED GWidth AS INTEGER',
                'LastBuilding = 0',
                'GWidth = 640',
                '',
                'SUB UpdateGlobals',
                '  LastBuilding = 15',
                '  GWidth = 320',
                'END SUB',
                '',
                'CALL UpdateGlobals',
                'PRINT LastBuilding; GWidth',
            ].join('\n'));
            expect(output).toBe(' 15  320 \n');
        });

        test('DEF FN with custom names works (GORILLA pattern)', async () => {
            const output = await runProgram([
                'RANDOMIZE 42',
                'DEF FnRan(Range) = INT(RND * Range) + 1',
                'PRINT FnRan(10)',
                'PRINT FnRan(100)',
            ].join('\n'));
            // Just check it runs without error and produces numeric output
            const lines = output.trim().split('\n');
            expect(lines.length).toBe(2);
            expect(Number(lines[0].trim())).not.toBeNaN();
            expect(Number(lines[1].trim())).not.toBeNaN();
        });

        test('NIBBLES.BAS parses and initializes', async () => {
            const fs = require('fs');
            const Parser = require('../../src/language/Parser').default;
            const source = fs.readFileSync(require('path').join(__dirname, '../../programs/NIBBLES.BAS'), 'utf-8');
            const parser = new Parser(source);
            const module = parser.parse();
            expect(module.statements.length).toBeGreaterThan(0);
            expect(module.subRoutines.length).toBeGreaterThan(5);
        });
    });

    describe('Binary conversion functions', () => {
        test('CVI/MKI$ roundtrip', async () => {
            const output = await runProgram('PRINT CVI(MKI$(12345))');
            expect(output).toBe(' 12345 \n');
        });

        test('CVI/MKI$ negative roundtrip', async () => {
            const output = await runProgram('PRINT CVI(MKI$(-1))');
            expect(output).toBe('-1 \n');
        });

        test('CVL/MKL$ roundtrip', async () => {
            const output = await runProgram('PRINT CVL(MKL$(123456))');
            expect(output).toBe(' 123456 \n');
        });

        test('CVS/MKS$ roundtrip', async () => {
            const output = await runProgram('PRINT CVS(MKS$(3.14))');
            // Single precision: approximate
            expect(Number(output.trim())).toBeCloseTo(3.14, 2);
        });

        test('CVD/MKD$ roundtrip', async () => {
            const output = await runProgram('PRINT CVD(MKD$(3.14159265358979))');
            expect(Number(output.trim())).toBeCloseTo(3.14159265358979, 10);
        });
    });

    describe('RANDOM file I/O', () => {
        test('OPEN FOR RANDOM with FIELD, PUT, GET roundtrip', async () => {
            const output = await runProgram([
                'OPEN "test.dat" FOR RANDOM AS #1 LEN = 30',
                'FIELD #1, 20 AS Name$, 10 AS Phone$',
                'LSET Name$ = "John Doe"',
                'LSET Phone$ = "555-1234"',
                'PUT #1, 1',
                'LSET Name$ = "Jane Smith"',
                'LSET Phone$ = "555-5678"',
                'PUT #1, 2',
                'GET #1, 1',
                'PRINT RTRIM$(Name$)',
                'PRINT RTRIM$(Phone$)',
                'GET #1, 2',
                'PRINT RTRIM$(Name$)',
                'CLOSE #1',
            ].join('\n'));
            expect(output).toBe('John Doe\n555-1234\nJane Smith\n');
        });

        test('LOF returns file size for RANDOM mode', async () => {
            const output = await runProgram([
                'OPEN "test.dat" FOR RANDOM AS #1 LEN = 10',
                'FIELD #1, 10 AS Data$',
                'LSET Data$ = "Hello"',
                'PUT #1, 1',
                'PRINT LOF(1)',
                'CLOSE #1',
            ].join('\n'));
            expect(output).toBe(' 10 \n');
        });
    });

    describe('LSET and RSET', () => {
        test('LSET left-justifies in field', async () => {
            const output = await runProgram([
                'OPEN "t.dat" FOR RANDOM AS #1 LEN = 10',
                'FIELD #1, 10 AS A$',
                'LSET A$ = "Hi"',
                'PRINT LEN(A$); "|"; A$; "|"',
                'CLOSE #1',
            ].join('\n'));
            expect(output).toBe(' 10 |Hi        |\n');
        });

        test('RSET right-justifies in field', async () => {
            const output = await runProgram([
                'OPEN "t.dat" FOR RANDOM AS #1 LEN = 10',
                'FIELD #1, 10 AS A$',
                'RSET A$ = "Hi"',
                'PRINT LEN(A$); "|"; A$; "|"',
                'CLOSE #1',
            ].join('\n'));
            expect(output).toBe(' 10 |        Hi|\n');
        });
    });

    describe('SCREEN() function', () => {
        test('SCREEN() returns character code after PRINT', async () => {
            const output = await runProgram([
                'CLS',
                'LOCATE 1, 1',
                'PRINT "A";',
                'PRINT SCREEN(1, 1)',
            ].join('\n'));
            expect(output).toContain('65'); // ASCII code of 'A'
        });

        test('SCREEN() returns 32 for empty position', async () => {
            const output = await runProgram([
                'CLS',
                'PRINT SCREEN(5, 5)',
            ].join('\n'));
            expect(output).toContain('32'); // space
        });

        test('SCREEN() with flag=1 returns color attribute', async () => {
            const output = await runProgram([
                'CLS',
                'COLOR 14, 1',
                'LOCATE 1, 1',
                'PRINT "X";',
                'PRINT SCREEN(1, 1, 1)',
            ].join('\n'));
            // attr = (bg << 4) | fg = (1 << 4) | 14 = 30
            expect(output).toContain('30');
        });
    });

    describe('CLEAR statement', () => {
        test('CLEAR resets variables', async () => {
            const output = await runProgram([
                'x = 42',
                'CLEAR',
                'PRINT x',
            ].join('\n'));
            expect(output).toBe(' 0 \n');
        });
    });

    describe('SYSTEM statement', () => {
        test('SYSTEM ends program like END', async () => {
            const output = await runProgram([
                'PRINT "before"',
                'SYSTEM',
                'PRINT "after"',
            ].join('\n'));
            expect(output).toBe('before\n');
        });
    });

    describe('DEF FN with multiple parameters', () => {
        test('DEF FN with two parameters', async () => {
            const output = await runProgram([
                'DEF FnAdd(a, b) = a + b',
                'PRINT FnAdd(3, 4)',
            ].join('\n'));
            expect(output).toBe(' 7 \n');
        });

        test('DEF FN with three parameters', async () => {
            const output = await runProgram([
                'DEF FnSum3(a, b, c) = a + b + c',
                'PRINT FnSum3(10, 20, 30)',
            ].join('\n'));
            expect(output).toBe(' 60 \n');
        });
    });

    describe('Event-driven statements', () => {
        test('ON TIMER GOSUB parses without error', async () => {
            // Verify that ON TIMER parses; the timer won't fire since TestIO.timer() is stable
            const output = await runProgram([
                'ON TIMER(1) GOSUB handler',
                'TIMER ON',
                'PRINT "ok"',
                'END',
                'handler:',
                'PRINT "tick"',
                'RETURN',
            ].join('\n'));
            expect(output).toContain('ok');
        });

        test('TIMER ON/OFF parses without error', async () => {
            const output = await runProgram([
                'TIMER ON',
                'TIMER OFF',
                'PRINT "done"',
            ].join('\n'));
            expect(output).toBe('done\n');
        });

        test('KEY ON/OFF parses without error', async () => {
            const output = await runProgram([
                'KEY ON',
                'KEY OFF',
                'PRINT "done"',
            ].join('\n'));
            expect(output).toBe('done\n');
        });
    });

    describe('WINDOW statement', () => {
        test('WINDOW maps coordinates for PSET', async () => {
            const io = new (require('../../src/JBasic').TestIO)();
            const jbasic = new (require('../../src/JBasic').default)(io);
            await jbasic.run([
                'SCREEN 12',
                'WINDOW (0, 0)-(1, 1)',
                'PSET (.5, .5), 15',
            ].join('\n'));
            // Check that PSET was called with mapped coordinates (center of 640x480)
            const psetCall = io.graphicsCalls.find((c: any) => c.cmd === 'pset');
            expect(psetCall).toBeDefined();
            // Approximate center
            expect(psetCall!.args[0]).toBeGreaterThan(300);
            expect(psetCall!.args[0]).toBeLessThan(340);
        });

        test('WINDOW with no args resets to physical', async () => {
            const io = new (require('../../src/JBasic').TestIO)();
            const jbasic = new (require('../../src/JBasic').default)(io);
            await jbasic.run([
                'SCREEN 12',
                'WINDOW (0, 0)-(1, 1)',
                'WINDOW',
                'PSET (100, 200), 15',
            ].join('\n'));
            const psetCall = io.graphicsCalls.find((c: any) => c.cmd === 'pset');
            expect(psetCall).toBeDefined();
            expect(psetCall!.args[0]).toBe(100);
            expect(psetCall!.args[1]).toBe(200);
        });
    });

    describe('CLS modes', () => {
        test('CLS with no argument defaults to mode 0', async () => {
            const io = new (require('../../src/JBasic').TestIO)();
            const jbasic = new (require('../../src/JBasic').default)(io);
            await jbasic.run('CLS');
            expect(io.clsMode).toBe(0);
        });

        test('CLS 1 passes mode 1 to io', async () => {
            const io = new (require('../../src/JBasic').TestIO)();
            const jbasic = new (require('../../src/JBasic').default)(io);
            await jbasic.run('CLS 1');
            expect(io.clsMode).toBe(1);
        });

        test('CLS 2 passes mode 2 to io', async () => {
            const io = new (require('../../src/JBasic').TestIO)();
            const jbasic = new (require('../../src/JBasic').default)(io);
            await jbasic.run('CLS 2');
            expect(io.clsMode).toBe(2);
        });

        test('CLS 2 preserves screen buffer', async () => {
            const output = await runProgram([
                'SCREEN 0',
                'CLS 2',
                'PRINT "ok"',
            ].join('\n'));
            expect(output).toContain('ok');
        });
    });

    describe('SCREEN mode', () => {
        test('SCREEN 9 sets mode', async () => {
            const io = new (require('../../src/JBasic').TestIO)();
            const jbasic = new (require('../../src/JBasic').default)(io);
            await jbasic.run('SCREEN 9');
            expect(io.screenMode).toBe(9);
        });

        test('SCREEN sets and VIEW PRINT sets viewport', async () => {
            const io = new (require('../../src/JBasic').TestIO)();
            const jbasic = new (require('../../src/JBasic').default)(io);
            await jbasic.run('SCREEN 9\nVIEW PRINT 5 TO 20');
            const vpCall = io.graphicsCalls.find((c: any) => c.cmd === 'viewPrint');
            expect(vpCall).toBeDefined();
            expect(vpCall!.args[0]).toBe(5);
            expect(vpCall!.args[1]).toBe(20);
        });
    });

    describe('GET/PUT sprites', () => {
        test('GET captures pixels and PUT restores them', async () => {
            const io = new (require('../../src/JBasic').TestIO)();
            const jbasic = new (require('../../src/JBasic').default)(io);
            await jbasic.run([
                'SCREEN 7',
                'PSET (10, 10), 4',
                'PSET (11, 10), 5',
                'DIM sprite%(10)',
                'GET (10, 10)-(11, 10), sprite%',
                'CLS',
                'PUT (20, 20), sprite%, PSET',
            ].join('\n'));
            const putCall = io.graphicsCalls.find((c: any) => c.cmd === 'putSprite');
            expect(putCall).toBeDefined();
            expect(putCall!.args[0]).toBe(20);
            expect(putCall!.args[1]).toBe(20);
            expect(putCall!.args[2]).toBe('PSET');
        });

        test('PUT defaults to XOR action', async () => {
            const io = new (require('../../src/JBasic').TestIO)();
            const jbasic = new (require('../../src/JBasic').default)(io);
            await jbasic.run([
                'SCREEN 7',
                'DIM s%(10)',
                'GET (0, 0)-(1, 1), s%',
                'PUT (5, 5), s%',
            ].join('\n'));
            const putCall = io.graphicsCalls.find((c: any) => c.cmd === 'putSprite');
            expect(putCall).toBeDefined();
            expect(putCall!.args[2]).toBe('XOR');
        });
    });

    describe('FOR STEP 0', () => {
        test('FOR with STEP 0 throws error', async () => {
            await expect(runProgram('FOR i = 1 TO 10 STEP 0\nPRINT i\nNEXT i'))
                .rejects.toThrow('Illegal function call');
        });
    });

    describe('PALETTE', () => {
        test('PALETTE calls io with attribute and color', async () => {
            const io = new (require('../../src/JBasic').TestIO)();
            const jbasic = new (require('../../src/JBasic').default)(io);
            await jbasic.run('PALETTE 1, 63');
            const palCall = io.graphicsCalls.find((c: any) => c.cmd === 'palette');
            expect(palCall).toBeDefined();
            expect(palCall!.args[0]).toBe(1);
            expect(palCall!.args[1]).toBe(63);
        });
    });

    describe('LINE box modes', () => {
        test('LINE with B draws box', async () => {
            const io = new (require('../../src/JBasic').TestIO)();
            const jbasic = new (require('../../src/JBasic').default)(io);
            await jbasic.run('SCREEN 7\nLINE (10, 20)-(50, 60), 4, B');
            const lineCall = io.graphicsCalls.find((c: any) => c.cmd === 'line');
            expect(lineCall).toBeDefined();
            expect(lineCall!.args[4]).toBe(4);
            expect(lineCall!.args[5]).toBe('B');
        });

        test('LINE with BF draws filled box', async () => {
            const io = new (require('../../src/JBasic').TestIO)();
            const jbasic = new (require('../../src/JBasic').default)(io);
            await jbasic.run('SCREEN 7\nLINE (0, 0)-(100, 100), 2, BF');
            const lineCall = io.graphicsCalls.find((c: any) => c.cmd === 'line');
            expect(lineCall).toBeDefined();
            expect(lineCall!.args[5]).toBe('BF');
        });
    });

    describe('Runtime Safety', () => {
        test('FOR STEP 0 throws Illegal function call', async () => {
            const io = new TestIO();
            const jbasic = new JBasic(io);
            const result = await jbasic.run('FOR i = 1 TO 10 STEP 0\nNEXT i');
            expect(result.hasErrors).toBe(true);
            expect(result.firstError!.toString()).toContain('Illegal function call');
        });

        test('FOR with empty body completes without hanging', async () => {
            // This tests that empty FOR bodies yield properly and don't freeze
            const output = await runProgram([
                'FOR i = 1 TO 100: NEXT i',
                'PRINT "done"',
            ].join('\n'));
            expect(output).toBe('done\n');
        });

        test('TIMER returns quantized values (18.2 Hz)', async () => {
            const output = await runProgram([
                't1# = TIMER',
                'FOR i# = 1 TO 100: NEXT i#',
                't2# = TIMER',
                'IF t2# >= t1# THEN PRINT "ok" ELSE PRINT "fail"',
            ].join('\n'));
            expect(output).toBe('ok\n');
        });

        test('TIMER values are monotonically increasing', async () => {
            const output = await runProgram([
                't1# = TIMER',
                't2# = TIMER',
                't3# = TIMER',
                'IF t3# >= t2# AND t2# >= t1# THEN PRINT "ok" ELSE PRINT "fail"',
            ].join('\n'));
            expect(output).toBe('ok\n');
        });

        test('cancel() interrupts a running program', async () => {
            const io = new TestIO();
            const jbasic = new JBasic(io);
            // Cancel immediately — the program's FOR loop should be interrupted
            setTimeout(() => jbasic.cancel(), 50);
            const result = await jbasic.run([
                'FOR i = 1 TO 999999999',
                '  x = x + 1',
                'NEXT i',
            ].join('\n'));
            expect(result.hasErrors).toBe(true);
            expect(result.firstError!.toString()).toContain('interrupted');
        });

        test('GET/PUT sprite round-trip preserves pixel data', async () => {
            const io = new TestIO();
            const jbasic = new JBasic(io);
            await jbasic.run([
                'SCREEN 7',
                'PSET (5, 5), 4',
                'PSET (6, 5), 2',
                'DIM sprite(100)',
                'GET (5, 5)-(6, 5), sprite',
                // Verify sprite has correct dimensions
                'PRINT sprite(0); sprite(1)',
            ].join('\n'));
            // Check that getSprite was called with correct coordinates
            const getCall = io.graphicsCalls.find((c: any) => c.cmd === 'getSprite');
            expect(getCall).toBeDefined();
            expect(getCall!.args).toEqual([5, 5, 6, 5]);
        });

        test('CIRCLE command generates correct calls', async () => {
            const io = new TestIO();
            const jbasic = new JBasic(io);
            await jbasic.run('SCREEN 9\nCIRCLE (100, 100), 50, 4');
            const circleCall = io.graphicsCalls.find((c: any) => c.cmd === 'circle');
            expect(circleCall).toBeDefined();
            expect(circleCall!.args[0]).toBe(100); // x
            expect(circleCall!.args[1]).toBe(100); // y
            expect(circleCall!.args[2]).toBe(50);  // radius
            expect(circleCall!.args[3]).toBe(4);   // color
        });

        test('CLS with mode argument passes mode to IO', async () => {
            const io = new TestIO();
            const jbasic = new JBasic(io);
            await jbasic.run('CLS 2');
            expect(io.clsMode).toBe(2);
        });

        test('SCREEN mode sets correct value in IO', async () => {
            const io = new TestIO();
            const jbasic = new JBasic(io);
            await jbasic.run('SCREEN 9');
            expect(io.screenMode).toBe(9);
        });

        test('DEFINT A-Z coerces variables to integers', async () => {
            const io = new TestIO();
            const jbasic = new JBasic(io);
            await jbasic.run('DEFINT A-Z\nx = 1.5 + 0.5\nPRINT x');
            // 1.5 + 0.5 = 2.0, assignment to x (in A-Z range) rounds to 2
            expect(io.output).toContain('2');
            expect(io.output).not.toContain('2.');
        });

        test('DEFINT A-Z does not affect variables with type suffix', async () => {
            const io = new TestIO();
            const jbasic = new JBasic(io);
            await jbasic.run('DEFINT A-Z\nx# = 1.7\nPRINT x#');
            // x# has # suffix (DOUBLE), so DEFINT should not coerce
            expect(io.output).toContain('1.7');
        });

        test('DEFINT A-Z rounds -0.5 to 0 (CINT behavior)', async () => {
            const io = new TestIO();
            const jbasic = new JBasic(io);
            // This is the critical NIBBLES topFlag test
            await jbasic.run('DEFINT A-Z\nx = -1 + 1 / 2\nPRINT x');
            // -1 + 0.5 = -0.5, Math.round(-0.5) = 0
            expect(io.output).toContain('0');
            expect(io.output).not.toContain('-');
        });
    });

    describe('Function type suffix lookup', () => {
        test('FUNCTION with ! suffix can be called without suffix (zero-arg)', async () => {
            const result = await runProgram(
                'FUNCTION CalcDelay!\nCalcDelay! = 42\nEND FUNCTION\nx = CalcDelay\nPRINT x');
            expect(result).toContain('42');
        });

        test('FUNCTION with # suffix can be called without suffix', async () => {
            const result = await runProgram(
                'FUNCTION GetNum# (n)\nGetNum# = n * 2\nEND FUNCTION\nPRINT GetNum(5)');
            expect(result).toContain('10');
        });

        test('FUNCTION with ! suffix can be called with suffix', async () => {
            const result = await runProgram(
                'FUNCTION CalcDelay!\nCalcDelay! = 42\nEND FUNCTION\nx = CalcDelay!\nPRINT x');
            expect(result).toContain('42');
        });

        test('FUNCTION without suffix can be called with suffix', async () => {
            const result = await runProgram(
                'FUNCTION Foo (n)\nFoo = n + 1\nEND FUNCTION\nPRINT Foo!(3)');
            expect(result).toContain('4');
        });
    });
});

