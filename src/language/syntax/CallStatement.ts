import Statement from './Statement';
import Expression from './Expression';
import SyntaxType from './SyntaxType';

export default class CallStatement extends Statement {
    name: string;
    args: Expression[];

    constructor(name: string, args: Expression[], line: number) {
        super(line);
        this.name = name;
        this.args = args;
    }

    get syntaxType(): SyntaxType {
        return SyntaxType.Call;
    }
}
