export default class StringFunctions {
    static len(s: string): number {
        return s.length;
    }

    static left(s: string, n: number): string {
        return s.substring(0, n);
    }

    static right(s: string, n: number): string {
        return s.substring(s.length - n);
    }

    static mid(s: string, start: number, length?: number): string {
        // QBasic MID$ is 1-based
        if (length !== undefined) {
            return s.substring(start - 1, start - 1 + length);
        }
        return s.substring(start - 1);
    }

    static instr(s: string, find: string): number;
    static instr(start: number, s: string, find: string): number;
    static instr(sOrStart: string | number, findOrS: string, find?: string): number {
        if (typeof sOrStart === 'number') {
            // INSTR(start, s$, find$)
            const result = findOrS.indexOf(find!, sOrStart - 1);
            return result === -1 ? 0 : result + 1;
        }
        // INSTR(s$, find$)
        const result = sOrStart.indexOf(findOrS);
        return result === -1 ? 0 : result + 1;
    }

    static ltrim(s: string): string {
        return s.replace(/^\s+/, '');
    }

    static rtrim(s: string): string {
        return s.replace(/\s+$/, '');
    }

    static ucase(s: string): string {
        return s.toUpperCase();
    }

    static lcase(s: string): string {
        return s.toLowerCase();
    }

    static str(n: number): string {
        // QBasic STR$ adds a leading space for positive numbers
        return n >= 0 ? ' ' + n.toString() : n.toString();
    }

    static val(s: string): number {
        const result = parseFloat(s);
        return isNaN(result) ? 0 : result;
    }

    static chr(n: number): string {
        return String.fromCharCode(n);
    }

    static asc(s: string): number {
        return s.charCodeAt(0);
    }

    static string$(n: number, charOrCode: string | number): string {
        const ch = typeof charOrCode === 'number' ? String.fromCharCode(charOrCode) : charOrCode;
        return ch.repeat(n);
    }

    static space(n: number): string {
        return ' '.repeat(n);
    }
}
