import JBasic, { TestIO, Debugger, StepMode } from '../../src/JBasic';
import type { DebugEvent, DebugState } from '../../src/JBasic';

function createDebugSetup() {
    const events: DebugEvent[] = [];
    const io = new TestIO();
    const dbg = new Debugger((event) => events.push(event));
    const jbasic = new JBasic(io, dbg);
    return { events, io, dbg, jbasic };
}

describe('Debugger', () => {
    describe('Breakpoints', () => {
        test('setBreakpoint and hasBreakpoint', () => {
            const { dbg } = createDebugSetup();
            dbg.setBreakpoint(5);
            expect(dbg.hasBreakpoint(5)).toBe(true);
            expect(dbg.hasBreakpoint(3)).toBe(false);
        });

        test('removeBreakpoint', () => {
            const { dbg } = createDebugSetup();
            dbg.setBreakpoint(5);
            dbg.removeBreakpoint(5);
            expect(dbg.hasBreakpoint(5)).toBe(false);
        });

        test('toggleBreakpoint', () => {
            const { dbg } = createDebugSetup();
            expect(dbg.toggleBreakpoint(5)).toBe(true); // added
            expect(dbg.hasBreakpoint(5)).toBe(true);
            expect(dbg.toggleBreakpoint(5)).toBe(false); // removed
            expect(dbg.hasBreakpoint(5)).toBe(false);
        });

        test('getBreakpoints returns sorted list', () => {
            const { dbg } = createDebugSetup();
            dbg.setBreakpoint(10);
            dbg.setBreakpoint(3);
            dbg.setBreakpoint(7);
            expect(dbg.getBreakpoints()).toEqual([3, 7, 10]);
        });

        test('clearBreakpoints removes all', () => {
            const { dbg } = createDebugSetup();
            dbg.setBreakpoint(1);
            dbg.setBreakpoint(2);
            dbg.clearBreakpoints();
            expect(dbg.getBreakpoints()).toEqual([]);
        });
    });

    describe('Step modes', () => {
        test('stepInto pauses on every statement', async () => {
            const { events, dbg, jbasic } = createDebugSetup();

            // Set to step mode before running
            dbg.stepInto();

            const runPromise = jbasic.run([
                'x = 1',
                'x = 2',
                'PRINT x',
            ].join('\n'));

            // Wait for first pause
            await waitForEvent(events, 'paused');
            expect(dbg.isPaused).toBe(true);
            expect(dbg.isRunning).toBe(true);

            let state = events[events.length - 1].state;
            expect(state.line).toBe(1);
            expect(state.paused).toBe(true);

            // Step into next
            dbg.stepInto();
            await waitForEvent(events, 'paused', 2);

            state = events[events.length - 1].state;
            expect(state.line).toBe(2);

            // Continue to run freely
            dbg.continue();
            await runPromise;

            // Should have 'ended' event
            const endEvents = events.filter(e => e.type === 'ended');
            expect(endEvents.length).toBe(1);
        });

        test('breakpoint pauses at specific line', async () => {
            const { events, dbg, jbasic, io } = createDebugSetup();

            dbg.setBreakpoint(3); // Pause on line 3

            const runPromise = jbasic.run([
                'x = 10',
                'x = 20',
                'PRINT x',
            ].join('\n'));

            // Should pause at line 3
            await waitForEvent(events, 'paused');
            const state = events[events.length - 1].state;
            expect(state.line).toBe(3);

            // Variables should include x = 20
            const xVar = state.variables.find(v => v.name === 'X');
            expect(xVar).toBeDefined();
            expect(xVar!.value).toBe(20);

            // Continue
            dbg.continue();
            await runPromise;

            expect(io.output).toBe(' 20 \n');
        });
    });

    describe('Variable inspection', () => {
        test('getState returns current variables', async () => {
            const { events, dbg, jbasic } = createDebugSetup();

            dbg.setBreakpoint(3);

            const runPromise = jbasic.run([
                'a = 42',
                'b$ = "hello"',
                'PRINT a; b$',
            ].join('\n'));

            await waitForEvent(events, 'paused');
            const state = dbg.getState();
            expect(state).not.toBeNull();

            const aVar = state!.variables.find(v => v.name === 'A');
            expect(aVar).toBeDefined();
            expect(aVar!.value).toBe(42);
            expect(aVar!.type).toBe('number');

            const bVar = state!.variables.find(v => v.name === 'B$');
            expect(bVar).toBeDefined();
            expect(bVar!.value).toBe('hello');
            expect(bVar!.type).toBe('string');

            dbg.continue();
            await runPromise;
        });

        test('getState returns array info', async () => {
            const { events, dbg, jbasic } = createDebugSetup();

            dbg.setBreakpoint(3);

            const runPromise = jbasic.run([
                'DIM a(5)',
                'a(1) = 99',
                'PRINT a(1)',
            ].join('\n'));

            await waitForEvent(events, 'paused');
            const state = dbg.getState();
            expect(state).not.toBeNull();

            const arr = state!.arrays.find(a => a.name === 'A');
            expect(arr).toBeDefined();
            expect(arr!.values[1]).toBe(99);

            dbg.continue();
            await runPromise;
        });
    });

    describe('Call stack', () => {
        test('shows SUB in call stack', async () => {
            const { events, dbg, jbasic } = createDebugSetup();

            dbg.setBreakpoint(6); // Inside the SUB

            const runPromise = jbasic.run([
                'CALL MyTest',
                'END',
                'SUB MyTest',
                '  x = 1',
                '  x = 2',
                '  PRINT x',
                'END SUB',
            ].join('\n'));

            await waitForEvent(events, 'paused');
            const state = events[events.length - 1].state;

            // Call stack should show <module> and SUB MyTest
            expect(state.callStack.length).toBe(2);
            expect(state.callStack[0].name).toBe('<module>');
            expect(state.callStack[1].name).toBe('SUB MyTest');

            dbg.continue();
            await runPromise;
        });
    });

    describe('Immediate evaluation', () => {
        test('evaluateImmediate reads variable from paused program', async () => {
            const { events, io, dbg, jbasic } = createDebugSetup();

            dbg.setBreakpoint(2);

            const runPromise = jbasic.run([
                'x = 42',
                'PRINT x',
            ].join('\n'));

            await waitForEvent(events, 'paused');
            const output = await dbg.evaluateImmediate('PRINT x');
            expect(output).toBe(' 42 \n');

            dbg.continue();
            await runPromise;
        });

        test('evaluateImmediate modifies variable in paused program', async () => {
            const { events, io, dbg, jbasic } = createDebugSetup();

            dbg.setBreakpoint(2);

            const runPromise = jbasic.run([
                'x = 42',
                'PRINT x',
            ].join('\n'));

            await waitForEvent(events, 'paused');
            await dbg.evaluateImmediate('x = 100');
            dbg.continue();
            await runPromise;
            expect(io.output).toContain('100');
        });
    });

    describe('Conditional breakpoints', () => {
        test('conditional breakpoint only pauses when condition is truthy', async () => {
            const { events, dbg, jbasic, io } = createDebugSetup();

            // Set conditional breakpoint: only pause when i = 3
            dbg.setBreakpoint(2, { condition: 'i = 3' });

            const runPromise = jbasic.run([
                'FOR i = 1 TO 5',
                '  PRINT i',
                'NEXT i',
            ].join('\n'));

            // Should pause when i = 3
            await waitForEvent(events, 'paused');
            const state = events.find(e => e.type === 'paused')!.state;
            const iVar = state.variables.find(v => v.name === 'I');
            expect(iVar).toBeDefined();
            expect(iVar!.value).toBe(3);

            dbg.continue();
            await runPromise;
        });

        test('setVariable modifies variable during debug', async () => {
            const { events, dbg, jbasic, io } = createDebugSetup();

            dbg.setBreakpoint(2);

            const runPromise = jbasic.run([
                'x = 42',
                'PRINT x',
            ].join('\n'));

            await waitForEvent(events, 'paused');
            dbg.setVariable('X', 999);
            dbg.continue();
            await runPromise;
            expect(io.output).toContain('999');
        });

        test('getBreakpointInfos returns condition info', () => {
            const { dbg } = createDebugSetup();
            dbg.setBreakpoint(5, { condition: 'x > 10' });
            const infos = dbg.getBreakpointInfos();
            expect(infos.length).toBe(1);
            expect(infos[0].line).toBe(5);
            expect(infos[0].condition).toBe('x > 10');
        });
    });

    describe('Lifecycle events', () => {
        test('emits paused, resumed, ended events', async () => {
            const { events, dbg, jbasic } = createDebugSetup();

            dbg.setBreakpoint(1);

            const runPromise = jbasic.run('PRINT "test"');

            await waitForEvent(events, 'paused');
            dbg.continue();
            await runPromise;

            const types = events.map(e => e.type);
            expect(types).toContain('paused');
            expect(types).toContain('resumed');
            expect(types).toContain('ended');
        });

        test('ended event fires after normal completion', async () => {
            const { events, jbasic } = createDebugSetup();

            await jbasic.run('PRINT "hello"');

            const endEvents = events.filter(e => e.type === 'ended');
            expect(endEvents.length).toBe(1);
        });
    });
});

// Helper to wait for a specific event type to appear
function waitForEvent(events: DebugEvent[], type: string, count = 1): Promise<void> {
    return new Promise((resolve) => {
        const check = () => {
            const matching = events.filter(e => e.type === type);
            if (matching.length >= count) {
                resolve();
                return;
            }
            setTimeout(check, 5);
        };
        check();
    });
}
