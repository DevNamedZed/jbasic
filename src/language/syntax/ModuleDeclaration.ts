import Syntax from './Syntax';
import Statement from './Statement';
import SubRoutineDeclaration from './SubRoutineDeclaration';
import FunctionDeclaration from './FunctionDeclaration';
import TypeDeclaration from './TypeDeclaration';
import SyntaxType from './SyntaxType';

export default class ModuleDeclaration extends Syntax {
    statements: Statement[];
    subRoutines: SubRoutineDeclaration[];
    functions: FunctionDeclaration[];
    types: TypeDeclaration[];

    constructor(
        statements: Statement[],
        subRoutines: SubRoutineDeclaration[],
        functions: FunctionDeclaration[],
        types: TypeDeclaration[],
        line: number,
    ) {
        super(line);
        this.statements = statements;
        this.subRoutines = subRoutines;
        this.functions = functions;
        this.types = types;
    }

    get syntaxType(): SyntaxType {
        return SyntaxType.Module;
    }
}
