// CodeMirror 6 breakpoint gutter
// Click line numbers to toggle breakpoints (red dots).

import { StateField, StateEffect, RangeSet, EditorState } from '@codemirror/state';
import { GutterMarker, gutter, EditorView } from '@codemirror/view';

// Effect to toggle a breakpoint
export const toggleBreakpoint = StateEffect.define<{ pos: number; on: boolean }>();

// Effect to clear all breakpoints
export const clearBreakpoints = StateEffect.define<void>();

class BreakpointMarker extends GutterMarker {
    toDOM(): Text {
        return document.createTextNode('\u25CF');
    }
}

const breakpointMarker = new BreakpointMarker();

// State field that tracks breakpoint positions
export const breakpointState = StateField.define<RangeSet<BreakpointMarker>>({
    create() {
        return RangeSet.empty;
    },
    update(set, tr) {
        set = set.map(tr.changes);
        for (const effect of tr.effects) {
            if (effect.is(toggleBreakpoint)) {
                const { pos, on } = effect.value;
                if (on) {
                    set = set.update({ add: [breakpointMarker.range(pos)] });
                } else {
                    set = set.update({ filter: (from) => from !== pos });
                }
            }
            if (effect.is(clearBreakpoints)) {
                set = RangeSet.empty;
            }
        }
        return set;
    },
});

// Get line numbers with breakpoints
export function getBreakpointLines(state: EditorState): number[] {
    const lines: number[] = [];
    const bps = state.field(breakpointState);
    const iter = bps.iter();
    while (iter.value) {
        lines.push(state.doc.lineAt(iter.from).number);
        iter.next();
    }
    return lines.sort((a, b) => a - b);
}

// Check if a line has a breakpoint
function hasBreakpoint(state: EditorState, pos: number): boolean {
    const bps = state.field(breakpointState);
    let found = false;
    bps.between(pos, pos, () => { found = true; });
    return found;
}

export type BreakpointChangeCallback = (line: number, active: boolean) => void;

let breakpointCallback: BreakpointChangeCallback | null = null;

export function setBreakpointCallback(cb: BreakpointChangeCallback | null): void {
    breakpointCallback = cb;
}

// Gutter that displays breakpoint markers and handles clicks
export const breakpointGutter = gutter({
    class: 'cm-breakpoint-gutter',
    markers: (view) => view.state.field(breakpointState),
    initialSpacer: () => breakpointMarker,
    domEventHandlers: {
        mousedown(view, line) {
            const lineStart = line.from;
            const lineNumber = view.state.doc.lineAt(lineStart).number;
            const has = hasBreakpoint(view.state, lineStart);
            view.dispatch({
                effects: toggleBreakpoint.of({ pos: lineStart, on: !has }),
            });
            if (breakpointCallback) {
                breakpointCallback(lineNumber, !has);
            }
            return true;
        },
    },
});
