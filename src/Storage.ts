export default abstract class Storage {
    abstract readFile(path: string): string;
    abstract writeFile(path: string, content: string): void;
    abstract exists(path: string): boolean;
}
