import Statement from './Statement';
import SyntaxType from './SyntaxType';

export type ResumeMode = 'current' | 'next' | 'label';

export default class ResumeStatement extends Statement {
    mode: ResumeMode;
    target: string | number | null; // for 'label' mode

    constructor(mode: ResumeMode, target: string | number | null, line: number) {
        super(line);
        this.mode = mode;
        this.target = target;
    }

    get syntaxType(): SyntaxType {
        return SyntaxType.Resume;
    }
}
