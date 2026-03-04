import Statement from './Statement';
import SyntaxType from './SyntaxType';

export default class DataStatement extends Statement {
    values: (string | number)[];

    constructor(values: (string | number)[], line: number) {
        super(line);
        this.values = values;
    }

    get syntaxType(): SyntaxType {
        return SyntaxType.Data;
    }
}
