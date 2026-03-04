import Statement from './Statement';
import Expression from './Expression';
import SyntaxType from './SyntaxType';
import SystemCommandType from './SystemCommandType';

export default class SystemCommand extends Statement {
    commandType: SystemCommandType;
    args: Expression[];

    constructor(commandType: SystemCommandType, args: Expression[], line: number) {
        super(line);
        this.commandType = commandType;
        this.args = args;
    }

    get syntaxType(): SyntaxType {
        return SyntaxType.SystemCommand;
    }
}
