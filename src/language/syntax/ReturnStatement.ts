import Statement from './Statement';
import SyntaxType from './SyntaxType';

export default class ReturnStatement extends Statement {
    constructor(line: number) {
        super(line);
    }

    get syntaxType(): SyntaxType {
        return SyntaxType.Return;
    }
}
