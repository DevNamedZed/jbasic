import Statement from './Statement';
import Expression from './Expression';
import SyntaxType from './SyntaxType';

export type CaseTest =
    | { kind: 'value'; expression: Expression }
    | { kind: 'range'; low: Expression; high: Expression }
    | { kind: 'comparison'; operator: string; expression: Expression };

export interface CaseClause {
    tests: CaseTest[];
    isElse: boolean;
    statements: Statement[];
}

export default class SelectStatement extends Statement {
    expression: Expression;
    cases: CaseClause[];

    constructor(expression: Expression, cases: CaseClause[], line: number) {
        super(line);
        this.expression = expression;
        this.cases = cases;
    }

    get syntaxType(): SyntaxType {
        return SyntaxType.SelectCase;
    }
}
