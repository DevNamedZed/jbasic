import Statement from './Statement';
import Expression from './Expression';
import SyntaxType from './SyntaxType';

export default class DimStatement extends Statement {
    name: string;
    dimensions: Expression[];
    lowerBounds: (Expression | null)[];
    typeName: string | null;
    isShared: boolean;
    isStatic: boolean = false;
    isRedim: boolean = false;

    constructor(name: string, dimensions: Expression[], typeName: string | null, isShared: boolean, line: number, lowerBounds?: (Expression | null)[]) {
        super(line);
        this.name = name;
        this.dimensions = dimensions;
        this.lowerBounds = lowerBounds ?? dimensions.map(() => null);
        this.typeName = typeName;
        this.isShared = isShared;
    }

    get syntaxType(): SyntaxType {
        return SyntaxType.DimStatement;
    }
}
