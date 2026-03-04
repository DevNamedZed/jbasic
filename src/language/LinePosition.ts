export default class LinePosition {
    lineNumber: number;
    lineOffset: number;

    constructor(lineNumber: number, lineOffset: number) {
        this.lineNumber = lineNumber;
        this.lineOffset = lineOffset;
    }
}
