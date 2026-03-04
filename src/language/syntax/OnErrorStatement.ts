import Statement from './Statement';
import SyntaxType from './SyntaxType';

export default class OnErrorStatement extends Statement {
    target: string | number; // label or line number, or 0 to disable

    constructor(target: string | number, line: number) {
        super(line);
        this.target = target;
    }

    get syntaxType(): SyntaxType {
        return SyntaxType.OnError;
    }
}
