export default class MathFunctions {
    // Seeded PRNG (linear congruential generator)
    private static seed: number = Date.now();

    static setSeed(s: number): void {
        MathFunctions.seed = s;
    }

    private static nextRandom(): number {
        MathFunctions.seed = (MathFunctions.seed * 214013 + 2531011) & 0x7FFFFFFF;
        return (MathFunctions.seed >> 16) / 32768;
    }

    static abs(value: number): number {
        return Math.abs(value);
    }

    static atn(value: number): number {
        return Math.atan(value);
    }

    static cos(value: number): number {
        return Math.cos(value);
    }

    static sin(value: number): number {
        return Math.sin(value);
    }

    static tan(value: number): number {
        return Math.tan(value);
    }

    static sqr(value: number): number {
        return Math.sqrt(value);
    }

    static int(value: number): number {
        return Math.floor(value);
    }

    static fix(value: number): number {
        return Math.trunc(value);
    }

    static sgn(value: number): number {
        return Math.sign(value);
    }

    static log(value: number): number {
        return Math.log(value);
    }

    static exp(value: number): number {
        return Math.exp(value);
    }

    static rnd(value: number): number {
        if (value < 0) {
            // Negative: seed with |value| and return first value
            MathFunctions.setSeed(Math.abs(value));
            return MathFunctions.nextRandom();
        }
        if (value === 0) {
            // Zero: return last generated number (repeat)
            return (MathFunctions.seed >> 16) / 32768;
        }
        // Positive or no arg: next random number
        return MathFunctions.nextRandom();
    }

    static cint(value: number): number {
        return Math.round(value);
    }
}
