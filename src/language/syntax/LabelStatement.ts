import Statement from './Statement';
import SyntaxType from './SyntaxType';

export default class LabelStatement extends Statement {
    label: string | number;

    constructor(label: string | number, line: number) {
        super(line);
        this.label = label;
    }

    get syntaxType(): SyntaxType {
        return SyntaxType.Label;
    }
}
