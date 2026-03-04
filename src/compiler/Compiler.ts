// Compiler — walks the AST and emits JavaScript code.
// The emitted code depends on QBRuntime for built-in functions and I/O.

import ModuleDeclaration from '../language/syntax/ModuleDeclaration';
import Statement from '../language/syntax/Statement';
import Expression from '../language/syntax/Expression';
import SyntaxType from '../language/syntax/SyntaxType';
import BinaryOperationType from '../language/syntax/BinaryOperationType';
import LoopStatementType from '../language/syntax/LoopStatementType';
import SystemCommandType from '../language/syntax/SystemCommandType';
import PrintStatement from '../language/syntax/PrintStatement';
import LetStatement from '../language/syntax/LetStatement';
import DimStatement from '../language/syntax/DimStatement';
import IfStatement from '../language/syntax/IfStatement';
import ForLoopStatement from '../language/syntax/ForLoopStatement';
import LoopStatement from '../language/syntax/LoopStatement';
import SelectStatement, { CaseTest } from '../language/syntax/SelectStatement';
import GotoStatement from '../language/syntax/GotoStatement';
import GosubStatement from '../language/syntax/GosubStatement';
import CallStatement from '../language/syntax/CallStatement';
import InputStatement from '../language/syntax/InputStatement';
import DataStatement from '../language/syntax/DataStatement';
import ReadStatement from '../language/syntax/ReadStatement';
import OnGotoStatement from '../language/syntax/OnGotoStatement';
import WriteStatement from '../language/syntax/WriteStatement';
import DefFnStatement from '../language/syntax/DefFnStatement';
import OnErrorStatement from '../language/syntax/OnErrorStatement';
import ResumeStatement from '../language/syntax/ResumeStatement';
import SystemCommand from '../language/syntax/SystemCommand';
import OpenFileStatement from '../language/syntax/OpenFileStatement';
import CloseFileStatement from '../language/syntax/CloseFileStatement';
import PrintFileStatement from '../language/syntax/PrintFileStatement';
import InputFileStatement from '../language/syntax/InputFileStatement';
import LabelStatement from '../language/syntax/LabelStatement';
import LiteralExpression from '../language/syntax/LiteralExpression';
import VariableExpression from '../language/syntax/VariableExpression';
import BinaryExpression from '../language/syntax/BinaryExpression';
import UnaryExpression from '../language/syntax/UnaryExpression';
import CallExpression from '../language/syntax/CallExpression';
import SubRoutineDeclaration from '../language/syntax/SubRoutineDeclaration';
import FunctionDeclaration from '../language/syntax/FunctionDeclaration';
import TypeDeclaration from '../language/syntax/TypeDeclaration';
import ClearScreenStatement from '../language/syntax/ClearScreenStatement';

export interface CompileResult {
    code: string;
    errors: string[];
}

export default class Compiler {
    private output: string[] = [];
    private indent = 0;
    private errors: string[] = [];
    private labels = new Set<string>();
    private dataValues: (string | number)[] = [];
    private usesGoto = false;
    private usesGosub = false;
    private usesOnError = false;
    // Prescan data: SUB/FUNCTION name → parameter names
    private subParams: Map<string, string[]> = new Map();
    // Current SUB/FUNCTION being compiled (null = module level)
    private compilingSubName: string | null = null;
    // Per-SUB/FUNCTION GOTO/GOSUB tracking
    private subUsesGoto: Map<string, boolean> = new Map();
    private subUsesGosub: Map<string, boolean> = new Map();

    compile(module: ModuleDeclaration): CompileResult {
        this.output = [];
        this.errors = [];
        this.labels.clear();
        this.dataValues = [];
        this.usesGoto = false;
        this.usesGosub = false;
        this.usesOnError = false;
        this.subParams.clear();
        this.compilingSubName = null;
        this.subUsesGoto.clear();
        this.subUsesGosub.clear();

        // Pre-scan: collect labels, DATA values, check for GOTO/GOSUB/ON ERROR
        this.prescan(module);

        this.emit('// Compiled from QBasic by jbasic compiler');
        this.emit('const { QBRuntime } = require("./QBRuntime");');
        this.emit('');
        this.emit('async function main() {');
        this.indent++;
        this.emit('const qb = new QBRuntime();');

        // Emit DATA values
        if (this.dataValues.length > 0) {
            const dataStr = this.dataValues.map(v =>
                typeof v === 'string' ? JSON.stringify(v) : String(v)
            ).join(', ');
            this.emit(`qb.setData([${dataStr}]);`);
        }

        this.emit('');

        // Register TYPE declarations
        for (const type of module.types) {
            this.compileType(type);
        }

        // Register SUB/FUNCTION declarations
        for (const sub of module.subRoutines) {
            this.compileSubRoutine(sub);
        }
        for (const fn of module.functions) {
            this.compileFunction(fn);
        }

        // Emit main body
        if (this.usesGoto || this.usesGosub) {
            this.compileWithGoto(module.statements);
        } else {
            this.compileStatements(module.statements);
        }

        this.indent--;
        this.emit('}');
        this.emit('');
        this.emit('main().catch(e => { console.error(e.message); process.exit(1); });');

        return { code: this.output.join('\n'), errors: this.errors };
    }

    // ── Pre-scan ─────────────────────────────────────────────

    private prescan(module: ModuleDeclaration): void {
        this.prescanStatements(module.statements);
        for (const sub of module.subRoutines) {
            const key = sub.name.toUpperCase();
            this.subParams.set(key, sub.parameters.map(p => p.name.toUpperCase()));
            // Track per-SUB GOTO/GOSUB usage
            const savedGoto = this.usesGoto;
            const savedGosub = this.usesGosub;
            this.usesGoto = false;
            this.usesGosub = false;
            this.prescanStatements(sub.statements);
            this.subUsesGoto.set(key, this.usesGoto);
            this.subUsesGosub.set(key, this.usesGosub);
            this.usesGoto = savedGoto;
            this.usesGosub = savedGosub;
        }
        for (const fn of module.functions) {
            const key = fn.name.toUpperCase();
            this.subParams.set(key, fn.parameters.map(p => p.name.toUpperCase()));
            const savedGoto = this.usesGoto;
            const savedGosub = this.usesGosub;
            this.usesGoto = false;
            this.usesGosub = false;
            this.prescanStatements(fn.statements);
            this.subUsesGoto.set(key, this.usesGoto);
            this.subUsesGosub.set(key, this.usesGosub);
            this.usesGoto = savedGoto;
            this.usesGosub = savedGosub;
        }
    }

    private prescanStatements(stmts: Statement[]): void {
        for (const stmt of stmts) {
            switch (stmt.syntaxType) {
                case SyntaxType.Label: {
                    const s = stmt as LabelStatement;
                    this.labels.add(String(s.label));
                    break;
                }
                case SyntaxType.Data: {
                    const s = stmt as DataStatement;
                    this.dataValues.push(...s.values);
                    break;
                }
                case SyntaxType.Goto:
                    this.usesGoto = true;
                    break;
                case SyntaxType.Gosub:
                    this.usesGosub = true;
                    this.usesGoto = true;
                    break;
                case SyntaxType.OnGoto: {
                    const s = stmt as OnGotoStatement;
                    if (s.isGosub) this.usesGosub = true;
                    this.usesGoto = true;
                    break;
                }
                case SyntaxType.OnError:
                    this.usesOnError = true;
                    this.usesGoto = true;
                    break;
                case SyntaxType.Call: {
                    const cs = stmt as CallStatement;
                    const cn = cs.name.toUpperCase();
                    if (cn === '__ON_TIMER__' || cn === '__ON_KEY__') {
                        this.usesGosub = true;
                        this.usesGoto = true;
                    }
                    break;
                }
                case SyntaxType.IfStatement: {
                    const s = stmt as IfStatement;
                    this.prescanStatements(s.thenStatements);
                    for (const c of s.elseIfClauses) this.prescanStatements(c.statements);
                    this.prescanStatements(s.elseStatements);
                    break;
                }
                case SyntaxType.ForLoop: {
                    const s = stmt as ForLoopStatement;
                    this.prescanStatements(s.statements);
                    break;
                }
                case SyntaxType.Loop: {
                    const s = stmt as LoopStatement;
                    this.prescanStatements(s.statements);
                    break;
                }
                case SyntaxType.SelectCase: {
                    const s = stmt as SelectStatement;
                    for (const c of s.cases) this.prescanStatements(c.statements);
                    break;
                }
            }
        }
    }

    // ── Code emission ────────────────────────────────────────

    private emit(line: string): void {
        const prefix = '    '.repeat(this.indent);
        this.output.push(prefix + line);
    }

    private emitBlank(): void {
        this.output.push('');
    }

    // ── GOTO/GOSUB state machine ─────────────────────────────
    // When GOTO/GOSUB is present, we emit a while/switch state machine.

    private compileWithGoto(stmts: Statement[]): void {
        // Flatten statements into labeled sections.
        // Labels AND GOSUB statements create section breaks.
        // After a GOSUB, a synthetic return-label section starts for the code that follows.
        const sections: { label: string; stmts: Statement[] }[] = [];
        let currentLabel = '__start__';
        let currentStmts: Statement[] = [];

        for (const stmt of stmts) {
            if (stmt.syntaxType === SyntaxType.Label) {
                if (currentStmts.length > 0 || currentLabel === '__start__') {
                    sections.push({ label: currentLabel, stmts: currentStmts });
                    currentStmts = [];
                }
                currentLabel = String((stmt as LabelStatement).label);
            } else if (stmt.syntaxType === SyntaxType.Gosub) {
                // GOSUB creates a section break — the GOSUB itself goes into the current section
                currentStmts.push(stmt);
                sections.push({ label: currentLabel, stmts: currentStmts });
                currentStmts = [];
                // Next section is the GOSUB return point
                currentLabel = `__gosub_ret_${stmt.line}`;
            } else if (stmt.syntaxType === SyntaxType.OnGoto && (stmt as OnGotoStatement).isGosub) {
                currentStmts.push(stmt);
                sections.push({ label: currentLabel, stmts: currentStmts });
                currentStmts = [];
                currentLabel = `__ongosub_ret_${stmt.line}`;
            } else {
                currentStmts.push(stmt);
            }
        }
        sections.push({ label: currentLabel, stmts: currentStmts });

        if (this.usesGosub) {
            this.emit('const __gosubStack = [];');
        }
        if (this.usesOnError) {
            this.emit('let __errorHandler = null;');
        }
        this.emit('let __pc = "__start__";');
        this.emit('let __running = true;');
        this.emit('while (__running) {');
        this.indent++;
        // Timer event check (module-level only)
        if (!this.compilingSubName && this.usesGosub) {
            this.emit('{ const __evt = qb.checkTimerEvent();');
            this.emit('  if (__evt) { __gosubStack.push(__pc); __pc = __evt; continue; } }');
        }
        if (this.usesOnError) {
            this.emit('try {');
            this.indent++;
        }
        this.emit('switch (__pc) {');

        for (const section of sections) {
            this.emit(`case ${JSON.stringify(section.label)}:`);
            this.indent++;

            for (const stmt of section.stmts) {
                this.compileStatement(stmt);
            }

            // Fall through to next section
            const idx = sections.indexOf(section);
            if (idx < sections.length - 1) {
                this.emit(`__pc = ${JSON.stringify(sections[idx + 1].label)};`);
                this.emit('break;');
            } else {
                this.emit('__running = false;');
                this.emit('break;');
            }
            this.indent--;
        }

        this.emit('default: __running = false; break;');
        this.emit('}');
        if (this.usesOnError) {
            this.indent--;
            this.emit('} catch (__e) {');
            this.indent++;
            this.emit('if (__errorHandler) {');
            this.indent++;
            this.emit('qb.errCode = __e.errorCode || 5;');
            this.emit('qb.errLine = __e.line || 0;');
            this.emit('__pc = __errorHandler; break;');
            this.indent--;
            this.emit('} else { throw __e; }');
            this.indent--;
            this.emit('}');
        }
        this.indent--;
        this.emit('}');
    }

    // ── Statement compilation ────────────────────────────────

    private compileStatements(stmts: Statement[]): void {
        for (const stmt of stmts) {
            this.compileStatement(stmt);
        }
    }

    private compileStatement(stmt: Statement): void {
        switch (stmt.syntaxType) {
            case SyntaxType.PrintStatement:
                this.compilePrint(stmt as PrintStatement);
                break;
            case SyntaxType.LetStatement:
                this.compileLet(stmt as LetStatement);
                break;
            case SyntaxType.DimStatement:
                this.compileDim(stmt as DimStatement);
                break;
            case SyntaxType.IfStatement:
                this.compileIf(stmt as IfStatement);
                break;
            case SyntaxType.ForLoop:
                this.compileFor(stmt as ForLoopStatement);
                break;
            case SyntaxType.Loop:
                this.compileLoop(stmt as LoopStatement);
                break;
            case SyntaxType.SelectCase:
                this.compileSelect(stmt as SelectStatement);
                break;
            case SyntaxType.Goto:
                this.compileGoto(stmt as GotoStatement);
                break;
            case SyntaxType.Gosub:
                this.compileGosub(stmt as GosubStatement);
                break;
            case SyntaxType.Return:
                this.compileReturn();
                break;
            case SyntaxType.Call:
                this.compileCall(stmt as CallStatement);
                break;
            case SyntaxType.Input:
                this.compileInput(stmt as InputStatement);
                break;
            case SyntaxType.Read:
                this.compileRead(stmt as ReadStatement);
                break;
            case SyntaxType.ClearScreen: {
                const clsS = stmt as ClearScreenStatement;
                if (clsS.mode) {
                    this.emit(`qb.cls(${this.compileExpr(clsS.mode)});`);
                } else {
                    this.emit('qb.cls();');
                }
                break;
            }
            case SyntaxType.End:
                if (this.usesGoto) {
                    this.emit('__running = false; break;');
                } else {
                    this.emit('return;');
                }
                break;
            case SyntaxType.Label:
                // Handled in prescan/compileWithGoto
                break;
            case SyntaxType.Data:
                // Pre-collected in prescan
                break;
            case SyntaxType.SystemCommand:
                this.compileSystemCommand(stmt as SystemCommand);
                break;
            case SyntaxType.OnGoto:
                this.compileOnGoto(stmt as OnGotoStatement);
                break;
            case SyntaxType.Write:
                this.compileWrite(stmt as WriteStatement);
                break;
            case SyntaxType.DefFn:
                this.compileDefFn(stmt as DefFnStatement);
                break;
            case SyntaxType.OnError:
                this.compileOnError(stmt as OnErrorStatement);
                break;
            case SyntaxType.Resume:
                this.compileResume(stmt as ResumeStatement);
                break;
            case SyntaxType.OpenFile:
                this.compileOpenFile(stmt as OpenFileStatement);
                break;
            case SyntaxType.CloseFile:
                this.compileCloseFile(stmt as CloseFileStatement);
                break;
            case SyntaxType.PrintFile:
                this.compilePrintFile(stmt as PrintFileStatement);
                break;
            case SyntaxType.InputFile:
            case SyntaxType.LineInputFile:
                this.compileInputFile(stmt as InputFileStatement);
                break;
            default:
                this.emit(`// Unsupported: ${stmt.syntaxType}`);
        }
    }

    // ── PRINT ────────────────────────────────────────────────

    private compilePrint(stmt: PrintStatement): void {
        if (stmt.formatString) {
            const fmt = this.compileExpr(stmt.formatString);
            const vals = stmt.expressions.map(e => this.compileExpr(e)).join(', ');
            this.emit(`qb.print(qb.formatUsing(${fmt}, [${vals}]));`);
            if (stmt.newline) this.emit('qb.print("\\n");');
            return;
        }

        const parts: string[] = [];
        for (let i = 0; i < stmt.expressions.length; i++) {
            const expr = stmt.expressions[i];
            // Check for comma tab marker (parser inserts '\t' literal for commas)
            if (expr.syntaxType === SyntaxType.Literal && (expr as LiteralExpression).value === '\t') {
                parts.push('qb.printCommaTab()');
                continue;
            }
            // Check if this is a TAB/SPC call
            if (expr.syntaxType === SyntaxType.CallExpression) {
                const ce = expr as CallExpression;
                const name = ce.name.toUpperCase();
                if (name === 'TAB' && ce.args.length > 0) {
                    parts.push(`qb.printTab(${this.compileExpr(ce.args[0])})`);
                    continue;
                }
                if (name === 'SPC' && ce.args.length > 0) {
                    parts.push(`qb.printSpc(${this.compileExpr(ce.args[0])})`);
                    continue;
                }
            }
            parts.push(`qb.formatNumber(${this.compileExpr(expr)})`);
        }

        if (parts.length === 0 && stmt.newline) {
            this.emit('qb.print("\\n");');
        } else if (parts.length > 0) {
            this.emit(`qb.print(${parts.join(' + ')});`);
            if (stmt.newline) this.emit('qb.print("\\n");');
        }
    }

    // ── LET ──────────────────────────────────────────────────

    private compileLet(stmt: LetStatement): void {
        const val = this.compileExpr(stmt.value);
        const name = stmt.variableName.toUpperCase();

        // MID$ assignment
        if (name === 'MID$' && stmt.arrayIndices && stmt.arrayIndices.length >= 3) {
            const varExpr = this.compileExpr(stmt.arrayIndices[0]);
            const start = this.compileExpr(stmt.arrayIndices[1]);
            const len = this.compileExpr(stmt.arrayIndices[2]);
            // varExpr is a variable name expression — we need the name string
            if (stmt.arrayIndices[0].syntaxType === SyntaxType.Variable) {
                const varName = (stmt.arrayIndices[0] as VariableExpression).name.toUpperCase();
                this.emit(`qb.midAssign(${JSON.stringify(varName)}, ${start}, ${len}, ${val});`);
            }
            return;
        }

        if (stmt.arrayIndices && stmt.arrayIndices.length > 0) {
            // Array element assignment
            const indices = stmt.arrayIndices.map(e => this.compileExpr(e)).join(', ');
            this.emit(`qb.setArray(${JSON.stringify(name)}, [${indices}], ${val});`);
        } else {
            this.emit(`qb.setVar(${JSON.stringify(name)}, ${val});`);
        }
    }

    // ── DIM ──────────────────────────────────────────────────

    private compileDim(stmt: DimStatement): void {
        const name = stmt.name.toUpperCase();

        // Handle SHARED
        if (stmt.isShared) {
            if (this.compilingSubName) {
                // SHARED inside SUB/FUNCTION — marks variable as shared (reads/writes global)
                this.emit(`qb.addShared(${JSON.stringify(name)});`);
                return;
            } else {
                // DIM SHARED at module level — persists across all SUB calls
                this.emit(`qb.addDimShared(${JSON.stringify(name)});`);
            }
        }

        // Handle STATIC
        if (stmt.isStatic && this.compilingSubName) {
            this.emit(`qb.declareStatic(${JSON.stringify(this.compilingSubName)}, ${JSON.stringify(name)});`);
            return;
        }

        if (stmt.dimensions.length > 0) {
            const dims = stmt.dimensions.map(e => this.compileExpr(e) + ' + 1').join(', ');
            const hasLB = stmt.lowerBounds.some(b => b !== null);
            const lbStr = hasLB
                ? `, [${stmt.lowerBounds.map(b => b ? this.compileExpr(b) : 'qb.optionBase').join(', ')}]`
                : '';

            if (stmt.typeName) {
                // TYPE array: dim compound field arrays
                this.emit(`qb.dimTypeArray(${JSON.stringify(name)}, ${JSON.stringify(stmt.typeName)}, [${dims}]${lbStr});`);
            } else {
                this.emit(`qb.dimArray(${JSON.stringify(name)}, [${dims}]${lbStr});`);
            }
        } else if (stmt.typeName) {
            // Scalar TYPE variable
            this.emit(`qb.dimTypeVar(${JSON.stringify(name)}, ${JSON.stringify(stmt.typeName)});`);
        }
    }

    // ── IF ───────────────────────────────────────────────────

    private compileIf(stmt: IfStatement): void {
        this.emit(`if (${this.compileTruthy(stmt.condition)}) {`);
        this.indent++;
        this.compileStatements(stmt.thenStatements);
        this.indent--;

        for (const clause of stmt.elseIfClauses) {
            this.emit(`} else if (${this.compileTruthy(clause.condition)}) {`);
            this.indent++;
            this.compileStatements(clause.statements);
            this.indent--;
        }

        if (stmt.elseStatements.length > 0) {
            this.emit('} else {');
            this.indent++;
            this.compileStatements(stmt.elseStatements);
            this.indent--;
        }

        this.emit('}');
    }

    // ── FOR ──────────────────────────────────────────────────

    private compileFor(stmt: ForLoopStatement): void {
        const v = JSON.stringify(stmt.variable.toUpperCase());
        const start = this.compileExpr(stmt.start);
        const end = this.compileExpr(stmt.end);
        const step = stmt.step ? this.compileExpr(stmt.step) : '1';

        this.emit(`qb.setVar(${v}, ${start});`);
        this.emit(`{ const __step = ${step}; const __end = ${end};`);
        this.emit(`while ((__step > 0 && qb.getVar(${v}) <= __end) || (__step < 0 && qb.getVar(${v}) >= __end)) {`);
        this.indent++;
        this.compileStatements(stmt.statements);
        this.emit(`qb.setVar(${v}, Number(qb.getVar(${v})) + __step);`);
        this.indent--;
        this.emit('} }');
    }

    // ── DO/WHILE/LOOP ────────────────────────────────────────

    private compileLoop(stmt: LoopStatement): void {
        const cond = this.compileTruthy(stmt.condition);

        switch (stmt.loopType) {
            case LoopStatementType.While:
                // WHILE cond ... WEND
                this.emit(`while (${cond}) {`);
                this.indent++;
                this.compileStatements(stmt.statements);
                this.indent--;
                this.emit('}');
                break;
            case LoopStatementType.DoWhile:
                // DO WHILE cond ... LOOP
                this.emit(`while (${cond}) {`);
                this.indent++;
                this.compileStatements(stmt.statements);
                this.indent--;
                this.emit('}');
                break;
            case LoopStatementType.DoUntil:
                // DO UNTIL cond ... LOOP
                this.emit(`while (!(${cond})) {`);
                this.indent++;
                this.compileStatements(stmt.statements);
                this.indent--;
                this.emit('}');
                break;
            case LoopStatementType.LoopWhile:
                // DO ... LOOP WHILE cond
                this.emit('do {');
                this.indent++;
                this.compileStatements(stmt.statements);
                this.indent--;
                this.emit(`} while (${cond});`);
                break;
            case LoopStatementType.LoopUntil:
                // DO ... LOOP UNTIL cond
                this.emit('do {');
                this.indent++;
                this.compileStatements(stmt.statements);
                this.indent--;
                this.emit(`} while (!(${cond}));`);
                break;
        }
    }

    // ── SELECT CASE ──────────────────────────────────────────

    private compileSelect(stmt: SelectStatement): void {
        const testVar = '__select_' + stmt.line;
        this.emit(`{ const ${testVar} = ${this.compileExpr(stmt.expression)};`);

        let first = true;
        for (const clause of stmt.cases) {
            if (clause.isElse) {
                this.emit('} else {');
            } else {
                const conditions = clause.tests.map(test => this.compileCaseTest(testVar, test));
                const keyword = first ? 'if' : '} else if';
                this.emit(`${keyword} (${conditions.join(' || ')}) {`);
            }
            this.indent++;
            this.compileStatements(clause.statements);
            this.indent--;
            first = false;
        }

        if (stmt.cases.length > 0) this.emit('}');
        this.emit('}');
    }

    private compileCaseTest(testVar: string, test: CaseTest): string {
        switch (test.kind) {
            case 'value':
                return `${testVar} === ${this.compileExpr(test.expression)}`;
            case 'range':
                return `(${testVar} >= ${this.compileExpr(test.low)} && ${testVar} <= ${this.compileExpr(test.high)})`;
            case 'comparison': {
                const op = this.mapComparisonOp(test.operator);
                return `${testVar} ${op} ${this.compileExpr(test.expression)}`;
            }
        }
    }

    private mapComparisonOp(op: string): string {
        switch (op) {
            case '=': return '===';
            case '<>': return '!==';
            case '<': return '<';
            case '>': return '>';
            case '<=': return '<=';
            case '>=': return '>=';
            default: return op;
        }
    }

    // ── GOTO/GOSUB ───────────────────────────────────────────

    private compileGoto(stmt: GotoStatement): void {
        const target = String(stmt.target);
        // EXIT FOR/DO/SUB/FUNCTION are encoded as GOTO __EXIT_*
        if (target === '__EXIT_FOR__') {
            this.emit('break; // EXIT FOR');
        } else if (target === '__EXIT_DO__') {
            this.emit('break; // EXIT DO');
        } else if (target === '__EXIT_SUB__') {
            if (this.compilingSubName) {
                this.emit(`qb.saveStatics(${JSON.stringify(this.compilingSubName)});`);
            }
            this.emit('qb.popScope(__wb);');
            this.emit('return; // EXIT SUB');
        } else if (target === '__EXIT_FUNCTION__') {
            if (this.compilingSubName) {
                const retName = this.compilingSubName;
                const retExpr = `qb.getVar(${JSON.stringify(retName)})`;
                this.emit(`{ const __ret = ${retExpr};`);
                this.emit(`qb.saveStatics(${JSON.stringify(retName)});`);
                this.emit('qb.popScope(__wb);');
                this.emit('return __ret; } // EXIT FUNCTION');
            } else {
                this.emit('return; // EXIT FUNCTION');
            }
        } else {
            this.emit(`__pc = ${JSON.stringify(target)}; break;`);
        }
    }

    private compileGosub(stmt: GosubStatement): void {
        // In state machine mode, push a return label and goto
        const returnLabel = `__gosub_ret_${stmt.line}`;
        this.labels.add(returnLabel);
        this.emit(`__gosubStack.push(${JSON.stringify(returnLabel)});`);
        this.emit(`__pc = ${JSON.stringify(String(stmt.target))}; break;`);
        // We need to also create a section for the return label
        // This is handled implicitly since we add it to labels
    }

    private compileReturn(): void {
        if (this.usesGosub) {
            this.emit('if (__gosubStack.length > 0) { __pc = __gosubStack.pop(); break; }');
        } else {
            this.emit('return;');
        }
    }

    // ── ON n GOTO/GOSUB ──────────────────────────────────────

    private compileOnGoto(stmt: OnGotoStatement): void {
        const expr = this.compileExpr(stmt.expression);
        this.emit(`{ const __n = Math.trunc(${expr});`);
        for (let i = 0; i < stmt.targets.length; i++) {
            const target = String(stmt.targets[i]);
            const keyword = i === 0 ? 'if' : '} else if';
            this.emit(`${keyword} (__n === ${i + 1}) {`);
            this.indent++;
            if (stmt.isGosub) {
                const retLabel = `__ongosub_ret_${stmt.line}`;
                this.emit(`__gosubStack.push(${JSON.stringify(retLabel)});`);
            }
            this.emit(`__pc = ${JSON.stringify(target)}; break;`);
            this.indent--;
        }
        if (stmt.targets.length > 0) this.emit('}');
        this.emit('}');
    }

    // ── CALL (SUB invocation and special built-ins) ──────────

    private compileCall(stmt: CallStatement): void {
        const name = stmt.name.toUpperCase();
        const args = stmt.args.map(e => this.compileExpr(e)).join(', ');

        switch (name) {
            case '__RESTORE__':
                this.emit('qb.restore();');
                break;
            case '__ERROR__':
                this.emit(`throw new Error("Runtime error " + ${args});`);
                break;
            case '__ERASE__':
                for (const arg of stmt.args) {
                    if (arg.syntaxType === SyntaxType.Variable) {
                        this.emit(`qb.eraseArray(${JSON.stringify((arg as VariableExpression).name.toUpperCase())});`);
                    }
                }
                break;
            case '__SWAP__':
                if (stmt.args.length === 2) {
                    const a = stmt.args[0] as VariableExpression;
                    const b = stmt.args[1] as VariableExpression;
                    if (a.syntaxType === SyntaxType.Variable && b.syntaxType === SyntaxType.Variable) {
                        this.emit(`qb.swap(${JSON.stringify(a.name.toUpperCase())}, ${JSON.stringify(b.name.toUpperCase())});`);
                    }
                }
                break;
            case '__OPTION_BASE__':
                this.emit(`qb.optionBase = ${args};`);
                break;
            case '__DRAW__':
                this.emit(`qb.drawCmd(${args});`);
                break;
            case '__KILL__':
                this.emit(`qb.killFile(${args});`);
                break;
            case '__NAME__':
                this.emit(`qb.nameFile(${args});`);
                break;
            case '__CLEAR__':
                this.emit('qb.clearAll();');
                break;
            case '__$DYNAMIC__':
                this.emit('qb.setAllocMode("dynamic");');
                break;
            case '__$STATIC__':
                this.emit('qb.setAllocMode("static");');
                break;
            case '__ON_TIMER__': {
                const interval = this.compileExpr(stmt.args[0]);
                const target = this.extractLabelTarget(stmt.args[1]);
                this.emit(`qb.onTimerSet(${interval}, ${JSON.stringify(target)});`);
                break;
            }
            case '__ON_KEY__': {
                const keyNum = this.compileExpr(stmt.args[0]);
                const target = this.extractLabelTarget(stmt.args[1]);
                this.emit(`qb.onKeySet(${keyNum}, ${JSON.stringify(target)});`);
                break;
            }
            case '__TIMER_ON__': this.emit('qb.timerOn();'); break;
            case '__TIMER_OFF__': this.emit('qb.timerOff();'); break;
            case '__TIMER_STOP__': this.emit('qb.timerStop();'); break;
            case '__KEY_ON__': this.emit('qb.keyOn();'); break;
            case '__KEY_OFF__': this.emit('qb.keyOff();'); break;
            case '__KEY_STOP__': this.emit('qb.keyStop();'); break;
            case '__FIELD__': {
                // FIELD #channel, width1 AS var1$, width2 AS var2$, ...
                this.emit(`qb.fieldCmd(${args});`);
                break;
            }
            case '__GET_FILE__': {
                this.emit(`qb.getFileRecord(${args});`);
                break;
            }
            case '__PUT_FILE__': {
                this.emit(`qb.putFileRecord(${args});`);
                break;
            }
            case '__LSET__': {
                // args: varName (as string literal), value
                if (stmt.args.length >= 2 && stmt.args[0].syntaxType === SyntaxType.Variable) {
                    const varName = (stmt.args[0] as VariableExpression).name.toUpperCase();
                    this.emit(`qb.lset(${JSON.stringify(varName)}, String(${this.compileExpr(stmt.args[1])}));`);
                } else {
                    this.emit(`qb.lset(${args});`);
                }
                break;
            }
            case '__RSET__': {
                if (stmt.args.length >= 2 && stmt.args[0].syntaxType === SyntaxType.Variable) {
                    const varName = (stmt.args[0] as VariableExpression).name.toUpperCase();
                    this.emit(`qb.rset(${JSON.stringify(varName)}, String(${this.compileExpr(stmt.args[1])}));`);
                } else {
                    this.emit(`qb.rset(${args});`);
                }
                break;
            }
            default: {
                // User SUB call — emit with writeback info and array aliasing
                const paramNames = this.subParams.get(name);
                if (paramNames) {
                    // Build writeback array and detect array params
                    const wbParts: string[] = [];
                    const arrayAliases: { callerName: string; paramName: string }[] = [];
                    for (let i = 0; i < stmt.args.length; i++) {
                        const arg = stmt.args[i];
                        const paramName = i < paramNames.length ? paramNames[i] : null;
                        // Check for array pass-by-ref: CallExpression with 0 args (e.g. arr())
                        if (paramName && arg.syntaxType === SyntaxType.CallExpression) {
                            const ce = arg as CallExpression;
                            if (ce.args.length === 0) {
                                // Array by-ref
                                arrayAliases.push({ callerName: ce.name.toUpperCase(), paramName });
                                wbParts.push('null');
                                continue;
                            }
                        }
                        if (paramName && arg.syntaxType === SyntaxType.Variable) {
                            const callerName = (arg as VariableExpression).name.toUpperCase();
                            wbParts.push(`{param: ${JSON.stringify(paramName)}, caller: ${JSON.stringify(callerName)}}`);
                        } else {
                            wbParts.push('null');
                        }
                    }
                    // Emit array aliases before call
                    for (const alias of arrayAliases) {
                        this.emit(`qb.aliasArray(${JSON.stringify(alias.callerName)}, ${JSON.stringify(alias.paramName)});`);
                    }
                    const compiledArgs = stmt.args.map(e => this.compileExpr(e));
                    const callArgs = compiledArgs.length > 0
                        ? compiledArgs.join(', ') + ', [' + wbParts.join(', ') + ']'
                        : '[' + wbParts.join(', ') + ']';
                    this.emit(`await __sub_${this.sanitizeName(name)}(${callArgs});`);
                    // Remove array aliases after call
                    for (const alias of arrayAliases) {
                        this.emit(`qb.removeAlias(${JSON.stringify(alias.paramName)});`);
                    }
                } else {
                    // Unknown SUB — emit without writebacks
                    const callArgs = args ? args + ', undefined' : 'undefined';
                    this.emit(`await __sub_${this.sanitizeName(name)}(${callArgs});`);
                }
                break;
            }
        }
    }

    // ── INPUT ────────────────────────────────────────────────

    private compileInput(stmt: InputStatement): void {
        const prompt = stmt.prompt ? JSON.stringify(stmt.prompt) : '""';
        const suppress = stmt.suppressQuestion ? 'true' : 'false';

        if (stmt.variables.length === 1) {
            const v = JSON.stringify(stmt.variables[0].toUpperCase());
            if (stmt.variables[0].endsWith('$')) {
                this.emit(`qb.setVar(${v}, await qb.input(${prompt}, ${suppress}));`);
            } else {
                this.emit(`qb.setVar(${v}, qb.val(await qb.input(${prompt}, ${suppress})));`);
            }
        } else {
            this.emit(`{ const __inp = (await qb.input(${prompt}, ${suppress})).split(",");`);
            for (let i = 0; i < stmt.variables.length; i++) {
                const v = JSON.stringify(stmt.variables[i].toUpperCase());
                if (stmt.variables[i].endsWith('$')) {
                    this.emit(`qb.setVar(${v}, (__inp[${i}] || "").trim());`);
                } else {
                    this.emit(`qb.setVar(${v}, qb.val(__inp[${i}] || "0"));`);
                }
            }
            this.emit('}');
        }
    }

    // ── READ ─────────────────────────────────────────────────

    private compileRead(stmt: ReadStatement): void {
        for (const target of stmt.targets) {
            const name = JSON.stringify(target.name.toUpperCase());
            if (target.indices && target.indices.length > 0) {
                const indices = target.indices.map(e => this.compileExpr(e)).join(', ');
                this.emit(`qb.setArray(${name}, [${indices}], qb.read());`);
            } else {
                this.emit(`qb.setVar(${name}, qb.read());`);
            }
        }
    }

    // ── WRITE ────────────────────────────────────────────────

    private compileWrite(stmt: WriteStatement): void {
        if (stmt.fileNumber) {
            this.compileWriteFile(stmt);
            return;
        }
        const parts = stmt.expressions.map(e => {
            const compiled = this.compileExpr(e);
            return `typeof (${compiled}) === "string" ? '"' + ${compiled} + '"' : String(${compiled})`;
        });
        this.emit(`qb.print(${parts.join(' + "," + ')});`);
        this.emit('qb.print("\\n");');
    }

    // ── DEF FN ───────────────────────────────────────────────

    private compileDefFn(stmt: DefFnStatement): void {
        const params = stmt.parameters.join(', ');
        const body = this.compileExpr(stmt.body);
        this.emit(`qb.defFn(${JSON.stringify(stmt.name)}, (${params}) => ${body});`);
    }

    // ── System commands ──────────────────────────────────────

    private compileSystemCommand(cmd: SystemCommand): void {
        const compiledArgs = cmd.args.map(e => this.compileExpr(e));
        const args = compiledArgs.join(', ');

        switch (cmd.commandType) {
            case SystemCommandType.Screen:
                this.emit(`qb.screen(${args});`);
                break;
            case SystemCommandType.Color:
                this.emit(`qb.color(${args});`);
                break;
            case SystemCommandType.Locate:
                this.emit(`qb.locate(${args});`);
                break;
            case SystemCommandType.Sleep:
                this.emit(`await qb.sleep(${args || '0'});`);
                break;
            case SystemCommandType.Randomize:
                this.emit(`qb.randomize(${args});`);
                break;
            case SystemCommandType.Sound:
                this.emit(`qb.soundPlay(${args});`);
                break;
            case SystemCommandType.Play:
                this.emit(`qb.playMusic(${args});`);
                break;
            case SystemCommandType.Beep:
                this.emit('qb.beepSound();');
                break;
            case SystemCommandType.Pset:
                this.emit(`qb.pset(${args});`);
                break;
            case SystemCommandType.Preset:
                this.emit(`qb.preset(${args});`);
                break;
            case SystemCommandType.Line:
                // args: x1, y1, x2, y2 [, color [, style]]
                this.emit(`qb.lineDraw(${args});`);
                break;
            case SystemCommandType.Circle:
                // args: x, y, radius [, color [, start, end [, aspect]]]
                this.emit(`qb.circleDraw(${args});`);
                break;
            case SystemCommandType.Paint:
                this.emit(`qb.paintFill(${args});`);
                break;
            case SystemCommandType.Palette:
                this.emit(`qb.paletteSetting(${args});`);
                break;
            case SystemCommandType.Get: {
                // GET (x1,y1)-(x2,y2), arrayName — args[4] is the array name expression
                if (cmd.args.length >= 5 && cmd.args[4].syntaxType === SyntaxType.Variable) {
                    const arrName = (cmd.args[4] as VariableExpression).name.toUpperCase();
                    this.emit(`{ const __sprData = qb.getSpriteData(${compiledArgs[0]}, ${compiledArgs[1]}, ${compiledArgs[2]}, ${compiledArgs[3]});`);
                    this.emit(`  for (let __i = 0; __i < __sprData.length; __i++) qb.setArray(${JSON.stringify(arrName)}, [__i], __sprData[__i]); }`);
                } else {
                    this.emit(`qb.getSpriteData(${args});`);
                }
                break;
            }
            case SystemCommandType.Put: {
                // PUT (x,y), arrayName [, action] — args[2] is array, args[3] is action
                if (cmd.args.length >= 3 && cmd.args[2].syntaxType === SyntaxType.Variable) {
                    const arrName = (cmd.args[2] as VariableExpression).name.toUpperCase();
                    const action = cmd.args.length >= 4 ? compiledArgs[3] : '"PSET"';
                    this.emit(`{ const __arr = qb.arrays[${JSON.stringify(arrName)}]; const __data = __arr ? [...__arr.data] : [];`);
                    this.emit(`  qb.putSpriteData(${compiledArgs[0]}, ${compiledArgs[1]}, __data, ${action}); }`);
                } else {
                    this.emit(`// PUT — missing array name`);
                }
                break;
            }
            case SystemCommandType.Window:
                this.emit(`qb.windowCmd(${args});`);
                break;
            case SystemCommandType.View:
                this.emit(`qb.viewPrintCmd(${args});`);
                break;
            case SystemCommandType.Width:
                this.emit(`qb.widthCmd(${args});`);
                break;
            case SystemCommandType.Poke:
                this.emit(`// POKE — not supported in compiled mode`);
                break;
            default:
                this.emit(`// Unknown system command: ${cmd.commandType}`);
        }
    }

    // ── SUB/FUNCTION ─────────────────────────────────────────

    private compileSubRoutine(sub: SubRoutineDeclaration): void {
        const name = this.sanitizeName(sub.name.toUpperCase());
        const params = sub.parameters.map(p => p.name.toUpperCase());
        const paramList = params.length > 0 ? params.join(', ') + ', __wb' : '__wb';
        this.emit(`async function __sub_${name}(${paramList}) {`);
        this.indent++;
        this.emit('qb.pushScope();');

        const subKey = sub.name.toUpperCase();
        this.emit(`qb.loadStatics(${JSON.stringify(subKey)});`);

        // Store params as QBasic variables in local scope
        for (const p of sub.parameters) {
            const pName = p.name.toUpperCase();
            this.emit(`qb.setVar(${JSON.stringify(pName)}, ${pName});`);
        }

        this.compilingSubName = subKey;
        if (this.subUsesGoto.get(subKey)) {
            const savedGoto = this.usesGoto;
            const savedGosub = this.usesGosub;
            this.usesGoto = true;
            this.usesGosub = this.subUsesGosub.get(subKey) || false;
            this.compileWithGoto(sub.statements);
            this.usesGoto = savedGoto;
            this.usesGosub = savedGosub;
        } else {
            this.compileStatements(sub.statements);
        }
        this.compilingSubName = null;

        this.emit(`qb.saveStatics(${JSON.stringify(subKey)});`);
        this.emit('qb.popScope(__wb);');
        this.indent--;
        this.emit('}');
        this.emitBlank();
    }

    private compileFunction(fn: FunctionDeclaration): void {
        const name = this.sanitizeName(fn.name.toUpperCase());
        const params = fn.parameters.map(p => p.name.toUpperCase());
        const paramList = params.length > 0 ? params.join(', ') + ', __wb' : '__wb';
        this.emit(`async function __fn_${name}(${paramList}) {`);
        this.indent++;
        this.emit('qb.pushScope();');

        const fnKey = fn.name.toUpperCase();
        this.emit(`qb.loadStatics(${JSON.stringify(fnKey)});`);

        // Store params as QBasic variables in local scope
        for (const p of fn.parameters) {
            const pName = p.name.toUpperCase();
            this.emit(`qb.setVar(${JSON.stringify(pName)}, ${pName});`);
        }

        // Initialize return variable
        const retName = fn.name.toUpperCase();
        const defaultVal = retName.endsWith('$') ? '""' : '0';
        this.emit(`qb.setVar(${JSON.stringify(retName)}, ${defaultVal});`);

        this.compilingSubName = fnKey;
        if (this.subUsesGoto.get(fnKey)) {
            const savedGoto = this.usesGoto;
            const savedGosub = this.usesGosub;
            this.usesGoto = true;
            this.usesGosub = this.subUsesGosub.get(fnKey) || false;
            this.compileWithGoto(fn.statements);
            this.usesGoto = savedGoto;
            this.usesGosub = savedGosub;
        } else {
            this.compileStatements(fn.statements);
        }
        this.compilingSubName = null;

        this.emit(`const __ret = qb.getVar(${JSON.stringify(retName)});`);
        this.emit(`qb.saveStatics(${JSON.stringify(fnKey)});`);
        this.emit('qb.popScope(__wb);');
        this.emit('return __ret;');
        this.indent--;
        this.emit('}');
        this.emitBlank();
    }

    private compileType(type: TypeDeclaration): void {
        const fields = type.fields.map(f => `{ name: ${JSON.stringify(f.name)}, typeName: ${JSON.stringify(f.typeName)} }`).join(', ');
        this.emit(`qb.registerType(${JSON.stringify(type.name)}, [${fields}]);`);
    }

    // ── ON ERROR / RESUME ─────────────────────────────────────

    private compileOnError(stmt: OnErrorStatement): void {
        const target = String(stmt.target);
        if (target === '0') {
            this.emit('__errorHandler = null;');
        } else {
            this.emit(`__errorHandler = ${JSON.stringify(target)};`);
        }
    }

    private compileResume(stmt: ResumeStatement): void {
        switch (stmt.mode) {
            case 'next':
                this.emit('break;');
                break;
            case 'label':
                this.emit(`__pc = ${JSON.stringify(String(stmt.target))}; break;`);
                break;
            case 'current':
                this.emit('break;');
                break;
        }
    }

    // ── File I/O ─────────────────────────────────────────────

    private compileOpenFile(stmt: OpenFileStatement): void {
        const filename = this.compileExpr(stmt.fileName);
        const channel = this.compileExpr(stmt.fileNumber);
        const recLen = stmt.recordLength ? `, ${this.compileExpr(stmt.recordLength)}` : '';
        this.emit(`qb.openFile(${filename}, ${JSON.stringify(stmt.mode)}, ${channel}${recLen});`);
    }

    private compileCloseFile(stmt: CloseFileStatement): void {
        if (stmt.fileNumbers.length === 0) {
            this.emit('qb.closeFile();');
        } else {
            for (const fn of stmt.fileNumbers) {
                this.emit(`qb.closeFile(${this.compileExpr(fn)});`);
            }
        }
    }

    private compilePrintFile(stmt: PrintFileStatement): void {
        const channel = this.compileExpr(stmt.fileNumber);
        if (stmt.formatString) {
            const fmt = this.compileExpr(stmt.formatString);
            const vals = stmt.expressions.map(e => this.compileExpr(e)).join(', ');
            this.emit(`qb.printFile(${channel}, qb.formatUsing(${fmt}, [${vals}]) + "\\n");`);
        } else {
            const parts: string[] = [];
            for (const e of stmt.expressions) {
                if (e.syntaxType === SyntaxType.Literal && (e as LiteralExpression).value === '\t') {
                    parts.push('qb.printCommaTab()');
                } else {
                    parts.push(`qb.formatNumber(${this.compileExpr(e)})`);
                }
            }
            if (parts.length > 0) {
                this.emit(`qb.printFile(${channel}, ${parts.join(' + ')} + "\\n");`);
            } else {
                this.emit(`qb.printFile(${channel}, "\\n");`);
            }
        }
    }

    private compileInputFile(stmt: InputFileStatement): void {
        const channel = this.compileExpr(stmt.fileNumber);
        for (const varName of stmt.variables) {
            const v = JSON.stringify(varName.toUpperCase());
            if (stmt.isLineInput) {
                this.emit(`qb.setVar(${v}, qb.lineInputFile(${channel}));`);
            } else if (varName.endsWith('$')) {
                this.emit(`qb.setVar(${v}, qb.inputFile(${channel}));`);
            } else {
                this.emit(`qb.setVar(${v}, qb.val(qb.inputFile(${channel})));`);
            }
        }
    }

    // ── WRITE (with optional file number) ────────────────────

    private compileWriteFile(stmt: WriteStatement): void {
        const channel = this.compileExpr(stmt.fileNumber!);
        const vals = stmt.expressions.map(e => this.compileExpr(e)).join(', ');
        this.emit(`qb.writeFile(${channel}, [${vals}]);`);
    }

    // ── Expression compilation ───────────────────────────────

    private compileExpr(expr: Expression): string {
        switch (expr.syntaxType) {
            case SyntaxType.Literal:
                return this.compileLiteral(expr as LiteralExpression);
            case SyntaxType.Variable:
                return this.compileVariable(expr as VariableExpression);
            case SyntaxType.BinaryExpression:
                return this.compileBinary(expr as BinaryExpression);
            case SyntaxType.UnaryExpression:
                return this.compileUnary(expr as UnaryExpression);
            case SyntaxType.CallExpression:
                return this.compileCallExpr(expr as CallExpression);
            default:
                return `/* unsupported expr: ${expr.syntaxType} */ 0`;
        }
    }

    private compileLiteral(expr: LiteralExpression): string {
        if (typeof expr.value === 'string') {
            return JSON.stringify(expr.value);
        }
        return String(expr.value);
    }

    private compileVariable(expr: VariableExpression): string {
        const name = expr.name.toUpperCase();
        // Special zero-arg builtins that parse as variables (no parens)
        switch (name) {
            case 'INKEY$': return 'qb.inkeyRead()';
            case 'FREEFILE': return 'qb.freefile()';
            case 'TIMER': return 'qb.timer()';
            case 'DATE$': return 'qb.date$()';
            case 'TIME$': return 'qb.time$()';
            case 'CSRLIN': return 'qb.csrlin()';
            case 'ERR': return 'qb.errCode';
            case 'ERL': return 'qb.errLine';
        }
        return `qb.getVar(${JSON.stringify(name)})`;
    }

    private compileBinary(expr: BinaryExpression): string {
        const left = this.compileExpr(expr.left);
        const right = this.compileExpr(expr.right);

        switch (expr.operator) {
            case BinaryOperationType.Add: return `(${left} + ${right})`;
            case BinaryOperationType.Subtract: return `(${left} - ${right})`;
            case BinaryOperationType.Multiply: return `(${left} * ${right})`;
            case BinaryOperationType.Divide: return `(${left} / ${right})`;
            case BinaryOperationType.IntegerDivide: return `Math.trunc(${left} / ${right})`;
            case BinaryOperationType.Modulo: return `(${left} % ${right})`;
            case BinaryOperationType.Exponent: return `Math.pow(${left}, ${right})`;
            case BinaryOperationType.Equal: return `(${left} === ${right} ? -1 : 0)`;
            case BinaryOperationType.NotEqual: return `(${left} !== ${right} ? -1 : 0)`;
            case BinaryOperationType.LessThan: return `(${left} < ${right} ? -1 : 0)`;
            case BinaryOperationType.LessThanOrEqual: return `(${left} <= ${right} ? -1 : 0)`;
            case BinaryOperationType.GreaterThan: return `(${left} > ${right} ? -1 : 0)`;
            case BinaryOperationType.GreaterThanOrEqual: return `(${left} >= ${right} ? -1 : 0)`;
            case BinaryOperationType.And: return `qb.bitwiseAnd(${left}, ${right})`;
            case BinaryOperationType.Or: return `qb.bitwiseOr(${left}, ${right})`;
            case BinaryOperationType.Xor: return `qb.bitwiseXor(${left}, ${right})`;
            case BinaryOperationType.Eqv: return `qb.bitwiseEqv(${left}, ${right})`;
            case BinaryOperationType.Imp: return `qb.bitwiseImp(${left}, ${right})`;
            case BinaryOperationType.StringConcat: return `(String(${left}) + String(${right}))`;
        }
    }

    private compileUnary(expr: UnaryExpression): string {
        const operand = this.compileExpr(expr.operand);
        switch (expr.operator) {
            case 'negate': return `(-(${operand}))`;
            case 'not': return `qb.bitwiseNot(${operand})`;
            default: return operand;
        }
    }

    private compileCallExpr(expr: CallExpression): string {
        const name = expr.name.toUpperCase();
        const args = expr.args.map(e => this.compileExpr(e));

        // Array access with field (TYPE)
        if (expr.field) {
            const compoundName = name + '.' + expr.field.toUpperCase();
            if (args.length > 0) {
                return `qb.getArray(${JSON.stringify(compoundName)}, [${args.join(', ')}])`;
            } else {
                return `qb.getVar(${JSON.stringify(compoundName)})`;
            }
        }

        // Built-in functions
        switch (name) {
            // String functions
            case 'LEN': return `qb.len(String(${args[0]}))`;
            case 'LEFT$': return `qb.left$(String(${args[0]}), ${args[1]})`;
            case 'RIGHT$': return `qb.right$(String(${args[0]}), ${args[1]})`;
            case 'MID$': return args.length === 3
                ? `qb.mid$(String(${args[0]}), ${args[1]}, ${args[2]})`
                : `qb.mid$(String(${args[0]}), ${args[1]})`;
            case 'UCASE$': return `qb.ucase$(String(${args[0]}))`;
            case 'LCASE$': return `qb.lcase$(String(${args[0]}))`;
            case 'CHR$': return `qb.chr$(${args[0]})`;
            case 'ASC': return `qb.asc(String(${args[0]}))`;
            case 'STR$': return `qb.str$(${args[0]})`;
            case 'VAL': return `qb.val(String(${args[0]}))`;
            case 'INSTR': return args.length === 3
                ? `qb.instr(${args[0]}, String(${args[1]}), String(${args[2]}))`
                : `qb.instr(String(${args[0]}), String(${args[1]}))`;
            case 'LTRIM$': return `qb.ltrim$(String(${args[0]}))`;
            case 'RTRIM$': return `qb.rtrim$(String(${args[0]}))`;
            case 'STRING$': return `qb.string$(${args[0]}, ${args[1]})`;
            case 'SPACE$': return `qb.space$(${args[0]})`;
            case 'HEX$': return `qb.hex$(${args[0]})`;
            case 'OCT$': return `qb.oct$(${args[0]})`;

            // Math functions
            case 'ABS': return `qb.abs(${args[0]})`;
            case 'INT': return `qb.int(${args[0]})`;
            case 'FIX': return `qb.fix(${args[0]})`;
            case 'SGN': return `qb.sgn(${args[0]})`;
            case 'SQR': return `qb.sqr(${args[0]})`;
            case 'SIN': return `qb.sin(${args[0]})`;
            case 'COS': return `qb.cos(${args[0]})`;
            case 'TAN': return `qb.tan(${args[0]})`;
            case 'ATN': return `qb.atn(${args[0]})`;
            case 'LOG': return `qb.log(${args[0]})`;
            case 'EXP': return `qb.exp(${args[0]})`;
            case 'CINT': return `qb.cint(${args[0]})`;
            case 'CLNG': return `qb.clng(${args[0]})`;
            case 'CSNG': return `qb.csng(${args[0]})`;
            case 'CDBL': return `qb.cdbl(${args[0]})`;
            case 'RND': return args.length > 0 ? `qb.rnd(${args[0]})` : 'qb.rnd()';

            // System functions
            case 'TIMER': return 'qb.timer()';
            case 'DATE$': return 'qb.date$()';
            case 'TIME$': return 'qb.time$()';
            case 'CSRLIN': return 'qb.csrlin()';
            case 'POS': return `qb.pos(${args[0] ?? 0})`;
            case 'FREEFILE': return 'qb.freefile()';

            // Array functions
            case 'LBOUND': return `qb.lbound(${JSON.stringify(args[0])}, ${args[1] ?? 1})`;
            case 'UBOUND': return `qb.ubound(${JSON.stringify(args[0])}, ${args[1] ?? 1})`;

            // I/O functions
            case 'INKEY$': return 'qb.inkeyRead()';
            case 'POINT': return `qb.pointRead(${args.join(', ')})`;
            case 'SCREEN': return args.length >= 2 ? `qb.screenRead(${args[0]}, ${args[1]})` : `qb.screen(${args[0]})`;
            case 'EOF': return `qb.eof(${args[0]})`;
            case 'LOF': return `qb.lof(${args[0]})`;
            case 'ERR': return 'qb.errCode';
            case 'ERL': return 'qb.errLine';

            // Binary conversion functions
            case 'MKI$': return `qb["mki$"](${args[0]})`;
            case 'MKL$': return `qb["mkl$"](${args[0]})`;
            case 'MKS$': return `qb["mks$"](${args[0]})`;
            case 'MKD$': return `qb["mkd$"](${args[0]})`;
            case 'CVI': return `qb.cvi(String(${args[0]}))`;
            case 'CVL': return `qb.cvl(String(${args[0]}))`;
            case 'CVS': return `qb.cvs(String(${args[0]}))`;
            case 'CVD': return `qb.cvd(String(${args[0]}))`;

            // Stubs
            case 'FRE': return '0';
            case 'SADD': return '0';
            case 'VARPTR': return '0';
            case 'VARSEG': return '0';
            case 'PEEK': return `qb.peek(${args[0]})`;
            case 'INPUT$': return '""';
            case 'COMMAND$': return '""';
            case 'ENVIRON$': return '""';
            case 'LOC': return '0';
            case 'SEEK': return '0';
            case 'LPOS': return '1';
            case 'SETMEM': return '0';
            case 'STRIG': return '0';
            case 'PEN': return '0';
            case 'PCOPY': return '0';

            default: {
                // Check if it's an array access (no args → variable)
                if (args.length > 0) {
                    // Could be array access or user function
                    // Try as user function first, fall back to array
                    const paramNames = this.subParams.get(name);
                    if (paramNames) {
                        // Known user FUNCTION — emit with writeback info
                        const wbParts: string[] = [];
                        for (let i = 0; i < expr.args.length; i++) {
                            const arg = expr.args[i];
                            const paramName = i < paramNames.length ? paramNames[i] : null;
                            if (paramName && arg.syntaxType === SyntaxType.Variable) {
                                const callerName = (arg as VariableExpression).name.toUpperCase();
                                wbParts.push(`{param: ${JSON.stringify(paramName)}, caller: ${JSON.stringify(callerName)}}`);
                            } else {
                                wbParts.push('null');
                            }
                        }
                        return `await __fn_${this.sanitizeName(name)}(${args.join(', ')}, [${wbParts.join(', ')}])`;
                    }
                    return `(typeof __fn_${this.sanitizeName(name)} === "function" ? await __fn_${this.sanitizeName(name)}(${args.join(', ')}, undefined) : qb.getArray(${JSON.stringify(name)}, [${args.join(', ')}]))`;
                }
                // Zero-arg function call
                const paramNames0 = this.subParams.get(name);
                if (paramNames0) {
                    return `await __fn_${this.sanitizeName(name)}([])`;
                }
                return `qb.getVar(${JSON.stringify(name)})`;
            }
        }
    }

    // ── Helpers ──────────────────────────────────────────────

    private compileTruthy(expr: Expression): string {
        // QBasic: 0 = false, nonzero = true (comparison returns -1 for true)
        return `(${this.compileExpr(expr)} !== 0)`;
    }

    private extractLabelTarget(expr: Expression): string {
        if (expr.syntaxType === SyntaxType.Literal) {
            return String((expr as LiteralExpression).value);
        }
        if (expr.syntaxType === SyntaxType.Variable) {
            return (expr as VariableExpression).name;
        }
        return '';
    }

    private sanitizeName(name: string): string {
        return name.replace(/\$/g, '_S').replace(/[^A-Za-z0-9_]/g, '_');
    }
}
