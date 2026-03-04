import Statement from './Statement';
import Expression from './Expression';
import SyntaxType from './SyntaxType';

export default class InputFileStatement extends Statement {
    fileNumber: Expression;
    variables: string[];
    isLineInput: boolean;

    constructor(fileNumber: Expression, variables: string[], isLineInput: boolean, line: number) {
        super(line);
        this.fileNumber = fileNumber;
        this.variables = variables;
        this.isLineInput = isLineInput;
    }

    get syntaxType(): SyntaxType {
        return this.isLineInput ? SyntaxType.LineInputFile : SyntaxType.InputFile;
    }
}
