import ScriptError from './ScriptError';

export default class RunResult {
    readonly errors: ScriptError[];
    readonly output: string;

    constructor(errors: ScriptError[] = [], output: string = '') {
        this.errors = errors;
        this.output = output;
    }

    get hasErrors(): boolean {
        return this.errors.length > 0;
    }

    get firstError(): ScriptError | null {
        return this.errors[0] ?? null;
    }

    static success(output: string = ''): RunResult {
        return new RunResult([], output);
    }

    static fail(error: ScriptError): RunResult {
        return new RunResult([error]);
    }
}
