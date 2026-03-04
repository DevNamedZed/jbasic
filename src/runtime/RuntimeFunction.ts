export default abstract class RuntimeFunction {
    abstract readonly name: string;
    abstract execute(...args: unknown[]): unknown;
}
