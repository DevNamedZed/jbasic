import Statement from './Statement';
import Expression from './Expression';
import SyntaxType from './SyntaxType';

export type FileMode = 'INPUT' | 'OUTPUT' | 'APPEND' | 'RANDOM' | 'BINARY';

export default class OpenFileStatement extends Statement {
    fileName: Expression;
    mode: FileMode;
    fileNumber: Expression;
    recordLength: Expression | null;

    constructor(fileName: Expression, mode: FileMode, fileNumber: Expression, line: number, recordLength: Expression | null = null) {
        super(line);
        this.fileName = fileName;
        this.mode = mode;
        this.fileNumber = fileNumber;
        this.recordLength = recordLength;
    }

    get syntaxType(): SyntaxType {
        return SyntaxType.OpenFile;
    }
}
