import Syntax from './Syntax';
import SyntaxType from './SyntaxType';

export default class TypeFieldDeclaration extends Syntax {
    name: string;
    typeName: string;

    constructor(name: string, typeName: string, line: number) {
        super(line);
        this.name = name;
        this.typeName = typeName;
    }

    get syntaxType(): SyntaxType {
        return SyntaxType.TypeField;
    }
}
