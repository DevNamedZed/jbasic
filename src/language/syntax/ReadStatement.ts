import Statement from './Statement';
import Expression from './Expression';
import SyntaxType from './SyntaxType';

export interface ReadTarget {
    name: string;
    indices?: Expression[];  // array indices, if reading into an array element
}

export default class ReadStatement extends Statement {
    variables: string[];  // kept for backward compat
    targets: ReadTarget[];

    constructor(variables: string[], line: number, targets?: ReadTarget[]) {
        super(line);
        this.variables = variables;
        this.targets = targets ?? variables.map(v => ({ name: v }));
    }

    get syntaxType(): SyntaxType {
        return SyntaxType.Read;
    }
}
