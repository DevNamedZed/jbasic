// MML (Music Macro Language) Parser for QBasic PLAY command
// Converts MML strings like "O2 L8 CDEFG" into note sequences

export interface MMLNote {
    frequency: number;  // Hz (0 = rest)
    duration: number;   // milliseconds
}

// Note semitone offsets from C
const NOTE_OFFSETS: Record<string, number> = {
    'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11,
};

// SOUND duration is in clock ticks (18.2 per second)
const TICKS_PER_SECOND = 18.2;

export function ticksToMs(ticks: number): number {
    return (ticks / TICKS_PER_SECOND) * 1000;
}

function noteFrequency(octave: number, semitone: number): number {
    // A4 = 440 Hz, A is semitone 9 in octave 4
    // MIDI note: (octave + 1) * 12 + semitone
    const midi = (octave + 1) * 12 + semitone;
    const a4Midi = 69; // A4
    return 440 * Math.pow(2, (midi - a4Midi) / 12);
}

function noteDurationMs(noteLength: number, dotted: boolean, tempo: number): number {
    // A whole note at tempo T BPM = (4 * 60000 / T) ms
    // noteLength 1 = whole, 2 = half, 4 = quarter, etc.
    let ms = (4 * 60000) / (tempo * noteLength);
    if (dotted) ms *= 1.5;
    return ms;
}

export function parseMML(mml: string): MMLNote[] {
    const notes: MMLNote[] = [];
    let octave = 4;
    let defaultLength = 4; // quarter note
    let tempo = 120;
    let articulation = 7 / 8; // MN (normal)

    let i = 0;
    const s = mml.toUpperCase();

    while (i < s.length) {
        const ch = s[i];

        if (ch === ' ' || ch === '\t') {
            i++;
            continue;
        }

        // Octave
        if (ch === 'O') {
            i++;
            const num = readNumber();
            if (num !== null) octave = Math.max(0, Math.min(6, num));
            continue;
        }

        // Octave up/down
        if (ch === '>') { octave = Math.min(6, octave + 1); i++; continue; }
        if (ch === '<') { octave = Math.max(0, octave - 1); i++; continue; }

        // Default length
        if (ch === 'L') {
            i++;
            const num = readNumber();
            if (num !== null && num > 0) defaultLength = num;
            continue;
        }

        // Tempo
        if (ch === 'T') {
            i++;
            const num = readNumber();
            if (num !== null && num > 0) tempo = num;
            continue;
        }

        // Articulation: MN, ML, MS
        if (ch === 'M') {
            i++;
            if (i < s.length) {
                const mode = s[i];
                if (mode === 'N') articulation = 7 / 8;
                else if (mode === 'L') articulation = 1;
                else if (mode === 'S') articulation = 3 / 4;
                i++;
            }
            continue;
        }

        // Note by number
        if (ch === 'N') {
            i++;
            const num = readNumber();
            if (num !== null) {
                if (num === 0) {
                    notes.push({ frequency: 0, duration: noteDurationMs(defaultLength, false, tempo) });
                } else {
                    const midi = num + 23; // N1 = C in octave 0
                    const freq = 440 * Math.pow(2, (midi - 69) / 12);
                    const dur = noteDurationMs(defaultLength, false, tempo);
                    notes.push({ frequency: freq, duration: dur * articulation });
                }
            }
            continue;
        }

        // Rest/Pause
        if (ch === 'P' || ch === 'R') {
            i++;
            const len = readNumber() ?? defaultLength;
            const dotted = checkDot();
            notes.push({ frequency: 0, duration: noteDurationMs(len, dotted, tempo) });
            continue;
        }

        // Notes: C D E F G A B
        if (NOTE_OFFSETS[ch] !== undefined) {
            let semitone = NOTE_OFFSETS[ch];
            i++;

            // Sharp/flat
            if (i < s.length && (s[i] === '#' || s[i] === '+')) { semitone++; i++; }
            else if (i < s.length && s[i] === '-') { semitone--; i++; }

            // Optional length
            const len = readNumber() ?? defaultLength;
            const dotted = checkDot();

            const freq = noteFrequency(octave, semitone);
            const dur = noteDurationMs(len, dotted, tempo);
            notes.push({ frequency: freq, duration: dur * articulation });
            continue;
        }

        // Skip unknown characters
        i++;
    }

    return notes;

    function readNumber(): number | null {
        let numStr = '';
        while (i < s.length && s[i] >= '0' && s[i] <= '9') {
            numStr += s[i];
            i++;
        }
        return numStr.length > 0 ? parseInt(numStr, 10) : null;
    }

    function checkDot(): boolean {
        if (i < s.length && s[i] === '.') {
            i++;
            return true;
        }
        return false;
    }
}
