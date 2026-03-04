const LetterStartCharCode = 'a'.charCodeAt(0);
const LetterEndCharCode = 'z'.charCodeAt(0);
const NumberStartCharCode = '0'.charCodeAt(0);
const NumberEndCharCode = '9'.charCodeAt(0);
const SpaceCharCode = ' '.charCodeAt(0);
const LineFeedCharCode = '\n'.charCodeAt(0);
const CarriageReturnCharCode = '\r'.charCodeAt(0);
const TabCharCode = '\t'.charCodeAt(0);

export default class Chars {
    static isAlphaNumeric(value: string): boolean {
        return Chars.isAlphabetChar(value) || Chars.isNumberChar(value);
    }

    static isAlphabetChar(value: string): boolean {
        const charCode = value.charCodeAt(0) | SpaceCharCode;
        return charCode >= LetterStartCharCode && charCode <= LetterEndCharCode;
    }

    static isNumberChar(value: string): boolean {
        const charCode = value.charCodeAt(0);
        return charCode >= NumberStartCharCode && charCode <= NumberEndCharCode;
    }

    static isWhitespace(value: string): boolean {
        const charCode = value.charCodeAt(0);
        return charCode === SpaceCharCode ||
            charCode === LineFeedCharCode ||
            charCode === CarriageReturnCharCode ||
            charCode === TabCharCode;
    }
}
