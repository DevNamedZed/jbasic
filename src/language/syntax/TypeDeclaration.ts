import Syntax from './Syntax';
import TypeFieldDeclaration from './TypeFieldDeclaration';
import SyntaxType from './SyntaxType';

export default class TypeDeclaration extends Syntax {
    name: string;
    fields: TypeFieldDeclaration[];

    constructor(name: string, fields: TypeFieldDeclaration[], line: number) {
        super(line);
        this.name = name;
        this.fields = fields;
    }

    get syntaxType(): SyntaxType {
        return SyntaxType.TypeDeclaration;
    }
}
