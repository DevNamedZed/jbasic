import Statement from './Statement';
import Expression from './Expression';
import SyntaxType from './SyntaxType';

export default class PrintFileStatement extends Statement {
    fileNumber: Expression;
    expressions: Expression[];
    formatString: Expression | null;

    constructor(fileNumber: Expression, expressions: Expression[], line: number, formatString?: Expression) {
        super(line);
        this.fileNumber = fileNumber;
        this.expressions = expressions;
        this.formatString = formatString ?? null;
    }

    get syntaxType(): SyntaxType {
        return SyntaxType.PrintFile;
    }
}
