import LinePosition from './LinePosition';

export default class SourceInfo {
    startLine: LinePosition;
    endLine: LinePosition;
    position: number;
    length: number;

    constructor(startLine: LinePosition, endLine: LinePosition, position: number, length: number) {
        this.startLine = startLine;
        this.endLine = endLine;
        this.position = position;
        this.length = length;
    }
}
