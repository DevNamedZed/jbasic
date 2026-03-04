import TokenType from './TokenType';
import Keyword, { lookupKeyword } from './Keywords';
import SourceInfo from './SourceInfo';

export default class Token {
    tokenType: TokenType;
    input: string;
    sourceInfo: SourceInfo;

    private _text: string | null = null;
    private _keyword: Keyword | null = null;
    private _keywordChecked = false;

    constructor(tokenType: TokenType, input: string, sourceInfo: SourceInfo) {
        this.tokenType = tokenType;
        this.input = input;
        this.sourceInfo = sourceInfo;
    }

    get text(): string {
        if (this._text === null) {
            this._text = this.input.substr(this.sourceInfo.position, this.sourceInfo.length);
        }
        return this._text;
    }

    get keyword(): Keyword | null {
        if (!this._keywordChecked) {
            this._keywordChecked = true;
            if (this.tokenType === TokenType.Identifier) {
                this._keyword = lookupKeyword(this.text);
                if (this._keyword !== null) {
                    this.tokenType = TokenType.Keyword;
                }
            }
        }
        return this._keyword;
    }
}
