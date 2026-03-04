import Expression from './Expression';
import SyntaxType from './SyntaxType';

export default class LiteralExpression extends Expression {
    value: string | number;

    constructor(value: string | number, line: number) {
        super(line);
        this.value = value;
    }

    get syntaxType(): SyntaxType {
        return SyntaxType.Literal;
    }
}
