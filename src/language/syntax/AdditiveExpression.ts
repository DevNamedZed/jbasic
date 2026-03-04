import Expression from './Expression';
import SyntaxType from './SyntaxType';
import AdditiveOperationType from './AdditiveOperationType';

export default class AdditiveExpression extends Expression {
    left: Expression;
    right: Expression;
    operationType: AdditiveOperationType;

    constructor(left: Expression, right: Expression, operationType: AdditiveOperationType, line: number) {
        super(line);
        this.left = left;
        this.right = right;
        this.operationType = operationType;
    }

    get syntaxType(): SyntaxType {
        return SyntaxType.BinaryExpression;
    }
}
