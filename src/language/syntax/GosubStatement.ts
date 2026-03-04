import Statement from './Statement';
import SyntaxType from './SyntaxType';

export default class GosubStatement extends Statement {
    target: string | number;

    constructor(target: string | number, line: number) {
        super(line);
        this.target = target;
    }

    get syntaxType(): SyntaxType {
        return SyntaxType.Gosub;
    }
}
