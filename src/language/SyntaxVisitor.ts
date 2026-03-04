import ModuleDeclaration from './syntax/ModuleDeclaration';
import LiteralExpression from './syntax/LiteralExpression';
import BinaryExpression from './syntax/BinaryExpression';
import LoopStatement from './syntax/LoopStatement';
import ForLoopStatement from './syntax/ForLoopStatement';
import GotoStatement from './syntax/GotoStatement';
import ClearScreenStatement from './syntax/ClearScreenStatement';
import SubRoutineDeclaration from './syntax/SubRoutineDeclaration';
import FunctionDeclaration from './syntax/FunctionDeclaration';
import TypeDeclaration from './syntax/TypeDeclaration';
import SystemCommand from './syntax/SystemCommand';

export default interface SyntaxVisitor {
    visitModule(node: ModuleDeclaration): void;
    visitLiteral(node: LiteralExpression): void;
    visitBinaryExpression(node: BinaryExpression): void;
    visitLoop(node: LoopStatement): void;
    visitForLoop(node: ForLoopStatement): void;
    visitGoto(node: GotoStatement): void;
    visitClearScreen(node: ClearScreenStatement): void;
    visitSubRoutine(node: SubRoutineDeclaration): void;
    visitFunction(node: FunctionDeclaration): void;
    visitType(node: TypeDeclaration): void;
    visitSystemCommand(node: SystemCommand): void;
}
