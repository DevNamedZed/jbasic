import Expression from './Expression';
import SyntaxType from './SyntaxType';
import BinaryOperationType from './BinaryOperationType';

export default class BinaryExpression extends Expression {
    left: Expression;
    right: Expression;
    operator: BinaryOperationType;

    constructor(left: Expression, right: Expression, operator: BinaryOperationType, line: number) {
        super(line);
        this.left = left;
        this.right = right;
        this.operator = operator;
    }

    get syntaxType(): SyntaxType {
        return SyntaxType.BinaryExpression;
    }
}
