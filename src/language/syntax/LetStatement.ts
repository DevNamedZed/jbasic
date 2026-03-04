import Statement from './Statement';
import Expression from './Expression';
import SyntaxType from './SyntaxType';

export default class LetStatement extends Statement {
    variableName: string;
    arrayIndices: Expression[] | null;
    value: Expression;
    isConst: boolean = false;

    constructor(variableName: string, arrayIndices: Expression[] | null, value: Expression, line: number) {
        super(line);
        this.variableName = variableName;
        this.arrayIndices = arrayIndices;
        this.value = value;
    }

    get syntaxType(): SyntaxType {
        return SyntaxType.LetStatement;
    }
}
