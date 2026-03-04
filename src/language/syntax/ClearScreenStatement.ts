import Statement from './Statement';
import Expression from './Expression';
import SyntaxType from './SyntaxType';

export default class ClearScreenStatement extends Statement {
    public readonly mode?: Expression;

    constructor(line: number, mode?: Expression) {
        super(line);
        this.mode = mode;
    }

    get syntaxType(): SyntaxType {
        return SyntaxType.ClearScreen;
    }
}
