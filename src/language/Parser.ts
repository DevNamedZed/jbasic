import Tokenizer from './Tokenizer';
import TokenType from './TokenType';
import Keyword from './Keywords';
import Token from './Token';
import Statement from './syntax/Statement';
import Expression from './syntax/Expression';
import ModuleDeclaration from './syntax/ModuleDeclaration';
import SubRoutineDeclaration from './syntax/SubRoutineDeclaration';
import FunctionDeclaration from './syntax/FunctionDeclaration';
import TypeDeclaration from './syntax/TypeDeclaration';
import TypeFieldDeclaration from './syntax/TypeFieldDeclaration';
import VariableDeclaration from './syntax/VariableDeclaration';
import PrintStatement from './syntax/PrintStatement';
import LetStatement from './syntax/LetStatement';
import DimStatement from './syntax/DimStatement';
import IfStatement, { ElseIfClause } from './syntax/IfStatement';
import SelectStatement, { CaseClause, CaseTest } from './syntax/SelectStatement';
import ForLoopStatement from './syntax/ForLoopStatement';
import LoopStatement from './syntax/LoopStatement';
import LoopStatementType from './syntax/LoopStatementType';
import GotoStatement from './syntax/GotoStatement';
import GosubStatement from './syntax/GosubStatement';
import ReturnStatement from './syntax/ReturnStatement';
import CallStatement from './syntax/CallStatement';
import InputStatement from './syntax/InputStatement';
import DataStatement from './syntax/DataStatement';
import ReadStatement from './syntax/ReadStatement';
import EndStatement from './syntax/EndStatement';
import ClearScreenStatement from './syntax/ClearScreenStatement';
import LabelStatement from './syntax/LabelStatement';
import SystemCommand from './syntax/SystemCommand';
import SystemCommandType from './syntax/SystemCommandType';
import LiteralExpression from './syntax/LiteralExpression';
import VariableExpression from './syntax/VariableExpression';
import BinaryExpression from './syntax/BinaryExpression';
import BinaryOperationType from './syntax/BinaryOperationType';
import UnaryExpression from './syntax/UnaryExpression';
import CallExpression from './syntax/CallExpression';
import OnGotoStatement from './syntax/OnGotoStatement';
import WriteStatement from './syntax/WriteStatement';
import DefFnStatement from './syntax/DefFnStatement';
import OnErrorStatement from './syntax/OnErrorStatement';
import ResumeStatement from './syntax/ResumeStatement';
import OpenFileStatement, { FileMode } from './syntax/OpenFileStatement';
import CloseFileStatement from './syntax/CloseFileStatement';
import PrintFileStatement from './syntax/PrintFileStatement';
import InputFileStatement from './syntax/InputFileStatement';

const SYSTEM_COMMANDS: ReadonlyMap<string, SystemCommandType> = new Map([
    ['SCREEN', SystemCommandType.Screen],
    ['COLOR', SystemCommandType.Color],
    ['LOCATE', SystemCommandType.Locate],
    ['CIRCLE', SystemCommandType.Circle],
    ['PAINT', SystemCommandType.Paint],
    ['PSET', SystemCommandType.Pset],
    ['PALETTE', SystemCommandType.Palette],
    ['SOUND', SystemCommandType.Sound],
    ['PLAY', SystemCommandType.Play],
    ['BEEP', SystemCommandType.Beep],
    ['WIDTH', SystemCommandType.Width],
    ['VIEW', SystemCommandType.View],
    ['WINDOW', SystemCommandType.Window],
    ['SLEEP', SystemCommandType.Sleep],
    ['RANDOMIZE', SystemCommandType.Randomize],
    ['POKE', SystemCommandType.Poke],
]);

export default class Parser {
    private tokenizer: Tokenizer;
    private currentToken: Token | null = null;
    private tokens: Token[] = [];
    private pos: number = -1;

    constructor(input: string) {
        this.tokenizer = new Tokenizer(input);
        // Read all tokens up front for lookahead
        this.tokens = this.tokenizer.readToEnd();
    }

    parse(): ModuleDeclaration {
        const statements: Statement[] = [];
        const subRoutines: SubRoutineDeclaration[] = [];
        const functions: FunctionDeclaration[] = [];
        const types: TypeDeclaration[] = [];

        this.skipNewlines();

        while (this.nextToken()) {
            if (!this.currentToken) break;

            const tt = this.currentToken.tokenType;

            if (tt === TokenType.NewLine) {
                this.skipNewlines();
                continue;
            }

            if (tt === TokenType.Comment || tt === TokenType.Remark) {
                const meta = this.checkMetacommand(this.currentToken.text);
                if (meta) { statements.push(meta); }
                this.skipToEndOfLine();
                continue;
            }

            if (tt === TokenType.Keyword && this.currentToken.keyword === Keyword.REM) {
                const meta = this.checkRemMetacommand();
                if (meta) { statements.push(meta); }
                this.skipToEndOfLine();
                continue;
            }

            if (tt === TokenType.Keyword) {
                const kw = this.currentToken.keyword;

                // Keywords used as variable names: keyword = expr
                if (this.peekToken()?.tokenType === TokenType.Equals) {
                    statements.push(this.parseIdentifierStatement());
                    continue;
                }

                if (kw === Keyword.SUB) {
                    subRoutines.push(this.parseSub());
                    continue;
                }
                if (kw === Keyword.FUNCTION) {
                    functions.push(this.parseFunction());
                    continue;
                }
                if (kw === Keyword.TYPE) {
                    types.push(this.parseType());
                    continue;
                }
                if (kw === Keyword.DECLARE) {
                    this.parseDeclare();
                    continue;
                }

                this.pushStmts(statements, this.parseKeywordStatement());
                continue;
            }

            if (tt === TokenType.Integer) {
                // Line number — emit a label, then parse the rest of the line
                const lineNum = parseInt(this.currentToken.text, 10);
                const line = this.currentLine();
                statements.push(new LabelStatement(lineNum, line));
                // Check if there's a statement after the line number on the same line
                if (this.peekToken() && this.peekToken()!.tokenType !== TokenType.NewLine) {
                    this.nextToken();
                    if (this.currentToken!.tokenType === TokenType.Keyword) {
                        this.pushStmts(statements, this.parseKeywordStatement());
                    } else if (this.isIdentifier(this.currentToken!)) {
                        statements.push(this.parseIdentifierStatement());
                    }
                }
                continue;
            }

            if (this.isIdentifier(this.currentToken)) {
                // Check for text label: identifier followed by ':'
                if (this.peekToken()?.tokenType === TokenType.Colon) {
                    const labelName = this.currentToken.text;
                    const labelLine = this.currentLine();
                    this.nextToken(); // consume ':'
                    statements.push(new LabelStatement(labelName, labelLine));
                    continue;
                }
                statements.push(this.parseIdentifierStatement());
                continue;
            }

            // ? shorthand for PRINT
            if (tt === TokenType.Error && this.currentToken.text === '?') {
                statements.push(this.parsePrint());
                continue;
            }

            // Skip unknown tokens
            continue;
        }

        return new ModuleDeclaration(statements, subRoutines, functions, types, 0);
    }

    // ── Statement Parsing ──────────────────────────────────────

    private pushStmts(stmts: Statement[], result: Statement | Statement[]): void {
        if (Array.isArray(result)) {
            stmts.push(...result);
        } else {
            stmts.push(result);
        }
    }

    private parseKeywordStatement(): Statement | Statement[] {
        const token = this.currentToken!;
        const kw = token.keyword;
        switch (kw) {
            case Keyword.PRINT: return this.parsePrint();
            case Keyword.LET: return this.parseLet();
            case Keyword.IF: return this.parseIf();
            case Keyword.FOR: return this.parseFor();
            case Keyword.DO: return this.parseDo();
            case Keyword.WHILE: return this.parseWhile();
            case Keyword.SELECT: return this.parseSelect();
            case Keyword.DIM: return this.parseDim(false);
            case Keyword.REDIM: {
                const stmts = this.parseDim(false);
                for (const s of stmts) (s as DimStatement).isRedim = true;
                return stmts;
            }
            case Keyword.GOTO: return this.parseGoto();
            case Keyword.GOSUB: return this.parseGosub();
            case Keyword.RETURN: return new ReturnStatement(this.currentLine());
            case Keyword.END: return this.parseEnd();
            case Keyword.INPUT: return this.parseInput();
            case Keyword.DATA: return this.parseData();
            case Keyword.READ: return this.parseRead();
            case Keyword.CLS: {
                let clsMode: Expression | undefined;
                const clsNext = this.peekToken();
                if (clsNext && clsNext.tokenType !== TokenType.NewLine
                    && clsNext.tokenType !== TokenType.Colon
                    && clsNext.tokenType !== TokenType.Comment) {
                    clsMode = this.parseExpression();
                }
                return new ClearScreenStatement(this.currentLine(), clsMode);
            }
            case Keyword.CALL: return this.parseCall();
            case Keyword.CONST: return this.parseConst();
            case Keyword.DEF: return this.parseDef();
            case Keyword.STATIC: return this.parseStatic();
            case Keyword.SHARED: return this.parseDim(true);
            case Keyword.COMMON: return this.parseDim(true);
            case Keyword.ERASE: return this.parseErase();
            case Keyword.ERROR: {
                const expr = this.parseExpression();
                return new CallStatement('__ERROR__', [expr], this.currentLine());
            }
            case Keyword.NAME: {
                const oldExpr = this.parseExpression();
                this.expectKeyword(Keyword.AS);
                const newExpr = this.parseExpression();
                return new CallStatement('__NAME__', [oldExpr, newExpr], this.currentLine());
            }
            case Keyword.DRAW: {
                const expr = this.parseExpression();
                return new CallStatement('__DRAW__', [expr], this.currentLine());
            }
            case Keyword.KILL: {
                const expr = this.parseExpression();
                return new CallStatement('__KILL__', [expr], this.currentLine());
            }
            case Keyword.LPRINT: return this.parsePrint(); // LPRINT → same as PRINT
            case Keyword.OPTION: return this.parseOption();
            case Keyword.EXIT: return this.parseExit();
            case Keyword.RESTORE: return this.parseRestore();
            case Keyword.SWAP: return this.parseSwap();
            case Keyword.ON: return this.parseOn();
            case Keyword.LINE: return this.parseLineCommand();
            case Keyword.OPEN: return this.parseOpen();
            case Keyword.CLOSE: return this.parseClose();
            case Keyword.DEFINT: return this.parseDefType();
            case Keyword.WRITE: return this.parseWrite();
            case Keyword.RESUME: return this.parseResume();
            case Keyword.SCREEN: return this.parseSystemCommand(SystemCommandType.Screen);
            case Keyword.COLOR: return this.parseSystemCommand(SystemCommandType.Color);
            case Keyword.LOCATE: return this.parseSystemCommand(SystemCommandType.Locate);
            case Keyword.CIRCLE: return this.parseCircle();
            case Keyword.PAINT: return this.parsePaintCommand();
            case Keyword.PSET: return this.parsePset(SystemCommandType.Pset);
            case Keyword.PRESET: return this.parsePset(SystemCommandType.Preset);
            case Keyword.GET:
                if (this.peekToken()?.tokenType === TokenType.Hash) return this.parseFileGet();
                return this.parseGraphicsGet();
            case Keyword.PUT:
                if (this.peekToken()?.tokenType === TokenType.Hash) return this.parseFilePut();
                return this.parseGraphicsPut();
            case Keyword.FIELD: return this.parseField();
            case Keyword.LSET: return this.parseLRSet('LSET');
            case Keyword.RSET: return this.parseLRSet('RSET');
            case Keyword.SYSTEM: return new EndStatement(this.currentLine());
            case Keyword.CLEAR:
                this.skipToEndOfLine();
                return new CallStatement('__CLEAR__', [], this.currentLine());
            case Keyword.RUN: return new EndStatement(this.currentLine()); // RUN restarts = end current execution
            case Keyword.PALETTE: return this.parseSystemCommand(SystemCommandType.Palette);
            case Keyword.SOUND: return this.parseSystemCommand(SystemCommandType.Sound);
            case Keyword.PLAY: return this.parseSystemCommand(SystemCommandType.Play);
            case Keyword.BEEP: return new SystemCommand(SystemCommandType.Beep, [], this.currentLine());
            case Keyword.SLEEP: return this.parseSystemCommand(SystemCommandType.Sleep);
            case Keyword.RANDOMIZE: return this.parseSystemCommand(SystemCommandType.Randomize);
            case Keyword.VIEW: return this.parseViewCommand();
            case Keyword.WIDTH: return this.parseSystemCommand(SystemCommandType.Width);
            case Keyword.WINDOW: return this.parseWindowCommand();
            case Keyword.REM: {
                const meta = this.checkRemMetacommand();
                this.skipToEndOfLine();
                return meta ?? new LabelStatement('__REM__', this.currentLine()); // no-op
            }
            default:
                throw this.error(`Unexpected keyword: ${token.text}`);
        }
    }

    private parseIdentifierStatement(): Statement {
        const name = this.currentToken!.text;
        const line = this.currentLine();

        // TIMER ON/OFF/STOP  or  KEY ON/OFF/STOP
        const upperName = name.toUpperCase();
        if (upperName === 'TIMER' || upperName === 'KEY') {
            const nextTok = this.peekToken();
            const nextText = nextTok?.text?.toUpperCase();
            if (nextText === 'ON' || nextText === 'OFF' || nextText === 'STOP') {
                this.nextToken(); // consume ON/OFF/STOP
                return new CallStatement(`__${upperName}_${nextText}__`, [], line);
            }
        }

        // Check if it's a system command (but not if followed by = which means assignment)
        const sysCmd = SYSTEM_COMMANDS.get(name.toUpperCase());
        if (sysCmd !== undefined && this.peekToken()?.tokenType !== TokenType.Equals) {
            return this.parseSystemCommand(sysCmd);
        }

        // Check for member assignment: name.field = expr
        const peek = this.peekToken();
        if (peek && peek.tokenType === TokenType.Dot) {
            this.nextToken(); // consume '.'
            this.nextToken(); // field name
            const fullName = name + '.' + this.currentToken!.text;
            if (this.peekToken()?.tokenType === TokenType.Equals) {
                this.nextToken(); // consume '='
                const value = this.parseExpression();
                return new LetStatement(fullName, null, value, line);
            }
            // Member read as expression — fallback to call
            return new CallStatement(fullName, [], line);
        }

        // Check for assignment: name = expr  or  name(indices) = expr
        if (peek && peek.tokenType === TokenType.Equals) {
            this.nextToken(); // consume '='
            const value = this.parseExpression();
            return new LetStatement(name, null, value, line);
        }

        if (peek && peek.tokenType === TokenType.OpenParentheses) {
            // Could be array assignment: name(i) = expr  or sub call: name(args)
            this.nextToken(); // consume '('
            const args = this.parseArgList();
            this.expect(TokenType.CloseParentheses);

            // Check for TYPE array field access: name(i).field = expr
            if (this.peekToken()?.tokenType === TokenType.Dot) {
                this.nextToken(); // consume '.'
                this.nextToken(); // field name
                const fullName = name + '.' + this.currentToken!.text;
                if (this.peekToken()?.tokenType === TokenType.Equals) {
                    this.nextToken(); // consume '='
                    const value = this.parseExpression();
                    return new LetStatement(fullName, args, value, line);
                }
            }

            const peekAfter = this.peekToken();
            if (peekAfter && peekAfter.tokenType === TokenType.Equals) {
                // Array assignment
                this.nextToken(); // consume '='
                const value = this.parseExpression();
                return new LetStatement(name, args, value, line);
            }

            // Sub call with parens
            return new CallStatement(name, args, line);
        }

        // Implicit sub call: name arg1, arg2, ...
        const args: Expression[] = [];
        if (peek && peek.tokenType !== TokenType.NewLine &&
            peek.tokenType !== TokenType.Colon &&
            peek.tokenType !== TokenType.Comment) {
            args.push(this.parseExpression());
            while (this.peekToken()?.tokenType === TokenType.Comma) {
                this.nextToken(); // consume ','
                args.push(this.parseExpression());
            }
        }

        return new CallStatement(name, args, line);
    }

    private parsePrint(): Statement {
        const line = this.currentLine();

        // PRINT #n, expressions → file output (optionally with USING)
        if (this.peekToken()?.tokenType === TokenType.Hash) {
            this.nextToken(); // consume '#'
            const fileNumber = this.parseExpression();
            const fileExprs: Expression[] = [];
            let fileFormatExpr: Expression | undefined;
            if (this.peekToken()?.tokenType === TokenType.Comma) {
                this.nextToken(); // consume ','
                // Check for USING keyword: PRINT #n, USING "format"; expr1; expr2
                if (this.peekToken()?.text?.toUpperCase() === 'USING') {
                    this.nextToken(); // consume USING
                    fileFormatExpr = this.parseExpression();
                    if (this.peekToken()?.tokenType === TokenType.Semicolon) {
                        this.nextToken(); // consume ';'
                    }
                }
                while (this.peekToken() &&
                       this.peekToken()!.tokenType !== TokenType.NewLine &&
                       this.peekToken()!.tokenType !== TokenType.Colon &&
                       this.peekToken()!.tokenType !== TokenType.Comment) {
                    if (this.peekToken()!.tokenType === TokenType.Semicolon) {
                        this.nextToken();
                        continue;
                    }
                    if (this.peekToken()!.tokenType === TokenType.Comma) {
                        this.nextToken();
                        // Push tab marker for comma separator (14-char zones)
                        fileExprs.push(new LiteralExpression('\t', line));
                        continue;
                    }
                    fileExprs.push(this.parseExpression());
                }
            }
            return new PrintFileStatement(fileNumber, fileExprs, line, fileFormatExpr);
        }

        // PRINT USING "format"; expr1; expr2; ...
        if (this.peekToken()?.text?.toUpperCase() === 'USING') {
            this.nextToken(); // consume USING
            const formatExpr = this.parseExpression();
            // Expect semicolon after format string
            if (this.peekToken()?.tokenType === TokenType.Semicolon) {
                this.nextToken(); // consume ';'
            }
            const usingExprs: Expression[] = [];
            while (this.peekToken() &&
                   this.peekToken()!.tokenType !== TokenType.NewLine &&
                   this.peekToken()!.tokenType !== TokenType.Colon &&
                   this.peekToken()!.tokenType !== TokenType.Comment) {
                if (this.peekToken()!.tokenType === TokenType.Semicolon) {
                    this.nextToken();
                    continue;
                }
                if (this.peekToken()!.tokenType === TokenType.Comma) {
                    this.nextToken();
                    continue;
                }
                usingExprs.push(this.parseExpression());
            }
            return new PrintStatement(usingExprs, true, line, formatExpr);
        }

        const expressions: Expression[] = [];
        let newline = true;

        while (this.peekToken() &&
               this.peekToken()!.tokenType !== TokenType.NewLine &&
               this.peekToken()!.tokenType !== TokenType.Colon &&
               this.peekToken()!.tokenType !== TokenType.Comment &&
               !this.peekIsKeyword(Keyword.ELSE)) {

            if (this.peekToken()!.tokenType === TokenType.Semicolon) {
                this.nextToken(); // consume ';'
                newline = false;
                continue;
            }
            if (this.peekToken()!.tokenType === TokenType.Comma) {
                this.nextToken(); // consume ','
                newline = false;
                // Push a tab marker
                expressions.push(new LiteralExpression('\t', line));
                continue;
            }

            newline = true; // reset — newline unless trailing separator
            expressions.push(this.parseExpression());
        }

        return new PrintStatement(expressions, newline, line);
    }

    private parseLet(): Statement {
        const line = this.currentLine();
        this.nextToken(); // move past LET to the variable name
        const name = this.expectIdentifierName();
        let arrayIndices: Expression[] | null = null;

        if (this.peekToken()?.tokenType === TokenType.OpenParentheses) {
            this.nextToken(); // consume '('
            arrayIndices = this.parseArgList();
            this.expect(TokenType.CloseParentheses);
        }

        this.expect(TokenType.Equals);
        const value = this.parseExpression();
        return new LetStatement(name, arrayIndices, value, line);
    }

    private parseIf(): Statement {
        const line = this.currentLine();
        const condition = this.parseExpression();
        this.expectKeyword(Keyword.THEN);

        // Single-line IF: IF cond THEN stmt [ELSE stmt]
        const peek = this.peekToken();
        if (peek && peek.tokenType !== TokenType.NewLine && peek.tokenType !== TokenType.Comment) {
            // Check if it's a GOTO shorthand: IF cond THEN 100
            if (peek.tokenType === TokenType.Integer) {
                this.nextToken();
                const target = parseInt(this.currentToken!.text, 10);
                const thenStmts: Statement[] = [new GotoStatement(target, line)];
                let elseStmts: Statement[] = [];

                if (this.peekIsKeyword(Keyword.ELSE)) {
                    this.nextToken(); // consume ELSE
                    elseStmts = this.parseSingleLineStatements();
                }

                return new IfStatement(condition, thenStmts, [], elseStmts, line);
            }

            const thenStmts = this.parseSingleLineStatements();
            let elseStmts: Statement[] = [];

            if (this.peekIsKeyword(Keyword.ELSE)) {
                this.nextToken(); // consume ELSE
                elseStmts = this.parseSingleLineStatements();
            }

            return new IfStatement(condition, thenStmts, [], elseStmts, line);
        }

        // Multi-line IF
        this.skipNewlines();
        const thenStatements = this.parseBlockStatements(
            (kw) => kw === Keyword.ELSEIF || kw === Keyword.ELSE || kw === Keyword.END
        );

        const elseIfClauses: ElseIfClause[] = [];
        while (this.currentToken?.keyword === Keyword.ELSEIF) {
            const eifCondition = this.parseExpression();
            this.expectKeyword(Keyword.THEN);
            this.skipNewlines();
            const eifStatements = this.parseBlockStatements(
                (kw) => kw === Keyword.ELSEIF || kw === Keyword.ELSE || kw === Keyword.END
            );
            elseIfClauses.push({ condition: eifCondition, statements: eifStatements });
        }

        let elseStatements: Statement[] = [];
        if (this.currentToken?.keyword === Keyword.ELSE) {
            this.skipNewlines();
            elseStatements = this.parseBlockStatements(
                (kw) => kw === Keyword.END
            );
        }

        // Expect END IF
        if (this.currentToken?.keyword === Keyword.END) {
            this.expectKeyword(Keyword.IF);
        }

        return new IfStatement(condition, thenStatements, elseIfClauses, elseStatements, line);
    }

    private parseFor(): Statement {
        const line = this.currentLine();
        this.nextToken();
        const variable = this.currentToken!.text;

        this.expect(TokenType.Equals);
        const start = this.parseExpression();
        this.expectKeyword(Keyword.TO);
        const end = this.parseExpression();

        let step: Expression | null = null;
        if (this.peekIsKeyword(Keyword.STEP)) {
            this.nextToken(); // consume STEP
            step = this.parseExpression();
        }

        this.skipNewlines();
        const statements = this.parseBlockStatements(
            (kw) => kw === Keyword.NEXT
        );

        // Consume optional variable name after NEXT
        if (this.peekToken() && this.isIdentifier(this.peekToken()!)) {
            this.nextToken();
        }

        return new ForLoopStatement(variable, start, end, step, statements, line);
    }

    private parseDo(): Statement {
        const line = this.currentLine();
        const peek = this.peekToken();

        // DO WHILE condition
        if (peek?.keyword === Keyword.WHILE) {
            this.nextToken(); // consume WHILE
            const condition = this.parseExpression();
            this.skipNewlines();
            const statements = this.parseBlockStatements((kw) => kw === Keyword.LOOP);
            return new LoopStatement(LoopStatementType.DoWhile, condition, statements, line);
        }

        // DO UNTIL condition
        if (peek?.keyword === Keyword.UNTIL) {
            this.nextToken(); // consume UNTIL
            const condition = this.parseExpression();
            this.skipNewlines();
            const statements = this.parseBlockStatements((kw) => kw === Keyword.LOOP);
            return new LoopStatement(LoopStatementType.DoUntil, condition, statements, line);
        }

        // DO ... LOOP [WHILE|UNTIL condition]
        this.skipNewlines();
        const statements = this.parseBlockStatements((kw) => kw === Keyword.LOOP);

        const afterLoop = this.peekToken();
        if (afterLoop?.keyword === Keyword.WHILE) {
            this.nextToken(); // consume WHILE
            const condition = this.parseExpression();
            return new LoopStatement(LoopStatementType.LoopWhile, condition, statements, line);
        }
        if (afterLoop?.keyword === Keyword.UNTIL) {
            this.nextToken(); // consume UNTIL
            const condition = this.parseExpression();
            return new LoopStatement(LoopStatementType.LoopUntil, condition, statements, line);
        }

        // Infinite DO...LOOP
        return new LoopStatement(LoopStatementType.DoWhile, new LiteralExpression(-1, line), statements, line);
    }

    private parseWhile(): Statement {
        const line = this.currentLine();
        const condition = this.parseExpression();
        this.skipNewlines();
        const statements = this.parseBlockStatements((kw) => kw === Keyword.WEND);
        return new LoopStatement(LoopStatementType.While, condition, statements, line);
    }

    private parseSelect(): Statement {
        const line = this.currentLine();
        this.expectKeyword(Keyword.CASE);
        const expression = this.parseExpression();
        this.skipNewlines();

        const cases: CaseClause[] = [];

        while (true) {
            // Advance to the next CASE or END SELECT
            this.nextToken();
            if (!this.currentToken) break;

            if (this.currentToken.tokenType === TokenType.NewLine) {
                this.skipNewlines();
                this.nextToken();
                if (!this.currentToken) break;
            }

            // END SELECT
            if (this.currentToken.keyword === Keyword.END) {
                this.expectKeyword(Keyword.SELECT);
                break;
            }

            // Must be CASE
            if (this.currentToken.keyword !== Keyword.CASE) break;

            const peekNext = this.peekToken();

            if (peekNext?.keyword === Keyword.ELSE) {
                this.nextToken(); // consume ELSE
                this.skipNewlines();
                const stmts = this.parseCaseBody();
                cases.push({ tests: [], isElse: true, statements: stmts });
            } else {
                const tests: CaseTest[] = [];
                tests.push(this.parseCaseTest());
                while (this.peekToken()?.tokenType === TokenType.Comma) {
                    this.nextToken(); // consume ','
                    tests.push(this.parseCaseTest());
                }
                this.skipNewlines();
                const stmts = this.parseCaseBody();
                cases.push({ tests, isElse: false, statements: stmts });
            }
        }

        return new SelectStatement(expression, cases, line);
    }

    private parseCaseTest(): CaseTest {
        // CASE IS <op> expr
        const peek = this.peekToken();
        if (peek?.text?.toUpperCase() === 'IS') {
            this.nextToken(); // consume IS
            this.nextToken(); // consume operator
            const opToken = this.currentToken!;
            let operator: string;
            switch (opToken.tokenType) {
                case TokenType.Equals: operator = '='; break;
                case TokenType.LessThanGreaterThan: operator = '<>'; break;
                case TokenType.LessThan: operator = '<'; break;
                case TokenType.GreaterThan: operator = '>'; break;
                case TokenType.LessThanEquals: operator = '<='; break;
                case TokenType.GreaterThanEquals: operator = '>='; break;
                default: throw this.error(`Expected comparison operator after IS`);
            }
            const expr = this.parseExpression();
            return { kind: 'comparison', operator, expression: expr };
        }

        // Parse first expression
        const expr = this.parseExpression();

        // Check for CASE expr TO expr (range)
        if (this.peekIsKeyword(Keyword.TO)) {
            this.nextToken(); // consume TO
            const high = this.parseExpression();
            return { kind: 'range', low: expr, high };
        }

        // Simple value match
        return { kind: 'value', expression: expr };
    }

    private parseCaseBody(): Statement[] {
        const stmts: Statement[] = [];

        while (true) {
            const peek = this.peekToken();
            if (!peek) break;

            if (peek.tokenType === TokenType.NewLine) {
                this.nextToken();
                continue;
            }

            // Stop before CASE or END (don't consume them)
            if (peek.keyword === Keyword.CASE || peek.keyword === Keyword.END) {
                break;
            }

            this.nextToken();
            if (this.currentToken!.tokenType === TokenType.Comment ||
                this.currentToken!.tokenType === TokenType.Remark) {
                this.skipToEndOfLine();
                continue;
            }
            if (this.currentToken!.tokenType === TokenType.Colon) continue;

            if (this.currentToken!.tokenType === TokenType.Keyword) {
                if (this.peekToken()?.tokenType === TokenType.Equals) {
                    stmts.push(this.parseIdentifierStatement());
                } else {
                    this.pushStmts(stmts, this.parseKeywordStatement());
                }
            } else if (this.isIdentifier(this.currentToken!)) {
                stmts.push(this.parseIdentifierStatement());
            } else if (this.currentToken!.tokenType === TokenType.Error && this.currentToken!.text === '?') {
                stmts.push(this.parsePrint());
            }
        }

        return stmts;
    }

    private parseDim(isShared: boolean): Statement[] {
        const line = this.currentLine();
        this.nextToken();

        // Handle DIM SHARED
        if (this.currentToken?.keyword === Keyword.SHARED) {
            isShared = true;
            this.nextToken();
        }

        const results: Statement[] = [];

        // Loop for comma-separated variables: DIM a, b(10), c AS STRING
        do {
            const name = this.currentToken!.text;
            const dimensions: Expression[] = [];
            const lowerBounds: (Expression | null)[] = [];
            let typeName: string | null = null;

            if (this.peekToken()?.tokenType === TokenType.OpenParentheses) {
                this.nextToken(); // consume '('
                // Parse dimension list, handling "lower TO upper" syntax
                if (this.peekToken()?.tokenType !== TokenType.CloseParentheses) {
                    do {
                        const expr = this.parseExpression();
                        if (this.peekIsKeyword(Keyword.TO)) {
                            this.nextToken(); // consume TO
                            const upper = this.parseExpression();
                            dimensions.push(upper);
                            lowerBounds.push(expr);
                        } else {
                            dimensions.push(expr);
                            lowerBounds.push(null);
                        }
                        if (this.peekToken()?.tokenType === TokenType.Comma) {
                            // Could be next dimension or next variable — peek ahead
                            // If it's a close paren after this, we're inside dim bounds
                            // Otherwise check if next thing after comma is an identifier (new var)
                            this.nextToken(); // consume ','
                        } else {
                            break;
                        }
                    } while (true);
                }
                this.expect(TokenType.CloseParentheses);
            }

            if (this.peekIsKeyword(Keyword.AS)) {
                this.nextToken(); // consume AS
                this.nextToken(); // type name
                typeName = this.currentToken!.text;
            }

            results.push(new DimStatement(name, dimensions, typeName, isShared, line, lowerBounds));

            // Check for comma-separated next variable
            if (this.peekToken()?.tokenType === TokenType.Comma) {
                this.nextToken(); // consume ','
                this.nextToken(); // advance to next variable name
            } else {
                break;
            }
        } while (true);

        return results;
    }

    private parseGoto(): Statement {
        const line = this.currentLine();
        this.nextToken();
        const target = this.parseTarget();
        return new GotoStatement(target, line);
    }

    private parseGosub(): Statement {
        const line = this.currentLine();
        this.nextToken();
        const target = this.parseTarget();
        return new GosubStatement(target, line);
    }

    private parseEnd(): Statement {
        const line = this.currentLine();
        const peek = this.peekToken();

        // END by itself = stop execution
        if (!peek || peek.tokenType === TokenType.NewLine || peek.tokenType === TokenType.Colon) {
            return new EndStatement(line);
        }

        // END IF, END SUB, END FUNCTION, END TYPE, END SELECT — handled by callers
        return new EndStatement(line);
    }

    private parseInput(isLineInput: boolean = false): Statement {
        const line = this.currentLine();

        // INPUT #n, variables → file input
        if (this.peekToken()?.tokenType === TokenType.Hash) {
            this.nextToken(); // consume '#'
            const fileNumber = this.parseExpression();
            if (this.peekToken()?.tokenType === TokenType.Comma) {
                this.nextToken(); // consume ','
            }
            const variables: string[] = [];
            this.nextToken();
            variables.push(this.currentToken!.text);
            while (this.peekToken()?.tokenType === TokenType.Comma) {
                this.nextToken(); // consume ','
                this.nextToken();
                variables.push(this.currentToken!.text);
            }
            return new InputFileStatement(fileNumber, variables, isLineInput, line);
        }

        let prompt: string | null = null;
        let suppressQuestion = false;

        const peek = this.peekToken();
        if (peek?.tokenType === TokenType.String) {
            this.nextToken();
            prompt = this.currentToken!.text.slice(1, -1); // remove quotes
            // Consume ; or , — comma suppresses the ? after prompt
            if (this.peekToken()?.tokenType === TokenType.Comma) {
                suppressQuestion = true;
                this.nextToken();
            } else if (this.peekToken()?.tokenType === TokenType.Semicolon) {
                this.nextToken();
            }
        }

        const variables: string[] = [];
        this.nextToken();
        variables.push(this.currentToken!.text);

        while (this.peekToken()?.tokenType === TokenType.Comma) {
            this.nextToken(); // consume ','
            this.nextToken();
            variables.push(this.currentToken!.text);
        }

        return new InputStatement(prompt, variables, line, isLineInput, suppressQuestion);
    }

    private parseData(): Statement {
        const line = this.currentLine();
        const values: (string | number)[] = [];

        while (this.peekToken() &&
               this.peekToken()!.tokenType !== TokenType.NewLine &&
               this.peekToken()!.tokenType !== TokenType.Comment) {
            this.nextToken();
            if (this.currentToken!.tokenType === TokenType.Comma) continue;

            if (this.currentToken!.tokenType === TokenType.String) {
                values.push(this.currentToken!.text.slice(1, -1));
            } else if (this.currentToken!.tokenType === TokenType.Integer) {
                values.push(parseInt(this.currentToken!.text, 10));
            } else if (this.currentToken!.tokenType === TokenType.Float) {
                values.push(parseFloat(this.currentToken!.text));
            } else if (this.currentToken!.tokenType === TokenType.Dash) {
                // Negative number in DATA
                this.nextToken();
                const negToken = this.currentToken!;
                if (negToken.tokenType === TokenType.Integer) {
                    values.push(-parseInt(negToken.text, 10));
                } else if (negToken.tokenType === TokenType.Float) {
                    values.push(-parseFloat(negToken.text));
                }
            } else {
                // Unquoted string value
                values.push(this.currentToken!.text);
            }
        }

        return new DataStatement(values, line);
    }

    private parseRead(): Statement {
        const line = this.currentLine();
        const variables: string[] = [];
        const targets: { name: string; indices?: Expression[] }[] = [];

        this.nextToken();
        let name = this.currentToken!.text;
        let indices: Expression[] | undefined;
        if (this.peekToken()?.tokenType === TokenType.OpenParentheses) {
            this.nextToken(); // consume '('
            indices = this.parseArgList();
            this.expect(TokenType.CloseParentheses);
        }
        variables.push(name);
        targets.push({ name, indices });

        while (this.peekToken()?.tokenType === TokenType.Comma) {
            this.nextToken(); // consume ','
            this.nextToken();
            name = this.currentToken!.text;
            indices = undefined;
            if (this.peekToken()?.tokenType === TokenType.OpenParentheses) {
                this.nextToken(); // consume '('
                indices = this.parseArgList();
                this.expect(TokenType.CloseParentheses);
            }
            variables.push(name);
            targets.push({ name, indices });
        }

        return new ReadStatement(variables, line, targets);
    }

    private parseCall(): Statement {
        const line = this.currentLine();
        this.nextToken();
        const name = this.currentToken!.text;
        let args: Expression[] = [];

        if (this.peekToken()?.tokenType === TokenType.OpenParentheses) {
            this.nextToken(); // consume '('
            args = this.parseArgList();
            this.expect(TokenType.CloseParentheses);
        }

        return new CallStatement(name, args, line);
    }

    private parseSub(): SubRoutineDeclaration {
        const line = this.currentLine();
        this.nextToken();
        const name = this.currentToken!.text;
        const params = this.parseParamList();
        this.skipNewlines();

        const statements = this.parseBlockStatements((kw) => kw === Keyword.END);
        // Consume END SUB
        this.expectKeyword(Keyword.SUB);

        return new SubRoutineDeclaration(name, params, statements, line);
    }

    private parseFunction(): FunctionDeclaration {
        const line = this.currentLine();
        this.nextToken();
        const name = this.currentToken!.text;
        const params = this.parseParamList();
        this.skipNewlines();

        const statements = this.parseBlockStatements((kw) => kw === Keyword.END);
        // Consume END FUNCTION
        this.expectKeyword(Keyword.FUNCTION);

        return new FunctionDeclaration(name, params, statements, line);
    }

    private parseType(): TypeDeclaration {
        const line = this.currentLine();
        this.nextToken();
        const name = this.currentToken!.text;
        this.skipNewlines();

        const fields: TypeFieldDeclaration[] = [];
        while (this.nextToken()) {
            if (!this.currentToken) break;
            if (this.currentToken.tokenType === TokenType.NewLine) {
                this.skipNewlines();
                continue;
            }
            if (this.currentToken.keyword === Keyword.END) {
                this.expectKeyword(Keyword.TYPE);
                break;
            }

            const fieldName = this.currentToken.text;
            this.expectKeyword(Keyword.AS);
            this.nextToken();
            const typeName = this.currentToken!.text;
            fields.push(new TypeFieldDeclaration(fieldName, typeName, this.currentLine()));
            // Skip trailing comments on the same line
            this.skipToEndOfLine();
        }

        return new TypeDeclaration(name, fields, line);
    }

    private parseDeclare(): void {
        // Skip DECLARE statements — used for forward declarations
        this.skipToEndOfLine();
    }

    private parseConst(): Statement {
        // CONST name = value — uses LetStatement with isConst flag
        const line = this.currentLine();
        this.nextToken();
        const name = this.currentToken!.text;
        this.expect(TokenType.Equals);
        const value = this.parseExpression();
        const stmt = new LetStatement(name, null, value, line);
        stmt.isConst = true;
        return stmt;
    }

    private parseDef(): Statement {
        const line = this.currentLine();
        const peek = this.peekToken();

        // DEF SEG, DEFSNG, DEFDBL, DEFLNG — skip as no-op
        if (!peek || peek.text.toUpperCase().startsWith('FN') === false) {
            this.skipToEndOfLine();
            return new LabelStatement('__DEF__', line);
        }

        // DEF FNname(params) = expression
        this.nextToken(); // consume FNname
        const fullName = this.currentToken!.text; // e.g. "FNSquare"

        const parameters: string[] = [];
        if (this.peekToken()?.tokenType === TokenType.OpenParentheses) {
            this.nextToken(); // consume '('
            while (this.peekToken() && this.peekToken()!.tokenType !== TokenType.CloseParentheses) {
                this.nextToken();
                if (this.currentToken!.tokenType === TokenType.Comma) continue;
                parameters.push(this.currentToken!.text);
            }
            this.expect(TokenType.CloseParentheses);
        }

        this.expect(TokenType.Equals);
        const body = this.parseExpression();
        return new DefFnStatement(fullName, parameters, body, line);
    }

    private parseStatic(): Statement | Statement[] {
        // STATIC var — parsed as DIM but marked as static
        const stmts = this.parseDim(false);
        for (const s of stmts) (s as DimStatement).isStatic = true;
        return stmts;
    }

    private parseErase(): Statement {
        const line = this.currentLine();
        const names: string[] = [];
        this.nextToken();
        names.push(this.currentToken!.text);
        while (this.peekToken()?.tokenType === TokenType.Comma) {
            this.nextToken(); // consume ','
            this.nextToken();
            names.push(this.currentToken!.text);
        }
        // Emit as special call to __ERASE__
        const args = names.map(n => new VariableExpression(n, line));
        return new CallStatement('__ERASE__', args, line);
    }

    private parseExit(): Statement {
        const line = this.currentLine();
        this.nextToken(); // consume FOR/DO/SUB/FUNCTION
        const kind = this.currentToken?.text?.toUpperCase() ?? '';
        // EXIT FOR, EXIT DO, EXIT SUB, EXIT FUNCTION
        return new GotoStatement('__EXIT_' + kind + '__', line);
    }

    private parseRestore(): Statement {
        // RESTORE [label] — reset DATA pointer, optionally to a label
        const line = this.currentLine();
        const peek = this.peekToken();
        if (peek && peek.tokenType !== TokenType.NewLine && peek.tokenType !== TokenType.Colon && peek.tokenType !== TokenType.Comment) {
            this.nextToken();
            const label = this.currentToken!.text;
            return new CallStatement('__RESTORE__', [new LiteralExpression(label, line)], line);
        }
        return new CallStatement('__RESTORE__', [], line);
    }

    private parseSwap(): Statement {
        const line = this.currentLine();
        this.nextToken();
        const var1 = this.currentToken!.text;
        this.expect(TokenType.Comma);
        this.nextToken();
        const var2 = this.currentToken!.text;
        return new CallStatement('__SWAP__', [
            new VariableExpression(var1, line),
            new VariableExpression(var2, line),
        ], line);
    }

    private parseOn(): Statement {
        const line = this.currentLine();
        const peek = this.peekToken();

        // ON ERROR GOTO label
        if (peek?.keyword === Keyword.ERROR) {
            this.nextToken(); // consume ERROR
            this.expectKeyword(Keyword.GOTO);
            this.nextToken(); // consume target
            const target = this.currentToken!.tokenType === TokenType.Integer
                ? parseInt(this.currentToken!.text, 10)
                : this.currentToken!.text;
            return new OnErrorStatement(target, line);
        }

        // ON TIMER(n) GOSUB label
        if (peek?.text?.toUpperCase() === 'TIMER') {
            this.nextToken(); // consume TIMER
            this.expect(TokenType.OpenParentheses);
            const interval = this.parseExpression();
            this.expect(TokenType.CloseParentheses);
            this.expectKeyword(Keyword.GOSUB);
            this.nextToken(); // consume label
            const target = this.currentToken!.tokenType === TokenType.Integer
                ? parseInt(this.currentToken!.text, 10)
                : this.currentToken!.text;
            return new CallStatement('__ON_TIMER__', [
                interval, new LiteralExpression(target, line),
            ], line);
        }

        // ON KEY(n) GOSUB label
        if (peek?.text?.toUpperCase() === 'KEY') {
            this.nextToken(); // consume KEY
            this.expect(TokenType.OpenParentheses);
            const keyNum = this.parseExpression();
            this.expect(TokenType.CloseParentheses);
            this.expectKeyword(Keyword.GOSUB);
            this.nextToken(); // consume label
            const target = this.currentToken!.tokenType === TokenType.Integer
                ? parseInt(this.currentToken!.text, 10)
                : this.currentToken!.text;
            return new CallStatement('__ON_KEY__', [
                keyNum, new LiteralExpression(target, line),
            ], line);
        }

        // ON expr GOTO label1, label2, ...
        // ON expr GOSUB label1, label2, ...
        const expr = this.parseExpression();
        const isGosub = this.currentToken?.keyword === Keyword.GOSUB ||
                        this.peekToken()?.keyword === Keyword.GOSUB;

        // Consume GOTO or GOSUB keyword
        if (this.peekToken()?.keyword === Keyword.GOTO || this.peekToken()?.keyword === Keyword.GOSUB) {
            this.nextToken();
        }

        const targets: (string | number)[] = [];
        this.nextToken();
        targets.push(this.currentToken!.tokenType === TokenType.Integer
            ? parseInt(this.currentToken!.text, 10)
            : this.currentToken!.text);

        while (this.peekToken()?.tokenType === TokenType.Comma) {
            this.nextToken(); // consume ','
            this.nextToken();
            targets.push(this.currentToken!.tokenType === TokenType.Integer
                ? parseInt(this.currentToken!.text, 10)
                : this.currentToken!.text);
        }

        return new OnGotoStatement(expr, targets, isGosub, line);
    }

    private parseLineCommand(): Statement {
        const line = this.currentLine();
        const peek = this.peekToken();

        // LINE INPUT / LINE INPUT #n
        if (peek?.keyword === Keyword.INPUT) {
            this.nextToken(); // consume INPUT
            const stmt = this.parseInput(true);
            if (stmt instanceof InputStatement) {
                stmt.isLineInput = true;
            }
            return stmt;
        }

        // LINE (x1,y1)-(x2,y2) [, color [, B|BF [, style]]]
        const [x1, y1] = this.parseCoordinate();

        // Expect '-'
        if (this.peekToken()?.tokenType !== TokenType.Dash) {
            throw this.error('Expected - between coordinates in LINE');
        }
        this.nextToken(); // consume '-'

        const [x2, y2] = this.parseCoordinate();

        const args: Expression[] = [x1, y1, x2, y2];

        // Optional: , color
        if (this.peekToken()?.tokenType === TokenType.Comma) {
            this.nextToken(); // consume ','
            // Color may be omitted before style: LINE (0,0)-(100,100), , B
            if (this.peekToken()?.tokenType === TokenType.Comma) {
                args.push(new LiteralExpression(15, line)); // default color
            } else {
                args.push(this.parseExpression());
            }

            // Optional: , B or BF
            if (this.peekToken()?.tokenType === TokenType.Comma) {
                this.nextToken(); // consume ','
                this.nextToken(); // consume B or BF
                const styleText = this.currentToken!.text.toUpperCase();
                if (styleText === 'B') {
                    // Check if next is F (BF parsed as two tokens)
                    if (this.peekToken()?.text?.toUpperCase() === 'F') {
                        this.nextToken();
                        args.push(new LiteralExpression('BF', line));
                    } else {
                        args.push(new LiteralExpression('B', line));
                    }
                } else if (styleText === 'BF') {
                    args.push(new LiteralExpression('BF', line));
                }
            }
        }

        return new SystemCommand(SystemCommandType.Line, args, line);
    }

    private parseCoordinate(): [Expression, Expression] {
        // Parse (x, y) coordinate pair
        if (this.peekToken()?.tokenType !== TokenType.OpenParentheses) {
            throw this.error('Expected ( for coordinate');
        }
        this.nextToken(); // consume '('
        const x = this.parseExpression();
        if (this.peekToken()?.tokenType !== TokenType.Comma) {
            throw this.error('Expected , in coordinate pair');
        }
        this.nextToken(); // consume ','
        const y = this.parseExpression();
        if (this.peekToken()?.tokenType !== TokenType.CloseParentheses) {
            throw this.error('Expected ) after coordinate');
        }
        this.nextToken(); // consume ')'
        return [x, y];
    }

    private parseCircle(): Statement {
        // CIRCLE (x,y), radius [, color [, start, end [, aspect]]]
        const line = this.currentLine();
        const [x, y] = this.parseCoordinate();
        const args: Expression[] = [x, y];

        // , radius
        if (this.peekToken()?.tokenType === TokenType.Comma) {
            this.nextToken(); // consume ','
            args.push(this.parseExpression());
        }

        // , color
        if (this.peekToken()?.tokenType === TokenType.Comma) {
            this.nextToken(); // consume ','
            if (this.peekToken()?.tokenType === TokenType.Comma) {
                args.push(new LiteralExpression(15, line)); // default color
            } else {
                args.push(this.parseExpression());
            }
        }

        // , start, end, aspect (optional - skip remaining args)
        while (this.peekToken()?.tokenType === TokenType.Comma) {
            this.nextToken(); // consume ','
            if (this.peekToken()?.tokenType === TokenType.Comma) {
                // Omitted arg (e.g., CIRCLE (x,y), r, c, , , aspect) — use undefined placeholder
                args.push(new LiteralExpression(undefined as any, line));
            } else {
                args.push(this.parseExpression());
            }
        }

        return new SystemCommand(SystemCommandType.Circle, args, line);
    }

    private parseWindowCommand(): Statement {
        // WINDOW [(x1,y1)-(x2,y2)]
        const line = this.currentLine();
        if (this.peekToken()?.tokenType === TokenType.OpenParentheses) {
            const [x1, y1] = this.parseCoordinate();
            // Expect '-'
            if (this.peekToken()?.tokenType !== TokenType.Dash) {
                throw this.error('Expected - between coordinates in WINDOW');
            }
            this.nextToken(); // consume '-'
            const [x2, y2] = this.parseCoordinate();
            return new SystemCommand(SystemCommandType.Window, [x1, y1, x2, y2], line);
        }
        // WINDOW with no args resets coordinate system
        return new SystemCommand(SystemCommandType.Window, [], line);
    }

    private parseViewCommand(): Statement {
        // VIEW PRINT [topRow TO bottomRow]
        const line = this.currentLine();
        if (this.peekToken()?.keyword === Keyword.PRINT) {
            this.nextToken(); // consume PRINT
            const args: Expression[] = [];
            // Optional row range
            if (this.peekToken() != null &&
                this.peekToken()?.tokenType !== TokenType.NewLine &&
                this.peekToken()?.tokenType !== TokenType.Colon) {
                args.push(this.parseExpression()); // topRow
                if (this.peekToken()?.keyword === Keyword.TO) {
                    this.nextToken(); // consume TO
                    args.push(this.parseExpression()); // bottomRow
                }
            }
            return new SystemCommand(SystemCommandType.View, args, line);
        }
        // Plain VIEW (graphics viewport) — parse as generic system command
        return this.parseSystemCommand(SystemCommandType.View);
    }

    private parsePaintCommand(): Statement {
        // PAINT (x,y) [, color [, borderColor]]
        const line = this.currentLine();
        const [x, y] = this.parseCoordinate();
        const args: Expression[] = [x, y];

        // , color
        if (this.peekToken()?.tokenType === TokenType.Comma) {
            this.nextToken(); // consume ','
            args.push(this.parseExpression());
        }

        // , borderColor
        if (this.peekToken()?.tokenType === TokenType.Comma) {
            this.nextToken(); // consume ','
            args.push(this.parseExpression());
        }

        return new SystemCommand(SystemCommandType.Paint, args, line);
    }

    private parsePset(cmdType: SystemCommandType = SystemCommandType.Pset): Statement {
        // PSET/PRESET (x,y) [, color]
        const line = this.currentLine();
        const [x, y] = this.parseCoordinate();
        const args: Expression[] = [x, y];

        // , color
        if (this.peekToken()?.tokenType === TokenType.Comma) {
            this.nextToken(); // consume ','
            args.push(this.parseExpression());
        }

        return new SystemCommand(cmdType, args, line);
    }

    private parseGraphicsGet(): Statement {
        // GET (x1,y1)-(x2,y2), arrayName
        const line = this.currentLine();
        const [x1, y1] = this.parseCoordinate();

        // Expect '-'
        if (this.peekToken()?.tokenType !== TokenType.Dash) {
            throw this.error('Expected - between coordinates in GET');
        }
        this.nextToken(); // consume '-'

        const [x2, y2] = this.parseCoordinate();
        const args: Expression[] = [x1, y1, x2, y2];

        // , arrayName
        if (this.peekToken()?.tokenType === TokenType.Comma) {
            this.nextToken(); // consume ','
            args.push(this.parseExpression());
        }

        return new SystemCommand(SystemCommandType.Get, args, line);
    }

    private parseGraphicsPut(): Statement {
        // PUT (x,y), arrayName [, action]
        const line = this.currentLine();
        const [x, y] = this.parseCoordinate();
        const args: Expression[] = [x, y];

        // , arrayName
        if (this.peekToken()?.tokenType === TokenType.Comma) {
            this.nextToken(); // consume ','
            args.push(this.parseExpression());
        }

        // , action (PSET, PRESET, AND, OR, XOR)
        if (this.peekToken()?.tokenType === TokenType.Comma) {
            this.nextToken(); // consume ','
            this.nextToken(); // consume action keyword
            args.push(new LiteralExpression(this.currentToken!.text.toUpperCase(), line));
        }

        return new SystemCommand(SystemCommandType.Put, args, line);
    }

    private parseOpen(): Statement {
        // OPEN file$ FOR mode AS #n
        const line = this.currentLine();
        const fileName = this.parseExpression();

        // Expect FOR
        this.expectKeyword(Keyword.FOR);
        this.nextToken();
        const modeText = this.currentToken!.text.toUpperCase();
        let mode: FileMode;
        switch (modeText) {
            case 'INPUT': mode = 'INPUT'; break;
            case 'OUTPUT': mode = 'OUTPUT'; break;
            case 'APPEND': mode = 'APPEND'; break;
            case 'RANDOM': mode = 'RANDOM'; break;
            case 'BINARY': mode = 'BINARY'; break;
            default: throw this.error(`Unknown file mode: ${modeText}`);
        }

        // Expect AS
        this.expectKeyword(Keyword.AS);

        // Optional #
        if (this.peekToken()?.tokenType === TokenType.Hash) {
            this.nextToken(); // consume '#'
        }
        const fileNumber = this.parseExpression();

        // Optional LEN = n (for RANDOM mode)
        let recordLength: Expression | null = null;
        if (this.peekToken()?.text?.toUpperCase() === 'LEN') {
            this.nextToken(); // consume LEN
            this.expect(TokenType.Equals);
            recordLength = this.parseExpression();
        }

        return new OpenFileStatement(fileName, mode, fileNumber, line, recordLength);
    }

    private parseFileGet(): Statement {
        // GET #n [, recnum]
        const line = this.currentLine();
        this.nextToken(); // consume '#'
        const args: Expression[] = [this.parseExpression()]; // file number
        if (this.peekToken()?.tokenType === TokenType.Comma) {
            this.nextToken(); // consume ','
            args.push(this.parseExpression()); // record number
        }
        return new CallStatement('__GET_FILE__', args, line);
    }

    private parseFilePut(): Statement {
        // PUT #n [, recnum]
        const line = this.currentLine();
        this.nextToken(); // consume '#'
        const args: Expression[] = [this.parseExpression()]; // file number
        if (this.peekToken()?.tokenType === TokenType.Comma) {
            this.nextToken(); // consume ','
            args.push(this.parseExpression()); // record number
        }
        return new CallStatement('__PUT_FILE__', args, line);
    }

    private parseField(): Statement {
        // FIELD #n, width AS var$, width AS var$, ...
        const line = this.currentLine();
        if (this.peekToken()?.tokenType === TokenType.Hash) {
            this.nextToken(); // consume '#'
        }
        const args: Expression[] = [this.parseExpression()]; // file number
        while (this.peekToken()?.tokenType === TokenType.Comma) {
            this.nextToken(); // consume ','
            const width = this.parseExpression();
            this.expectKeyword(Keyword.AS);
            this.nextToken(); // variable name
            const varName = this.currentToken!.text;
            args.push(width);
            args.push(new LiteralExpression(varName, line));
        }
        return new CallStatement('__FIELD__', args, line);
    }

    private parseLRSet(which: string): Statement {
        // LSET var$ = expr  /  RSET var$ = expr
        const line = this.currentLine();
        this.nextToken(); // variable name
        const varName = this.currentToken!.text;
        this.expect(TokenType.Equals);
        const value = this.parseExpression();
        return new CallStatement('__' + which + '__', [new LiteralExpression(varName, line), value], line);
    }

    private parseClose(): Statement {
        const line = this.currentLine();
        const fileNumbers: Expression[] = [];

        // CLOSE with no args closes all files
        // CLOSE #1, #2, ...
        while (this.peekToken() &&
               this.peekToken()!.tokenType !== TokenType.NewLine &&
               this.peekToken()!.tokenType !== TokenType.Colon) {
            if (this.peekToken()!.tokenType === TokenType.Hash) {
                this.nextToken(); // consume '#'
            }
            fileNumbers.push(this.parseExpression());
            if (this.peekToken()?.tokenType === TokenType.Comma) {
                this.nextToken(); // consume ','
            } else {
                break;
            }
        }

        return new CloseFileStatement(fileNumbers, line);
    }

    private parseDefType(): Statement {
        // DEFINT A-Z — parse letter range for integer coercion
        const line = this.currentLine();
        const args: Expression[] = [];
        // Read tokens until end of line to extract letter range (e.g., "A-Z", "I-N")
        while (this.peekToken() && this.peekToken()!.tokenType !== TokenType.NewLine) {
            this.nextToken();
            if (!this.currentToken) break;
            const text = this.currentToken.text.toUpperCase();
            // Look for pattern like "A-Z" or single letter "A"
            if (/^[A-Z]$/.test(text)) {
                let startChar = text.charCodeAt(0);
                let endChar = startChar;
                // Check for dash followed by end letter
                const dash = this.peekToken();
                if (dash && dash.text === '-') {
                    this.nextToken(); // consume '-'
                    this.nextToken(); // consume end letter
                    if (this.currentToken && /^[A-Z]$/i.test(this.currentToken.text)) {
                        endChar = this.currentToken.text.toUpperCase().charCodeAt(0);
                    }
                }
                args.push(new LiteralExpression(startChar, line));
                args.push(new LiteralExpression(endChar, line));
            }
            // Skip commas between ranges
        }
        if (args.length === 0) {
            // Fallback: default to A-Z if we couldn't parse
            this.skipToEndOfLine();
            return new LabelStatement('__DEFTYPE__', line);
        }
        return new CallStatement('__DEFINT__', args, line);
    }

    private parseOption(): Statement {
        // OPTION BASE 0|1
        const line = this.currentLine();
        this.nextToken(); // consume 'BASE' (or whatever follows OPTION)
        const expr = this.parseExpression();
        return new CallStatement('__OPTION_BASE__', [expr], line);
    }

    private parseWrite(): Statement {
        const line = this.currentLine();
        const expressions: Expression[] = [];
        let fileNumber: Expression | undefined;

        // Check for WRITE #n, (file output)
        if (this.peekToken()?.tokenType === TokenType.Hash) {
            this.nextToken(); // consume #
            fileNumber = this.parseExpression();
            this.expect(TokenType.Comma);
        }

        while (this.peekToken() &&
               this.peekToken()!.tokenType !== TokenType.NewLine &&
               this.peekToken()!.tokenType !== TokenType.Comment) {
            if (this.peekToken()!.tokenType === TokenType.Comma) {
                this.nextToken(); // consume comma
                continue;
            }
            expressions.push(this.parseExpression());
        }

        return new WriteStatement(expressions, line, fileNumber);
    }

    private parseResume(): Statement {
        const line = this.currentLine();
        const peek = this.peekToken();

        // RESUME with no args — resume at the statement that caused the error
        if (!peek || peek.tokenType === TokenType.NewLine || peek.tokenType === TokenType.Comment) {
            return new ResumeStatement('current', null, line);
        }

        // RESUME NEXT
        if (peek.text.toUpperCase() === 'NEXT') {
            this.nextToken();
            return new ResumeStatement('next', null, line);
        }

        // RESUME label/line
        this.nextToken();
        const target = this.currentToken!.tokenType === TokenType.Integer
            ? parseInt(this.currentToken!.text, 10)
            : this.currentToken!.text;
        return new ResumeStatement('label', target, line);
    }

    private parseSystemCommand(cmdType: SystemCommandType): Statement {
        const line = this.currentLine();
        const args: Expression[] = [];
        let expectArg = true;

        while (this.peekToken() &&
               this.peekToken()!.tokenType !== TokenType.NewLine &&
               this.peekToken()!.tokenType !== TokenType.Colon &&
               this.peekToken()!.tokenType !== TokenType.Comment) {
            if (this.peekToken()!.tokenType === TokenType.Comma) {
                this.nextToken(); // skip comma
                // Insert placeholder for missing arg (e.g., COLOR , bg)
                if (expectArg) {
                    args.push(new LiteralExpression(undefined as any, line));
                }
                expectArg = true;
                continue;
            }
            args.push(this.parseExpression());
            expectArg = false;
        }

        return new SystemCommand(cmdType, args, line);
    }

    // ── Expression Parsing ─────────────────────────────────────
    // Precedence (lowest to highest):
    // 1. OR, XOR
    // 2. AND
    // 3. NOT (unary)
    // 4. =, <>, <, >, <=, >=
    // 5. +, - (additive)
    // 6. MOD
    // 7. \ (integer division)
    // 8. *, / (multiplicative)
    // 9. - (unary negation)
    // 10. ^ (exponent)

    private parseExpression(): Expression {
        return this.parseImpExpr();
    }

    private parseImpExpr(): Expression {
        let left = this.parseEqvExpr();

        while (this.peekIsKeyword(Keyword.IMP)) {
            this.nextToken();
            const right = this.parseEqvExpr();
            left = new BinaryExpression(left, right, BinaryOperationType.Imp, left.line);
        }

        return left;
    }

    private parseEqvExpr(): Expression {
        let left = this.parseOrExpr();

        while (this.peekIsKeyword(Keyword.EQV)) {
            this.nextToken();
            const right = this.parseOrExpr();
            left = new BinaryExpression(left, right, BinaryOperationType.Eqv, left.line);
        }

        return left;
    }

    private parseOrExpr(): Expression {
        let left = this.parseAndExpr();

        while (this.peekIsKeyword(Keyword.OR) || this.peekIsKeyword(Keyword.XOR)) {
            this.nextToken();
            const op = this.currentToken!.keyword === Keyword.OR
                ? BinaryOperationType.Or : BinaryOperationType.Xor;
            const right = this.parseAndExpr();
            left = new BinaryExpression(left, right, op, left.line);
        }

        return left;
    }

    private parseAndExpr(): Expression {
        let left = this.parseNotExpr();

        while (this.peekIsKeyword(Keyword.AND)) {
            this.nextToken();
            const right = this.parseNotExpr();
            left = new BinaryExpression(left, right, BinaryOperationType.And, left.line);
        }

        return left;
    }

    private parseNotExpr(): Expression {
        if (this.peekIsKeyword(Keyword.NOT)) {
            this.nextToken();
            const line = this.currentLine();
            const operand = this.parseComparisonExpr();
            return new UnaryExpression('not', operand, line);
        }
        return this.parseComparisonExpr();
    }

    private parseComparisonExpr(): Expression {
        let left = this.parseAdditiveExpr();

        while (true) {
            const peek = this.peekToken();
            if (!peek) break;

            let op: BinaryOperationType | null = null;
            switch (peek.tokenType) {
                case TokenType.Equals: op = BinaryOperationType.Equal; break;
                case TokenType.LessThanGreaterThan: op = BinaryOperationType.NotEqual; break;
                case TokenType.LessThan: op = BinaryOperationType.LessThan; break;
                case TokenType.GreaterThan: op = BinaryOperationType.GreaterThan; break;
                case TokenType.LessThanEquals: op = BinaryOperationType.LessThanOrEqual; break;
                case TokenType.GreaterThanEquals: op = BinaryOperationType.GreaterThanOrEqual; break;
            }

            if (op === null) break;
            this.nextToken();
            const right = this.parseAdditiveExpr();
            left = new BinaryExpression(left, right, op, left.line);
        }

        return left;
    }

    private parseAdditiveExpr(): Expression {
        let left = this.parseModExpr();

        while (true) {
            const peek = this.peekToken();
            if (!peek) break;

            let op: BinaryOperationType | null = null;
            if (peek.tokenType === TokenType.Plus) {
                op = BinaryOperationType.Add;
            } else if (peek.tokenType === TokenType.Dash) {
                op = BinaryOperationType.Subtract;
            }

            if (op === null) break;
            this.nextToken();
            const right = this.parseModExpr();
            left = new BinaryExpression(left, right, op, left.line);
        }

        return left;
    }

    private parseModExpr(): Expression {
        let left = this.parseIntDivExpr();

        while (this.peekIsKeyword(Keyword.MOD)) {
            this.nextToken();
            const right = this.parseIntDivExpr();
            left = new BinaryExpression(left, right, BinaryOperationType.Modulo, left.line);
        }

        return left;
    }

    private parseIntDivExpr(): Expression {
        let left = this.parseMultiplicativeExpr();

        while (this.peekToken()?.tokenType === TokenType.Backslash) {
            this.nextToken();
            const right = this.parseMultiplicativeExpr();
            left = new BinaryExpression(left, right, BinaryOperationType.IntegerDivide, left.line);
        }

        return left;
    }

    private parseMultiplicativeExpr(): Expression {
        let left = this.parseUnaryExpr();

        while (true) {
            const peek = this.peekToken();
            if (!peek) break;

            let op: BinaryOperationType | null = null;
            if (peek.tokenType === TokenType.Star) {
                op = BinaryOperationType.Multiply;
            } else if (peek.tokenType === TokenType.ForwardSlash) {
                op = BinaryOperationType.Divide;
            }

            if (op === null) break;
            this.nextToken();
            const right = this.parseUnaryExpr();
            left = new BinaryExpression(left, right, op, left.line);
        }

        return left;
    }

    private parseUnaryExpr(): Expression {
        const peek = this.peekToken();

        if (peek?.tokenType === TokenType.Dash) {
            this.nextToken();
            const line = this.currentLine();
            const operand = this.parseExponentExpr();
            return new UnaryExpression('negate', operand, line);
        }

        return this.parseExponentExpr();
    }

    private parseExponentExpr(): Expression {
        let left = this.parsePrimaryExpr();

        if (this.peekToken()?.tokenType === TokenType.Caret) {
            this.nextToken();
            // Right-associative: recurse on self
            const right = this.parseUnaryExpr();
            left = new BinaryExpression(left, right, BinaryOperationType.Exponent, left.line);
        }

        return left;
    }

    private parsePrimaryExpr(): Expression {
        this.nextToken();
        const token = this.currentToken!;
        const line = this.currentLine();

        switch (token.tokenType) {
            case TokenType.Integer: {
                let value: number;
                const upper = token.text.toUpperCase();
                if (upper.startsWith('&H')) {
                    value = parseInt(upper.slice(2).replace(/&$/, ''), 16) || 0;
                } else if (upper.startsWith('&O')) {
                    value = parseInt(upper.slice(2), 8) || 0;
                } else {
                    value = parseInt(token.text, 10);
                }
                return new LiteralExpression(value, line);
            }

            case TokenType.Float:
                return new LiteralExpression(parseFloat(token.text), line);

            case TokenType.String:
                return new LiteralExpression(token.text.slice(1, -1), line);

            case TokenType.OpenParentheses: {
                const expr = this.parseExpression();
                this.expect(TokenType.CloseParentheses);
                return expr;
            }

            case TokenType.Keyword: {
                // Handle keywords used as identifiers in expressions (e.g., NOT)
                if (token.keyword === Keyword.NOT) {
                    const operand = this.parseComparisonExpr();
                    return new UnaryExpression('not', operand, line);
                }
                // Some keywords are also function names (e.g., TIMER, INKEY$)
                const name = token.text;
                if (this.peekToken()?.tokenType === TokenType.OpenParentheses) {
                    this.nextToken(); // consume '('
                    const args = this.parseArgList();
                    this.expect(TokenType.CloseParentheses);
                    return new CallExpression(name, args, line);
                }
                return new VariableExpression(name, line);
            }

            case TokenType.Identifier:
            case TokenType.StringIdentifier:
            case TokenType.IntegerIdentifier:
            case TokenType.LongIdentifier:
            case TokenType.SingleIdentifier:
            case TokenType.DoubleIdentifier: {
                const name = token.text;

                // Check for function call or array access: name(args)
                if (this.peekToken()?.tokenType === TokenType.OpenParentheses) {
                    this.nextToken(); // consume '('
                    const args = this.parseArgList();
                    this.expect(TokenType.CloseParentheses);

                    // Check for member access after array element: arr(i).field
                    if (this.peekToken()?.tokenType === TokenType.Dot) {
                        this.nextToken(); // consume '.'
                        this.nextToken(); // field name
                        const field = this.currentToken!.text;
                        return new CallExpression(name, args, line, field);
                    }

                    return new CallExpression(name, args, line);
                }

                // Check for member access: name.field
                if (this.peekToken()?.tokenType === TokenType.Dot) {
                    this.nextToken(); // consume '.'
                    this.nextToken(); // field name
                    const field = this.currentToken!.text;
                    return new CallExpression(name + '.' + field, [], line);
                }

                return new VariableExpression(name, line);
            }

            case TokenType.Dash: {
                // Unary minus at start of expression
                const operand = this.parsePrimaryExpr();
                return new UnaryExpression('negate', operand, line);
            }

            default:
                throw this.error(`Unexpected token in expression: ${token.text} (${token.tokenType})`);
        }
    }

    // ── Helpers ─────────────────────────────────────────────────

    private parseArgList(): Expression[] {
        const args: Expression[] = [];
        if (this.peekToken()?.tokenType === TokenType.CloseParentheses) {
            return args;
        }

        args.push(this.parseExpression());
        while (this.peekToken()?.tokenType === TokenType.Comma) {
            this.nextToken(); // consume ','
            args.push(this.parseExpression());
        }

        return args;
    }

    private parseParamList(): VariableDeclaration[] {
        const params: VariableDeclaration[] = [];

        if (this.peekToken()?.tokenType !== TokenType.OpenParentheses) {
            return params;
        }
        this.nextToken(); // consume '('

        if (this.peekToken()?.tokenType === TokenType.CloseParentheses) {
            this.nextToken(); // consume ')'
            return params;
        }

        while (true) {
            this.nextToken();
            const name = this.currentToken!.text;
            let typeName: string | null = null;

            // Handle array parameter: name()
            if (this.peekToken()?.tokenType === TokenType.OpenParentheses) {
                this.nextToken(); // consume '('
                // Skip any contents between parens (e.g., empty or dimensions)
                if (this.peekToken()?.tokenType !== TokenType.CloseParentheses) {
                    this.parseArgList(); // consume but ignore
                }
                this.expect(TokenType.CloseParentheses);
            }

            if (this.peekIsKeyword(Keyword.AS)) {
                this.nextToken(); // consume AS
                this.nextToken(); // type name — may be a keyword like ANY
                typeName = this.currentToken!.text;
            }

            params.push(new VariableDeclaration(name, typeName, this.currentLine()));

            if (this.peekToken()?.tokenType === TokenType.Comma) {
                this.nextToken(); // consume ','
            } else {
                break;
            }
        }

        this.expect(TokenType.CloseParentheses);
        return params;
    }

    private parseSingleLineStatements(): Statement[] {
        const stmts: Statement[] = [];

        while (this.peekToken() &&
               this.peekToken()!.tokenType !== TokenType.NewLine &&
               this.peekToken()!.tokenType !== TokenType.Comment &&
               !this.peekIsKeyword(Keyword.ELSE)) {

            if (this.peekToken()!.tokenType === TokenType.Colon) {
                this.nextToken(); // skip colon
                continue;
            }

            this.nextToken();

            if (this.currentToken!.tokenType === TokenType.Keyword) {
                if (this.peekToken()?.tokenType === TokenType.Equals) {
                    stmts.push(this.parseIdentifierStatement());
                } else {
                    this.pushStmts(stmts, this.parseKeywordStatement());
                }
            } else if (this.isIdentifier(this.currentToken!)) {
                stmts.push(this.parseIdentifierStatement());
            } else if (this.currentToken!.tokenType === TokenType.Integer) {
                // GOTO shorthand: THEN 100
                stmts.push(new GotoStatement(parseInt(this.currentToken!.text, 10), this.currentLine()));
            }
        }

        return stmts;
    }

    private parseBlockStatements(endCondition: (kw: Keyword) => boolean): Statement[] {
        const stmts: Statement[] = [];

        while (this.nextToken()) {
            if (!this.currentToken) break;
            const tt = this.currentToken.tokenType;

            if (tt === TokenType.NewLine) {
                this.skipNewlines();
                continue;
            }

            if (tt === TokenType.Comment || tt === TokenType.Remark) {
                const meta = this.checkMetacommand(this.currentToken.text);
                if (meta) { stmts.push(meta); }
                this.skipToEndOfLine();
                continue;
            }

            if (tt === TokenType.Colon) continue;

            if (tt === TokenType.Keyword && this.currentToken.keyword === Keyword.REM) {
                const meta = this.checkRemMetacommand();
                if (meta) { stmts.push(meta); }
                this.skipToEndOfLine();
                continue;
            }

            if (tt === TokenType.Keyword) {
                const kw = this.currentToken.keyword;
                if (kw !== null && endCondition(kw)) {
                    // For END keyword, only terminate if followed by IF/SUB/FUNCTION/SELECT/TYPE
                    // Standalone END is a valid statement (EndStatement)
                    if (kw === Keyword.END) {
                        const peek = this.peekToken();
                        const nextKw = peek?.keyword;
                        if (nextKw === Keyword.IF || nextKw === Keyword.SUB ||
                            nextKw === Keyword.FUNCTION || nextKw === Keyword.SELECT ||
                            nextKw === Keyword.TYPE) {
                            return stmts;
                        }
                        // Standalone END — parse as EndStatement
                    } else {
                        return stmts;
                    }
                }
                // Keywords used as variable names: keyword = expr
                if (this.peekToken()?.tokenType === TokenType.Equals) {
                    stmts.push(this.parseIdentifierStatement());
                    continue;
                }
                this.pushStmts(stmts, this.parseKeywordStatement());
                continue;
            }

            if (tt === TokenType.Integer) {
                // Line number label
                const lineNum = parseInt(this.currentToken.text, 10);
                stmts.push(new LabelStatement(lineNum, this.currentLine()));
                if (this.peekToken() && this.peekToken()!.tokenType !== TokenType.NewLine) {
                    continue; // parse the statement after the line number
                }
                continue;
            }

            if (this.isIdentifier(this.currentToken)) {
                // Check for text label (identifier followed by colon)
                if (this.peekToken()?.tokenType === TokenType.Colon) {
                    const labelName = this.currentToken.text;
                    const labelLine = this.currentLine();
                    this.nextToken(); // consume ':'
                    stmts.push(new LabelStatement(labelName, labelLine));
                    continue;
                }
                stmts.push(this.parseIdentifierStatement());
                continue;
            }

            // ? shorthand for PRINT
            if (tt === TokenType.Error && this.currentToken.text === '?') {
                stmts.push(this.parsePrint());
                continue;
            }
        }

        return stmts;
    }

    private parseTarget(): string | number {
        if (this.currentToken!.tokenType === TokenType.Integer) {
            return parseInt(this.currentToken!.text, 10);
        }
        return this.currentToken!.text;
    }

    // ── Token utilities ────────────────────────────────────────

    private nextToken(): boolean {
        this.pos++;
        if (this.pos < this.tokens.length) {
            this.currentToken = this.tokens[this.pos];
            // Trigger keyword detection
            if (this.currentToken.tokenType === TokenType.Identifier) {
                this.currentToken.keyword; // side-effect: promotes to Keyword type
            }
            return true;
        }
        this.currentToken = null;
        return false;
    }

    private peekToken(): Token | null {
        const nextPos = this.pos + 1;
        if (nextPos < this.tokens.length) {
            const token = this.tokens[nextPos];
            if (token.tokenType === TokenType.Identifier) {
                token.keyword; // trigger keyword detection
            }
            return token;
        }
        return null;
    }

    private skipNewlines(): void {
        while (this.peekToken()?.tokenType === TokenType.NewLine) {
            this.nextToken();
        }
    }

    /** Check if comment text contains $DYNAMIC or $STATIC metacommand. */
    private checkMetacommand(text: string): Statement | null {
        const upper = text.toUpperCase();
        if (upper.includes('$DYNAMIC')) {
            return new CallStatement('__$DYNAMIC__', [], this.currentLine());
        }
        if (upper.includes('$STATIC')) {
            return new CallStatement('__$STATIC__', [], this.currentLine());
        }
        return null;
    }

    /** Check remaining tokens after REM for $DYNAMIC/$STATIC. */
    private checkRemMetacommand(): Statement | null {
        // Collect text of all tokens remaining on this line (without advancing pos)
        let text = '';
        for (let i = this.pos + 1; i < this.tokens.length; i++) {
            const tok = this.tokens[i];
            if (tok.tokenType === TokenType.NewLine) break;
            text += tok.text;
        }
        const upper = text.toUpperCase();
        if (upper.includes('$DYNAMIC')) {
            return new CallStatement('__$DYNAMIC__', [], this.currentLine());
        }
        if (upper.includes('$STATIC')) {
            return new CallStatement('__$STATIC__', [], this.currentLine());
        }
        return null;
    }

    private skipToEndOfLine(): void {
        while (this.peekToken() && this.peekToken()!.tokenType !== TokenType.NewLine) {
            this.nextToken();
        }
    }

    private expect(type: TokenType): void {
        this.nextToken();
        if (!this.currentToken || this.currentToken.tokenType !== type) {
            throw this.error(`Expected ${type} but got ${this.currentToken?.text ?? 'EOF'}`);
        }
    }

    private expectKeyword(kw: Keyword): void {
        this.nextToken();
        if (!this.currentToken) {
            throw this.error(`Expected ${kw} but got EOF`);
        }
        // Trigger keyword detection
        if (this.currentToken.tokenType === TokenType.Identifier) {
            this.currentToken.keyword;
        }
        if (this.currentToken.keyword !== kw) {
            throw this.error(`Expected ${kw} but got ${this.currentToken.text}`);
        }
    }

    private expectIdentifierName(): string {
        if (!this.currentToken) throw this.error('Expected identifier but got EOF');
        if (this.isIdentifier(this.currentToken)) {
            return this.currentToken.text;
        }
        throw this.error(`Expected identifier but got ${this.currentToken.text}`);
    }

    private peekIsKeyword(kw: Keyword): boolean {
        const peek = this.peekToken();
        if (!peek) return false;
        return peek.keyword === kw;
    }

    private isIdentifier(token: Token): boolean {
        return token.tokenType === TokenType.Identifier ||
               token.tokenType === TokenType.StringIdentifier ||
               token.tokenType === TokenType.IntegerIdentifier ||
               token.tokenType === TokenType.LongIdentifier ||
               token.tokenType === TokenType.SingleIdentifier ||
               token.tokenType === TokenType.DoubleIdentifier;
    }

    private currentLine(): number {
        return this.currentToken?.sourceInfo.startLine.lineNumber ?? 0;
    }

    private error(message: string): ParseError {
        const line = this.currentToken?.sourceInfo.startLine.lineNumber ?? 0;
        const col = this.currentToken?.sourceInfo.startLine.lineOffset ?? 0;
        const err = new ParseError(`Parse error at line ${line + 1}, col ${col + 1}: ${message}`);
        err.line = line + 1;
        err.col = col + 1;
        return err;
    }

    /**
     * Parse with error recovery: catches errors, skips to next line, and continues.
     * Returns the module declaration along with any collected errors.
     */
    parseWithRecovery(): { module: ModuleDeclaration; errors: ParseError[] } {
        const statements: Statement[] = [];
        const subRoutines: SubRoutineDeclaration[] = [];
        const functions: FunctionDeclaration[] = [];
        const types: TypeDeclaration[] = [];
        const errors: ParseError[] = [];

        this.skipNewlines();

        while (this.nextToken()) {
            if (!this.currentToken) break;

            const tt = this.currentToken.tokenType;

            if (tt === TokenType.NewLine) {
                this.skipNewlines();
                continue;
            }

            if (tt === TokenType.Comment || tt === TokenType.Remark) {
                const meta = this.checkMetacommand(this.currentToken.text);
                if (meta) { statements.push(meta); }
                this.skipToEndOfLine();
                continue;
            }

            if (tt === TokenType.Keyword && this.currentToken.keyword === Keyword.REM) {
                const meta = this.checkRemMetacommand();
                if (meta) { statements.push(meta); }
                this.skipToEndOfLine();
                continue;
            }

            try {
                if (tt === TokenType.Keyword) {
                    const kw = this.currentToken.keyword;

                    if (this.peekToken()?.tokenType === TokenType.Equals) {
                        statements.push(this.parseIdentifierStatement());
                        continue;
                    }

                    if (kw === Keyword.SUB) {
                        subRoutines.push(this.parseSub());
                        continue;
                    }
                    if (kw === Keyword.FUNCTION) {
                        functions.push(this.parseFunction());
                        continue;
                    }
                    if (kw === Keyword.TYPE) {
                        types.push(this.parseType());
                        continue;
                    }
                    if (kw === Keyword.DECLARE) {
                        this.parseDeclare();
                        continue;
                    }

                    this.pushStmts(statements, this.parseKeywordStatement());
                    continue;
                }

                if (tt === TokenType.Integer) {
                    const lineNum = parseInt(this.currentToken.text, 10);
                    const line = this.currentLine();
                    statements.push(new LabelStatement(lineNum, line));
                    if (this.peekToken() && this.peekToken()!.tokenType !== TokenType.NewLine) {
                        this.nextToken();
                        if (this.currentToken!.tokenType === TokenType.Keyword) {
                            this.pushStmts(statements, this.parseKeywordStatement());
                        } else if (this.isIdentifier(this.currentToken!)) {
                            statements.push(this.parseIdentifierStatement());
                        }
                    }
                    continue;
                }

                if (this.isIdentifier(this.currentToken)) {
                    if (this.peekToken()?.tokenType === TokenType.Colon) {
                        const labelName = this.currentToken.text;
                        const labelLine = this.currentLine();
                        this.nextToken();
                        statements.push(new LabelStatement(labelName, labelLine));
                        continue;
                    }
                    statements.push(this.parseIdentifierStatement());
                    continue;
                }

                if (tt === TokenType.Error && this.currentToken.text === '?') {
                    statements.push(this.parsePrint());
                    continue;
                }
            } catch (e: unknown) {
                if (e instanceof ParseError) {
                    errors.push(e);
                } else if (e instanceof Error) {
                    const pe = new ParseError(e.message);
                    pe.line = this.currentToken?.sourceInfo.startLine.lineNumber
                        ? this.currentToken.sourceInfo.startLine.lineNumber + 1 : 1;
                    pe.col = 1;
                    errors.push(pe);
                }
                // Skip to next line for recovery
                this.skipToEndOfLine();
                continue;
            }
        }

        const module = new ModuleDeclaration(statements, subRoutines, functions, types, 0);
        return { module, errors };
    }
}

export class ParseError extends Error {
    line: number = 0;
    col: number = 0;

    constructor(message: string) {
        super(message);
        this.name = 'ParseError';
    }
}
