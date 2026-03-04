import Syntax from './Syntax';
import SyntaxType from './SyntaxType';

export default class VariableDeclaration extends Syntax {
    name: string;
    typeName: string | null;

    constructor(name: string, typeName: string | null, line: number) {
        super(line);
        this.name = name;
        this.typeName = typeName;
    }

    get syntaxType(): SyntaxType {
        return SyntaxType.VariableDeclaration;
    }
}
