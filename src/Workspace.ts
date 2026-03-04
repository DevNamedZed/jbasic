export default class Workspace {
    files: Map<string, string> = new Map();
    entryPoint: string | null = null;

    addFile(name: string, source: string): void {
        this.files.set(name, source);
    }

    getFile(name: string): string | undefined {
        return this.files.get(name);
    }
}
