import Syntax from './Syntax';
import Statement from './Statement';
import VariableDeclaration from './VariableDeclaration';
import SyntaxType from './SyntaxType';

export default class SubRoutineDeclaration extends Syntax {
    name: string;
    parameters: VariableDeclaration[];
    statements: Statement[];

    constructor(name: string, parameters: VariableDeclaration[], statements: Statement[], line: number) {
        super(line);
        this.name = name;
        this.parameters = parameters;
        this.statements = statements;
    }

    get syntaxType(): SyntaxType {
        return SyntaxType.SubRoutine;
    }
}
