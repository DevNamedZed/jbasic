import SyntaxType from './SyntaxType';

export default abstract class Syntax {
    line: number;

    constructor(line: number) {
        this.line = line;
    }

    abstract get syntaxType(): SyntaxType;
}
