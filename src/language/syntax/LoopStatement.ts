import Statement from './Statement';
import Expression from './Expression';
import SyntaxType from './SyntaxType';
import LoopStatementType from './LoopStatementType';

export default class LoopStatement extends Statement {
    loopType: LoopStatementType;
    condition: Expression;
    statements: Statement[];

    constructor(loopType: LoopStatementType, condition: Expression, statements: Statement[], line: number) {
        super(line);
        this.loopType = loopType;
        this.condition = condition;
        this.statements = statements;
    }

    get syntaxType(): SyntaxType {
        return SyntaxType.Loop;
    }
}
