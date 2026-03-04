import Statement from './Statement';
import Expression from './Expression';
import SyntaxType from './SyntaxType';

export interface ElseIfClause {
    condition: Expression;
    statements: Statement[];
}

export default class IfStatement extends Statement {
    condition: Expression;
    thenStatements: Statement[];
    elseIfClauses: ElseIfClause[];
    elseStatements: Statement[];

    constructor(
        condition: Expression,
        thenStatements: Statement[],
        elseIfClauses: ElseIfClause[],
        elseStatements: Statement[],
        line: number,
    ) {
        super(line);
        this.condition = condition;
        this.thenStatements = thenStatements;
        this.elseIfClauses = elseIfClauses;
        this.elseStatements = elseStatements;
    }

    get syntaxType(): SyntaxType {
        return SyntaxType.IfStatement;
    }
}
