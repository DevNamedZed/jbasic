import Statement from './Statement';
import Expression from './Expression';
import SyntaxType from './SyntaxType';

export default class DefFnStatement extends Statement {
    name: string;
    parameters: string[];
    body: Expression;

    constructor(name: string, parameters: string[], body: Expression, line: number) {
        super(line);
        this.name = name;
        this.parameters = parameters;
        this.body = body;
    }

    get syntaxType(): SyntaxType {
        return SyntaxType.DefFn;
    }
}
