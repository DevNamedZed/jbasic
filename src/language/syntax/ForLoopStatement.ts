import Statement from './Statement';
import Expression from './Expression';
import SyntaxType from './SyntaxType';

export default class ForLoopStatement extends Statement {
    variable: string;
    start: Expression;
    end: Expression;
    step: Expression | null;
    statements: Statement[];

    constructor(variable: string, start: Expression, end: Expression, step: Expression | null, statements: Statement[], line: number) {
        super(line);
        this.variable = variable;
        this.start = start;
        this.end = end;
        this.step = step;
        this.statements = statements;
    }

    get syntaxType(): SyntaxType {
        return SyntaxType.ForLoop;
    }
}
