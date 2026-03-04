import TokenType from './TokenType';
import LinePosition from './LinePosition';
import Token from './Token';
import Chars from './Chars';
import SourceInfo from './SourceInfo';

interface ParseResult {
    tokenType: TokenType;
    length: number;
}

export default class Tokenizer {
    private position: number;
    private line: number;
    private linePosition: number;
    private input: string;
    private char: string = '';

    constructor(input: string) {
        this.input = input;
        this.position = -1;
        this.line = 0;
        this.linePosition = -1;
    }

    get currentChar(): string {
        return this.char;
    }

    nextChar(): boolean {
        const next = this.position + 1;
        if (next >= this.input.length) {
            return false;
        }

        const current = this.currentChar;
        if (current === '\n') {
            this.line++;
            this.linePosition = -1;
        }

        this.linePosition++;
        this.position++;
        this.char = this.input.charAt(next);
        return true;
    }

    peek(): string | null {
        const next = this.position + 1;
        return next >= this.input.length ? null : this.input.charAt(next);
    }

    readToEnd(): Token[] {
        const tokens: Token[] = [];
        let token: Token | null = null;

        while ((token = this.nextToken()) != null) {
            tokens.push(token);
        }

        return tokens;
    }

    nextToken(): Token | null {
        if (!this.nextChar()) {
            return null;
        }

        if (!this.skipWhiteSpace()) {
            return null;
        }

        const lineStart = this.createLinePosition();
        const currentChar = this.currentChar;
        const startPosition = this.position;
        let tokenType: TokenType = TokenType.Error;
        let peekChar: string | null = null;
        let length = 1;

        switch (currentChar) {
            case '\n':
                tokenType = TokenType.NewLine;
                break;

            case '=':
                tokenType = TokenType.Equals;
                break;

            case '<':
                peekChar = this.peek();
                if (peekChar === '=') {
                    length++;
                    this.nextChar();
                    tokenType = TokenType.LessThanEquals;
                } else if (peekChar === '>') {
                    length++;
                    this.nextChar();
                    tokenType = TokenType.LessThanGreaterThan;
                } else {
                    tokenType = TokenType.LessThan;
                }
                break;

            case '>':
                peekChar = this.peek();
                if (peekChar === '=') {
                    length++;
                    this.nextChar();
                    tokenType = TokenType.GreaterThanEquals;
                } else {
                    tokenType = TokenType.GreaterThan;
                }
                break;

            case '+':
                tokenType = TokenType.Plus;
                break;

            case '\'':
                {
                    const result = this.parseComment();
                    length += result.length;
                    tokenType = result.tokenType;
                }
                break;

            case '-':
                tokenType = TokenType.Dash;
                break;

            case '*':
                tokenType = TokenType.Star;
                break;

            case '/':
                tokenType = TokenType.ForwardSlash;
                break;

            case '\\':
                tokenType = TokenType.Backslash;
                break;

            case '^':
                tokenType = TokenType.Caret;
                break;

            case ')':
                tokenType = TokenType.CloseParentheses;
                break;

            case '(':
                tokenType = TokenType.OpenParentheses;
                break;

            case ',':
                tokenType = TokenType.Comma;
                break;

            case ';':
                tokenType = TokenType.Semicolon;
                break;

            case ':':
                tokenType = TokenType.Colon;
                break;

            case '#':
                tokenType = TokenType.Hash;
                break;

            case '.':
                {
                    const peek = this.peek();
                    if (peek !== null && Chars.isNumberChar(peek)) {
                        const result = this.parseNumber();
                        length = result.length;
                        tokenType = TokenType.Float; // started with '.', so always a float
                    } else {
                        tokenType = TokenType.Dot;
                    }
                }
                break;

            case '"':
                {
                    const result = this.parseString();
                    length = result.length;
                    tokenType = result.tokenType;
                }
                break;

            case '0':
            case '1':
            case '2':
            case '3':
            case '4':
            case '5':
            case '6':
            case '7':
            case '8':
            case '9':
                {
                    const result = this.parseNumber();
                    length = result.length;
                    tokenType = result.tokenType;
                }
                break;

            case '&':
                {
                    const peek = this.peek();
                    if (peek !== null && peek.toUpperCase() === 'H') {
                        // &H hex literal: &H0, &HFF, &H1A2B
                        this.nextChar(); // consume 'H'
                        length++;
                        while (this.peek() !== null && /[0-9a-fA-F]/.test(this.peek()!)) {
                            this.nextChar();
                            length++;
                        }
                        // Consume optional & suffix (e.g., &H1A2B&)
                        if (this.peek() === '&') {
                            this.nextChar();
                            length++;
                        }
                        tokenType = TokenType.Integer;
                    } else if (peek !== null && peek.toUpperCase() === 'O') {
                        // &O octal literal: &O17
                        this.nextChar(); // consume 'O'
                        length++;
                        while (this.peek() !== null && /[0-7]/.test(this.peek()!)) {
                            this.nextChar();
                            length++;
                        }
                        tokenType = TokenType.Integer;
                    } else {
                        tokenType = TokenType.Error;
                    }
                }
                break;

            default:
                if (Chars.isAlphabetChar(currentChar)) {
                    const result = this.parseIdentifier();
                    length = result.length;
                    tokenType = result.tokenType;
                }
                break;
        }

        return new Token(
            tokenType,
            this.input,
            new SourceInfo(lineStart, this.createLinePosition(), startPosition, length));
    }

    private skipWhiteSpace(): boolean {
        // Skip spaces, tabs, and carriage returns — but NOT newlines
        while (this.currentChar === ' ' || this.currentChar === '\t' || this.currentChar === '\r') {
            if (!this.nextChar()) {
                return false;
            }
        }
        return true;
    }

    private parseString(): ParseResult {
        let length = 1;
        while (this.nextChar()) {
            length++;
            if (this.currentChar === '"') {
                break;
            }
            if (this.currentChar === '\n') {
                // String ended at end of line (no closing quote)
                break;
            }
        }
        return { tokenType: TokenType.String, length };
    }

    private parseNumber(): ParseResult {
        let tokenType: TokenType = TokenType.Integer;
        let length = 1;
        let done = false;

        while (!done && this.peek() !== null) {
            const peekChar = this.peek()!;
            switch (peekChar) {
                case '.':
                    if (tokenType === TokenType.Float) {
                        // second decimal point - stop
                        done = true;
                    } else {
                        tokenType = TokenType.Float;
                        this.nextChar();
                        length++;
                    }
                    break;

                case '0':
                case '1':
                case '2':
                case '3':
                case '4':
                case '5':
                case '6':
                case '7':
                case '8':
                case '9':
                    this.nextChar();
                    length++;
                    break;

                default:
                    done = true;
                    break;
            }
        }

        // A lone '.' is not a valid number
        if (tokenType === TokenType.Float && length === 1 && this.currentChar === '.') {
            tokenType = TokenType.Error;
        }

        // Check for numeric type suffix: # (double), ! (single), & (long), % (integer)
        const suffix = this.peek();
        if (suffix === '#' || suffix === '!' || suffix === '&' || suffix === '%') {
            this.nextChar();
            length++;
            // Treat as float for # and !, keep as integer for & and %
            if (suffix === '#' || suffix === '!') {
                tokenType = TokenType.Float;
            }
        }

        return { length, tokenType };
    }

    private parseIdentifier(): ParseResult {
        let length = 1;
        let tokenType: TokenType = TokenType.Identifier;
        while (Chars.isAlphaNumeric(this.peek() ?? '') && this.nextChar()) {
            length++;
        }

        const peek = this.peek();
        switch (peek) {
            case '%':
                this.nextChar();
                length++;
                tokenType = TokenType.IntegerIdentifier;
                break;

            case '&':
                this.nextChar();
                length++;
                tokenType = TokenType.LongIdentifier;
                break;

            case '!':
                this.nextChar();
                length++;
                tokenType = TokenType.SingleIdentifier;
                break;

            case '#':
                this.nextChar();
                length++;
                tokenType = TokenType.DoubleIdentifier;
                break;

            case '$':
                this.nextChar();
                length++;
                tokenType = TokenType.StringIdentifier;
                break;
        }

        return { length, tokenType };
    }

    private parseComment(): ParseResult {
        let length = 1;
        while (this.peek() !== '\n' && this.peek() !== null && this.nextChar()) {
            length++;
        }
        return { tokenType: TokenType.Comment, length };
    }

    private createLinePosition(): LinePosition {
        return new LinePosition(this.line, this.linePosition);
    }
}
