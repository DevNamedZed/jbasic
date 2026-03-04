import Expression from './Expression';
import SyntaxType from './SyntaxType';

export type UnaryOperator = 'negate' | 'not';

export default class UnaryExpression extends Expression {
    operator: UnaryOperator;
    operand: Expression;

    constructor(operator: UnaryOperator, operand: Expression, line: number) {
        super(line);
        this.operator = operator;
        this.operand = operand;
    }

    get syntaxType(): SyntaxType {
        return SyntaxType.UnaryExpression;
    }
}
