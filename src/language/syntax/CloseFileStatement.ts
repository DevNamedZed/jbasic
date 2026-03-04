import Statement from './Statement';
import Expression from './Expression';
import SyntaxType from './SyntaxType';

export default class CloseFileStatement extends Statement {
    fileNumbers: Expression[];

    constructor(fileNumbers: Expression[], line: number) {
        super(line);
        this.fileNumbers = fileNumbers;
    }

    get syntaxType(): SyntaxType {
        return SyntaxType.CloseFile;
    }
}
