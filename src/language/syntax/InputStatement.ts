import Statement from './Statement';
import SyntaxType from './SyntaxType';

export default class InputStatement extends Statement {
    prompt: string | null;
    variables: string[];
    isLineInput: boolean;
    suppressQuestion: boolean;

    constructor(prompt: string | null, variables: string[], line: number, isLineInput: boolean = false, suppressQuestion: boolean = false) {
        super(line);
        this.prompt = prompt;
        this.variables = variables;
        this.isLineInput = isLineInput;
        this.suppressQuestion = suppressQuestion;
    }

    get syntaxType(): SyntaxType {
        return SyntaxType.Input;
    }
}
