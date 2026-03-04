import Expression from './Expression';
import SyntaxType from './SyntaxType';

export default class VariableExpression extends Expression {
    name: string;

    constructor(name: string, line: number) {
        super(line);
        this.name = name;
    }

    get syntaxType(): SyntaxType {
        return SyntaxType.Variable;
    }
}
