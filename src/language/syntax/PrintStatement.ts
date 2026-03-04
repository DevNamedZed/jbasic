import Statement from './Statement';
import Expression from './Expression';
import SyntaxType from './SyntaxType';

export default class PrintStatement extends Statement {
    expressions: Expression[];
    newline: boolean;
    formatString: Expression | null;

    constructor(expressions: Expression[], newline: boolean, line: number, formatString: Expression | null = null) {
        super(line);
        this.expressions = expressions;
        this.newline = newline;
        this.formatString = formatString;
    }

    get syntaxType(): SyntaxType {
        return SyntaxType.PrintStatement;
    }
}
