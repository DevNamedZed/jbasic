export enum ScriptErrorCode {
    ParseError = 'ParseError',
    RuntimeError = 'RuntimeError',
    TypeError = 'TypeError',
    DivisionByZero = 'DivisionByZero',
    Interrupted = 'Interrupted',
}

export default class ScriptError {
    readonly code: ScriptErrorCode;
    readonly message: string;
    readonly line: number;
    readonly col: number;

    constructor(code: ScriptErrorCode, message: string, line: number = 0, col: number = 0) {
        this.code = code;
        this.message = message;
        this.line = line;
        this.col = col;
    }

    toString(): string {
        if (this.line > 0) {
            return `[${this.code}] Line ${this.line}, Col ${this.col}: ${this.message}`;
        }
        return `[${this.code}] ${this.message}`;
    }

    static parse(message: string, line: number, col: number): ScriptError {
        return new ScriptError(ScriptErrorCode.ParseError, message, line, col);
    }

    static runtime(message: string, line: number = 0): ScriptError {
        return new ScriptError(ScriptErrorCode.RuntimeError, message, line);
    }

    static fromError(err: unknown): ScriptError {
        if (err instanceof ScriptError) return err;

        const msg = err instanceof Error ? err.message : String(err);

        // Try to extract line/col from parser error messages
        const parseMatch = msg.match(/^Parse error at line (\d+), col (\d+): (.+)$/);
        if (parseMatch) {
            return ScriptError.parse(
                parseMatch[3],
                parseInt(parseMatch[1], 10),
                parseInt(parseMatch[2], 10)
            );
        }

        // Check for runtime error with line reference
        const lineMatch = msg.match(/^(.+) at line (\d+)$/);
        if (lineMatch) {
            return ScriptError.runtime(lineMatch[1], parseInt(lineMatch[2], 10));
        }

        if (msg === 'Program interrupted') {
            return new ScriptError(ScriptErrorCode.Interrupted, msg);
        }

        return ScriptError.runtime(msg);
    }
}
