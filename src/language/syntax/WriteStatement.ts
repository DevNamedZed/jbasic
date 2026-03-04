import Statement from './Statement';
import Expression from './Expression';
import SyntaxType from './SyntaxType';

export default class WriteStatement extends Statement {
    expressions: Expression[];
    fileNumber: Expression | null;

    constructor(expressions: Expression[], line: number, fileNumber?: Expression) {
        super(line);
        this.expressions = expressions;
        this.fileNumber = fileNumber ?? null;
    }

    get syntaxType(): SyntaxType {
        return SyntaxType.Write;
    }
}
