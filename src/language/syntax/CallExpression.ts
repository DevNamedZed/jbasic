import Expression from './Expression';
import SyntaxType from './SyntaxType';

export default class CallExpression extends Expression {
    name: string;
    args: Expression[];
    field?: string;  // for array element field access: arr(i).field

    constructor(name: string, args: Expression[], line: number, field?: string) {
        super(line);
        this.name = name;
        this.args = args;
        this.field = field;
    }

    get syntaxType(): SyntaxType {
        return SyntaxType.CallExpression;
    }
}
