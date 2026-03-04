import Statement from './Statement';
import Expression from './Expression';
import SyntaxType from './SyntaxType';

export default class OnGotoStatement extends Statement {
    expression: Expression;
    targets: (string | number)[];
    isGosub: boolean;

    constructor(expression: Expression, targets: (string | number)[], isGosub: boolean, line: number) {
        super(line);
        this.expression = expression;
        this.targets = targets;
        this.isGosub = isGosub;
    }

    get syntaxType(): SyntaxType {
        return SyntaxType.OnGoto;
    }
}
