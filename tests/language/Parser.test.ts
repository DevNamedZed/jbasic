import Parser from '../../src/language/Parser';
import SyntaxType from '../../src/language/syntax/SyntaxType';
import PrintStatement from '../../src/language/syntax/PrintStatement';
import LetStatement from '../../src/language/syntax/LetStatement';
import IfStatement from '../../src/language/syntax/IfStatement';
import ForLoopStatement from '../../src/language/syntax/ForLoopStatement';
import LoopStatement from '../../src/language/syntax/LoopStatement';
import GotoStatement from '../../src/language/syntax/GotoStatement';
import GosubStatement from '../../src/language/syntax/GosubStatement';
import DimStatement from '../../src/language/syntax/DimStatement';
import LabelStatement from '../../src/language/syntax/LabelStatement';
import CallStatement from '../../src/language/syntax/CallStatement';
import LiteralExpression from '../../src/language/syntax/LiteralExpression';
import BinaryExpression from '../../src/language/syntax/BinaryExpression';
import BinaryOperationType from '../../src/language/syntax/BinaryOperationType';
import VariableExpression from '../../src/language/syntax/VariableExpression';
import UnaryExpression from '../../src/language/syntax/UnaryExpression';
import CallExpression from '../../src/language/syntax/CallExpression';

function parse(input: string) {
    const parser = new Parser(input);
    return parser.parse();
}

describe('Parser', () => {
    describe('PRINT statement', () => {
        test('PRINT with string literal', () => {
            const module = parse('PRINT "Hello"');
            expect(module.statements.length).toBe(1);
            const stmt = module.statements[0] as PrintStatement;
            expect(stmt.syntaxType).toBe(SyntaxType.PrintStatement);
            expect(stmt.expressions.length).toBe(1);
            expect((stmt.expressions[0] as LiteralExpression).value).toBe('Hello');
            expect(stmt.newline).toBe(true);
        });

        test('PRINT with trailing semicolon suppresses newline', () => {
            const module = parse('PRINT "Hello";');
            const stmt = module.statements[0] as PrintStatement;
            expect(stmt.newline).toBe(false);
        });

        test('PRINT with multiple expressions', () => {
            const module = parse('PRINT "a"; "b"');
            const stmt = module.statements[0] as PrintStatement;
            expect(stmt.expressions.length).toBe(2);
        });

        test('PRINT with no arguments prints newline', () => {
            const module = parse('PRINT');
            const stmt = module.statements[0] as PrintStatement;
            expect(stmt.expressions.length).toBe(0);
            expect(stmt.newline).toBe(true);
        });
    });

    describe('LET / assignment', () => {
        test('implicit LET (assignment)', () => {
            const module = parse('x = 5');
            expect(module.statements.length).toBe(1);
            const stmt = module.statements[0] as LetStatement;
            expect(stmt.syntaxType).toBe(SyntaxType.LetStatement);
            expect(stmt.variableName).toBe('x');
            expect((stmt.value as LiteralExpression).value).toBe(5);
        });

        test('explicit LET', () => {
            const module = parse('LET y = 10');
            const stmt = module.statements[0] as LetStatement;
            expect(stmt.variableName).toBe('y');
        });

        test('string variable assignment', () => {
            const module = parse('name$ = "Alice"');
            const stmt = module.statements[0] as LetStatement;
            expect(stmt.variableName).toBe('name$');
            expect((stmt.value as LiteralExpression).value).toBe('Alice');
        });
    });

    describe('Expression parsing', () => {
        test('binary addition', () => {
            const module = parse('x = 1 + 2');
            const stmt = module.statements[0] as LetStatement;
            const expr = stmt.value as BinaryExpression;
            expect(expr.syntaxType).toBe(SyntaxType.BinaryExpression);
            expect(expr.operator).toBe(BinaryOperationType.Add);
        });

        test('operator precedence: * before +', () => {
            const module = parse('x = 1 + 2 * 3');
            const stmt = module.statements[0] as LetStatement;
            const expr = stmt.value as BinaryExpression;
            // Should be (1) + (2 * 3)
            expect(expr.operator).toBe(BinaryOperationType.Add);
            expect((expr.left as LiteralExpression).value).toBe(1);
            const right = expr.right as BinaryExpression;
            expect(right.operator).toBe(BinaryOperationType.Multiply);
        });

        test('parenthesized expression', () => {
            const module = parse('x = (1 + 2) * 3');
            const stmt = module.statements[0] as LetStatement;
            const expr = stmt.value as BinaryExpression;
            expect(expr.operator).toBe(BinaryOperationType.Multiply);
            const left = expr.left as BinaryExpression;
            expect(left.operator).toBe(BinaryOperationType.Add);
        });

        test('comparison operators', () => {
            const module = parse('x = a > b');
            const stmt = module.statements[0] as LetStatement;
            const expr = stmt.value as BinaryExpression;
            expect(expr.operator).toBe(BinaryOperationType.GreaterThan);
        });

        test('logical AND/OR', () => {
            const module = parse('x = a AND b OR c');
            const stmt = module.statements[0] as LetStatement;
            const expr = stmt.value as BinaryExpression;
            // OR is lower precedence than AND
            expect(expr.operator).toBe(BinaryOperationType.Or);
        });

        test('unary negation', () => {
            const module = parse('x = -5');
            const stmt = module.statements[0] as LetStatement;
            const expr = stmt.value as UnaryExpression;
            expect(expr.operator).toBe('negate');
            expect((expr.operand as LiteralExpression).value).toBe(5);
        });

        test('NOT operator', () => {
            const module = parse('x = NOT y');
            const stmt = module.statements[0] as LetStatement;
            const expr = stmt.value as UnaryExpression;
            expect(expr.operator).toBe('not');
        });

        test('function call expression', () => {
            const module = parse('x = ABS(-5)');
            const stmt = module.statements[0] as LetStatement;
            const expr = stmt.value as CallExpression;
            expect(expr.syntaxType).toBe(SyntaxType.CallExpression);
            expect(expr.name).toBe('ABS');
            expect(expr.args.length).toBe(1);
        });

        test('exponent operator', () => {
            const module = parse('x = 2 ^ 3');
            const stmt = module.statements[0] as LetStatement;
            const expr = stmt.value as BinaryExpression;
            expect(expr.operator).toBe(BinaryOperationType.Exponent);
        });
    });

    describe('IF statement', () => {
        test('single-line IF THEN', () => {
            const module = parse('IF x > 0 THEN PRINT "yes"');
            const stmt = module.statements[0] as IfStatement;
            expect(stmt.syntaxType).toBe(SyntaxType.IfStatement);
            expect(stmt.thenStatements.length).toBe(1);
        });

        test('single-line IF THEN ELSE', () => {
            const module = parse('IF x > 0 THEN PRINT "yes" ELSE PRINT "no"');
            const stmt = module.statements[0] as IfStatement;
            expect(stmt.thenStatements.length).toBe(1);
            expect(stmt.elseStatements.length).toBe(1);
        });

        test('multi-line IF', () => {
            const module = parse('IF x > 0 THEN\nPRINT "yes"\nEND IF');
            const stmt = module.statements[0] as IfStatement;
            expect(stmt.thenStatements.length).toBe(1);
        });

        test('multi-line IF ELSE', () => {
            const module = parse('IF x > 0 THEN\nPRINT "yes"\nELSE\nPRINT "no"\nEND IF');
            const stmt = module.statements[0] as IfStatement;
            expect(stmt.thenStatements.length).toBe(1);
            expect(stmt.elseStatements.length).toBe(1);
        });

        test('multi-line IF ELSEIF', () => {
            const module = parse('IF x > 0 THEN\nPRINT "pos"\nELSEIF x < 0 THEN\nPRINT "neg"\nELSE\nPRINT "zero"\nEND IF');
            const stmt = module.statements[0] as IfStatement;
            expect(stmt.thenStatements.length).toBe(1);
            expect(stmt.elseIfClauses.length).toBe(1);
            expect(stmt.elseStatements.length).toBe(1);
        });
    });

    describe('FOR loop', () => {
        test('basic FOR NEXT', () => {
            const module = parse('FOR i = 1 TO 10\nPRINT i\nNEXT i');
            const stmt = module.statements[0] as ForLoopStatement;
            expect(stmt.syntaxType).toBe(SyntaxType.ForLoop);
            expect(stmt.variable).toBe('i');
            expect(stmt.statements.length).toBe(1);
        });

        test('FOR with STEP', () => {
            const module = parse('FOR i = 10 TO 0 STEP -1\nPRINT i\nNEXT');
            const stmt = module.statements[0] as ForLoopStatement;
            expect(stmt.step).not.toBeNull();
        });
    });

    describe('WHILE/DO loops', () => {
        test('WHILE WEND', () => {
            const module = parse('WHILE x < 10\nx = x + 1\nWEND');
            const stmt = module.statements[0] as LoopStatement;
            expect(stmt.syntaxType).toBe(SyntaxType.Loop);
        });

        test('DO WHILE LOOP', () => {
            const module = parse('DO WHILE x < 10\nx = x + 1\nLOOP');
            const stmt = module.statements[0] as LoopStatement;
            expect(stmt.syntaxType).toBe(SyntaxType.Loop);
        });
    });

    describe('GOTO and GOSUB', () => {
        test('GOTO line number', () => {
            const module = parse('GOTO 100');
            const stmt = module.statements[0] as GotoStatement;
            expect(stmt.syntaxType).toBe(SyntaxType.Goto);
            expect(stmt.target).toBe(100);
        });

        test('GOSUB line number', () => {
            const module = parse('GOSUB 200');
            const stmt = module.statements[0] as GosubStatement;
            expect(stmt.syntaxType).toBe(SyntaxType.Gosub);
            expect(stmt.target).toBe(200);
        });

        test('line number labels', () => {
            const module = parse('10 PRINT "hello"');
            expect(module.statements[0].syntaxType).toBe(SyntaxType.Label);
            expect((module.statements[0] as LabelStatement).label).toBe(10);
            expect(module.statements[1].syntaxType).toBe(SyntaxType.PrintStatement);
        });
    });

    describe('DIM statement', () => {
        test('DIM array', () => {
            const module = parse('DIM arr(10)');
            const stmt = module.statements[0] as DimStatement;
            expect(stmt.syntaxType).toBe(SyntaxType.DimStatement);
            expect(stmt.name).toBe('arr');
            expect(stmt.dimensions.length).toBe(1);
        });

        test('DIM with type', () => {
            const module = parse('DIM x AS INTEGER');
            const stmt = module.statements[0] as DimStatement;
            expect(stmt.typeName).toBe('INTEGER');
        });
    });

    describe('SUB and FUNCTION', () => {
        test('SUB declaration', () => {
            const module = parse('SUB MySub (x, y)\nPRINT x + y\nEND SUB');
            expect(module.subRoutines.length).toBe(1);
            expect(module.subRoutines[0].name).toBe('MySub');
            expect(module.subRoutines[0].parameters.length).toBe(2);
        });

        test('FUNCTION declaration', () => {
            const module = parse('FUNCTION Add (a, b)\nAdd = a + b\nEND FUNCTION');
            expect(module.functions.length).toBe(1);
            expect(module.functions[0].name).toBe('Add');
        });
    });

    describe('TYPE declaration', () => {
        test('TYPE with fields', () => {
            const module = parse('TYPE Point\nx AS INTEGER\ny AS INTEGER\nEND TYPE');
            expect(module.types.length).toBe(1);
            expect(module.types[0].name).toBe('Point');
            expect(module.types[0].fields.length).toBe(2);
        });
    });

    describe('CLS and END', () => {
        test('CLS', () => {
            const module = parse('CLS');
            expect(module.statements[0].syntaxType).toBe(SyntaxType.ClearScreen);
        });

        test('END', () => {
            const module = parse('END');
            expect(module.statements[0].syntaxType).toBe(SyntaxType.End);
        });
    });

    describe('System commands', () => {
        test('SCREEN command', () => {
            const module = parse('SCREEN 13');
            expect(module.statements[0].syntaxType).toBe(SyntaxType.SystemCommand);
        });

        test('COLOR command', () => {
            const module = parse('COLOR 7, 0');
            expect(module.statements[0].syntaxType).toBe(SyntaxType.SystemCommand);
        });
    });

    describe('Error recovery', () => {
        test('parseWithRecovery collects multiple errors', () => {
            const source = `PRINT "hello"
IF
PRINT "world"
FOR
PRINT "end"`;
            const parser = new Parser(source);
            const { module, errors } = parser.parseWithRecovery();
            // Should collect errors for the invalid IF and FOR lines
            expect(errors.length).toBeGreaterThanOrEqual(2);
            // Should still parse the valid PRINT statements
            const prints = module.statements.filter(s => s.syntaxType === SyntaxType.PrintStatement);
            expect(prints.length).toBeGreaterThanOrEqual(1);
        });

        test('parseWithRecovery returns no errors for valid code', () => {
            const parser = new Parser('PRINT "hello"\nPRINT "world"');
            const { errors } = parser.parseWithRecovery();
            expect(errors.length).toBe(0);
        });

        test('parseWithRecovery errors have line numbers', () => {
            const parser = new Parser('PRINT "ok"\nIF\nPRINT "ok"');
            const { errors } = parser.parseWithRecovery();
            expect(errors.length).toBeGreaterThanOrEqual(1);
            expect(errors[0].line).toBe(2);
        });
    });
});
