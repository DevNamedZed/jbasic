export type QBValue = number | string;

export interface DebugVariable {
    name: string;
    value: QBValue;
    type: 'number' | 'string';
}

export interface DebugArray {
    name: string;
    dimensions: number[];
    lowerBounds?: number[];
    values: QBValue[];
}

export interface DebugFrame {
    name: string;       // '<module>', 'SUB Foo', 'FUNCTION Bar'
    line: number;       // Current line (1-based)
    variables: DebugVariable[];
}

export interface DebugState {
    line: number;
    callStack: DebugFrame[];
    variables: DebugVariable[];
    arrays: DebugArray[];
    running: boolean;
    paused: boolean;
}

export type DebugEventType = 'paused' | 'resumed' | 'ended' | 'error' | 'output';

export interface DebugEvent {
    type: DebugEventType;
    state: DebugState;
    error?: string;
}

export type DebugEventCallback = (event: DebugEvent) => void;

export enum StepMode {
    None = 'none',
    Over = 'over',       // Execute next statement, skip into SUB/FUNCTION
    Into = 'into',       // Execute next statement, enter SUB/FUNCTION
    Out = 'out',         // Run until current scope exits
}

export interface BreakpointInfo {
    line: number;
    condition?: string;    // Expression to evaluate — only pause when truthy
    hitCount?: number;     // Only pause on Nth hit
    logMessage?: string;   // Log message instead of pausing (logpoint)
}

/**
 * Debug controller — attached to an Interpreter to enable debugging.
 *
 * The interpreter calls `onBeforeStatement(line, depth)` before every statement.
 * If it should pause, it returns a Promise that blocks execution until
 * the debugger calls continue/step.
 */
export default class Debugger {
    private breakpoints: Map<number, BreakpointInfo> = new Map();
    private hitCounts: Map<number, number> = new Map();
    private stepMode: StepMode = StepMode.None;
    private stepDepth: number = 0;
    private paused = false;
    private running = false;
    private resumeResolve: (() => void) | null = null;
    private onEvent: DebugEventCallback;
    private stateProvider: (() => DebugState) | null = null;
    private immediateEvaluator: ((source: string) => Promise<string>) | null = null;
    private variableSetter: ((name: string, value: QBValue) => void) | null = null;

    constructor(onEvent: DebugEventCallback) {
        this.onEvent = onEvent;
    }

    // ── Breakpoint management ──

    setBreakpoint(line: number, info?: Partial<BreakpointInfo>): void {
        this.breakpoints.set(line, { line, ...info });
    }

    removeBreakpoint(line: number): void {
        this.breakpoints.delete(line);
        this.hitCounts.delete(line);
    }

    toggleBreakpoint(line: number): boolean {
        if (this.breakpoints.has(line)) {
            this.breakpoints.delete(line);
            this.hitCounts.delete(line);
            return false;
        } else {
            this.breakpoints.set(line, { line });
            return true;
        }
    }

    hasBreakpoint(line: number): boolean {
        return this.breakpoints.has(line);
    }

    getBreakpoint(line: number): BreakpointInfo | undefined {
        return this.breakpoints.get(line);
    }

    getBreakpoints(): number[] {
        return Array.from(this.breakpoints.keys()).sort((a, b) => a - b);
    }

    getBreakpointInfos(): BreakpointInfo[] {
        return Array.from(this.breakpoints.values()).sort((a, b) => a.line - b.line);
    }

    clearBreakpoints(): void {
        this.breakpoints.clear();
        this.hitCounts.clear();
    }

    // ── Execution control ──

    continue(): void {
        this.stepMode = StepMode.None;
        this.resume();
    }

    stepOver(): void {
        this.stepMode = StepMode.Over;
        this.stepDepth = this.getCurrentDepth();
        this.resume();
    }

    stepInto(): void {
        this.stepMode = StepMode.Into;
        this.resume();
    }

    stepOut(): void {
        this.stepMode = StepMode.Out;
        this.stepDepth = this.getCurrentDepth();
        this.resume();
    }

    pause(): void {
        // Will pause on next statement
        this.stepMode = StepMode.Into;
    }

    // ── State ──

    get isPaused(): boolean {
        return this.paused;
    }

    get isRunning(): boolean {
        return this.running;
    }

    setStateProvider(provider: () => DebugState): void {
        this.stateProvider = provider;
    }

    setImmediateEvaluator(evaluator: (source: string) => Promise<string>): void {
        this.immediateEvaluator = evaluator;
    }

    setVariableSetter(setter: (name: string, value: QBValue) => void): void {
        this.variableSetter = setter;
    }

    setVariable(name: string, value: QBValue): void {
        if (!this.variableSetter) {
            throw new Error('No interpreter attached for variable modification');
        }
        this.variableSetter(name, value);
    }

    getState(): DebugState | null {
        return this.stateProvider?.() ?? null;
    }

    async evaluateImmediate(source: string): Promise<string> {
        if (!this.immediateEvaluator) {
            throw new Error('No interpreter attached for immediate evaluation');
        }
        return this.immediateEvaluator(source);
    }

    // ── Called by Interpreter ──

    onStarted(): void {
        this.running = true;
        this.paused = false;
    }

    onEnded(): void {
        this.running = false;
        this.paused = false;
        const state = this.getState();
        if (state) {
            this.onEvent({ type: 'ended', state });
        }
    }

    /**
     * Called by the interpreter before each statement.
     * Returns a Promise that resolves immediately if execution should continue,
     * or blocks until the debugger says to resume.
     */
    async onBeforeStatement(line: number, depth: number): Promise<void> {
        if (!this.running) return;

        const result = await this.shouldPause(line, depth);
        if (result === 'skip') return;
        if (result === 'log') {
            // Logpoint — output the message but don't pause
            const bp = this.breakpoints.get(line);
            if (bp?.logMessage) {
                const state = this.getState();
                if (state) {
                    this.onEvent({ type: 'output', state, error: bp.logMessage });
                }
            }
            return;
        }

        this.paused = true;
        const state = this.getState();
        if (state) {
            state.paused = true;
            this.onEvent({ type: 'paused', state });
        }

        // Block execution until resume is called
        await new Promise<void>((resolve) => {
            this.resumeResolve = resolve;
        });

        this.paused = false;
        const newState = this.getState();
        if (newState) {
            newState.paused = false;
            this.onEvent({ type: 'resumed', state: newState });
        }
    }

    // ── Private ──

    private async shouldPause(line: number, depth: number): Promise<'pause' | 'skip' | 'log'> {
        // Step mode takes priority
        switch (this.stepMode) {
            case StepMode.Into:
                return 'pause';
            case StepMode.Over:
                if (depth <= this.stepDepth) return 'pause';
                break;
            case StepMode.Out:
                if (depth < this.stepDepth) return 'pause';
                break;
        }

        // Breakpoint check
        const bp = this.breakpoints.get(line);
        if (!bp) return 'skip';

        // Hit count tracking
        const hits = (this.hitCounts.get(line) ?? 0) + 1;
        this.hitCounts.set(line, hits);

        // Hit count condition
        if (bp.hitCount && hits < bp.hitCount) return 'skip';

        // Conditional breakpoint — evaluate expression
        if (bp.condition && this.immediateEvaluator) {
            try {
                const result = await this.immediateEvaluator(`PRINT ${bp.condition}`);
                const trimmed = result.trim();
                // Falsy: empty, "0", "FALSE"
                if (!trimmed || trimmed === '0' || trimmed.toUpperCase() === 'FALSE') {
                    return 'skip';
                }
            } catch {
                // If condition fails to evaluate, still pause
            }
        }

        // Logpoint
        if (bp.logMessage) return 'log';

        return 'pause';
    }

    private resume(): void {
        if (this.resumeResolve) {
            const resolve = this.resumeResolve;
            this.resumeResolve = null;
            resolve();
        }
    }

    private getCurrentDepth(): number {
        const state = this.getState();
        return state?.callStack.length ?? 0;
    }
}
