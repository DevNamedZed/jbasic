// VirtualFileSystem — enhanced VFS with events and IndexedDB persistence.

export interface VFSEntry {
    path: string;
    content: string;
    isDirectory: boolean;
    lastModified: number;
}

export type VFSEventType = 'create' | 'update' | 'delete' | 'rename';

export interface VFSEvent {
    type: VFSEventType;
    path: string;
    oldPath?: string;
}

export type VFSListener = (event: VFSEvent) => void;

const DB_NAME = 'jbasic-vfs';
const DB_STORE = 'files';
const DB_VERSION = 1;

export default class VirtualFileSystem {
    private files = new Map<string, VFSEntry>();
    private listeners: VFSListener[] = [];
    private persistTimer: ReturnType<typeof setTimeout> | null = null;
    private db: IDBDatabase | null = null;

    // Path normalization: uppercase, forward slashes, leading /
    private normalizePath(path: string): string {
        let p = path.replace(/\\/g, '/').toUpperCase();
        if (!p.startsWith('/')) p = '/' + p;
        // Remove trailing slash (except root)
        if (p.length > 1 && p.endsWith('/')) p = p.slice(0, -1);
        return p;
    }

    private parentDir(path: string): string {
        const idx = path.lastIndexOf('/');
        return idx <= 0 ? '/' : path.slice(0, idx);
    }

    private emit(event: VFSEvent): void {
        for (const listener of this.listeners) {
            listener(event);
        }
    }

    on(listener: VFSListener): void {
        this.listeners.push(listener);
    }

    off(listener: VFSListener): void {
        const idx = this.listeners.indexOf(listener);
        if (idx >= 0) this.listeners.splice(idx, 1);
    }

    // Auto-create parent directories
    private ensureParents(path: string): void {
        const parts = path.split('/').filter(p => p.length > 0);
        let current = '';
        for (let i = 0; i < parts.length - 1; i++) {
            current += '/' + parts[i];
            if (!this.files.has(current)) {
                this.files.set(current, {
                    path: current,
                    content: '',
                    isDirectory: true,
                    lastModified: Date.now(),
                });
            }
        }
    }

    exists(path: string): boolean {
        return this.files.has(this.normalizePath(path));
    }

    readFile(path: string): string | null {
        const entry = this.files.get(this.normalizePath(path));
        if (!entry || entry.isDirectory) return null;
        return entry.content;
    }

    writeFile(path: string, content: string): void {
        const norm = this.normalizePath(path);
        this.ensureParents(norm);
        const existing = this.files.get(norm);
        const isNew = !existing;
        this.files.set(norm, {
            path: norm,
            content,
            isDirectory: false,
            lastModified: Date.now(),
        });
        this.emit({ type: isNew ? 'create' : 'update', path: norm });
        this.schedulePersist();
    }

    deleteFile(path: string): boolean {
        const norm = this.normalizePath(path);
        if (!this.files.has(norm)) return false;

        // If directory, delete all children
        const entry = this.files.get(norm)!;
        if (entry.isDirectory) {
            const prefix = norm + '/';
            for (const key of Array.from(this.files.keys())) {
                if (key.startsWith(prefix)) {
                    this.files.delete(key);
                }
            }
        }

        this.files.delete(norm);
        this.emit({ type: 'delete', path: norm });
        this.schedulePersist();
        return true;
    }

    mkdir(path: string): void {
        const norm = this.normalizePath(path);
        if (this.files.has(norm)) return;
        this.ensureParents(norm);
        this.files.set(norm, {
            path: norm,
            content: '',
            isDirectory: true,
            lastModified: Date.now(),
        });
        this.emit({ type: 'create', path: norm });
        this.schedulePersist();
    }

    rename(oldPath: string, newPath: string): boolean {
        const normOld = this.normalizePath(oldPath);
        const normNew = this.normalizePath(newPath);
        const entry = this.files.get(normOld);
        if (!entry) return false;

        this.ensureParents(normNew);

        if (entry.isDirectory) {
            // Rename directory and all children
            const prefix = normOld + '/';
            const toRename: [string, VFSEntry][] = [];
            for (const [key, val] of this.files) {
                if (key === normOld || key.startsWith(prefix)) {
                    toRename.push([key, val]);
                }
            }
            for (const [key, val] of toRename) {
                this.files.delete(key);
                const newKey = normNew + key.slice(normOld.length);
                val.path = newKey;
                val.lastModified = Date.now();
                this.files.set(newKey, val);
            }
        } else {
            this.files.delete(normOld);
            entry.path = normNew;
            entry.lastModified = Date.now();
            this.files.set(normNew, entry);
        }

        this.emit({ type: 'rename', path: normNew, oldPath: normOld });
        this.schedulePersist();
        return true;
    }

    listDir(path: string): VFSEntry[] {
        const norm = this.normalizePath(path);
        const prefix = norm === '/' ? '/' : norm + '/';
        const results: VFSEntry[] = [];

        for (const [key, entry] of this.files) {
            if (key === norm) continue;
            // Direct child: starts with prefix and has no further /
            if (key.startsWith(prefix)) {
                const rest = key.slice(prefix.length);
                if (!rest.includes('/')) {
                    results.push(entry);
                }
            }
        }

        // Sort: directories first, then alphabetical
        results.sort((a, b) => {
            if (a.isDirectory !== b.isDirectory) return a.isDirectory ? -1 : 1;
            return a.path.localeCompare(b.path);
        });

        return results;
    }

    getAllFiles(): VFSEntry[] {
        return Array.from(this.files.values()).filter(e => !e.isDirectory);
    }

    // IndexedDB persistence
    async load(): Promise<void> {
        try {
            this.db = await this.openDB();
            const entries = await this.readAll();
            for (const entry of entries) {
                this.files.set(entry.path, entry);
            }
        } catch (_) {
            // IndexedDB not available — operate in-memory only
        }
    }

    private schedulePersist(): void {
        if (this.persistTimer) clearTimeout(this.persistTimer);
        this.persistTimer = setTimeout(() => {
            this.persist();
            this.persistTimer = null;
        }, 1000);
    }

    async persist(): Promise<void> {
        if (!this.db) return;
        try {
            const tx = this.db.transaction(DB_STORE, 'readwrite');
            const store = tx.objectStore(DB_STORE);
            store.clear();
            for (const entry of this.files.values()) {
                store.put(entry);
            }
            await new Promise<void>((resolve, reject) => {
                tx.oncomplete = () => resolve();
                tx.onerror = () => reject(tx.error);
            });
        } catch (_) {}
    }

    private openDB(): Promise<IDBDatabase> {
        return new Promise((resolve, reject) => {
            const req = indexedDB.open(DB_NAME, DB_VERSION);
            req.onupgradeneeded = () => {
                const db = req.result;
                if (!db.objectStoreNames.contains(DB_STORE)) {
                    db.createObjectStore(DB_STORE, { keyPath: 'path' });
                }
            };
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => reject(req.error);
        });
    }

    private readAll(): Promise<VFSEntry[]> {
        return new Promise((resolve, reject) => {
            if (!this.db) return resolve([]);
            const tx = this.db.transaction(DB_STORE, 'readonly');
            const store = tx.objectStore(DB_STORE);
            const req = store.getAll();
            req.onsuccess = () => resolve(req.result as VFSEntry[]);
            req.onerror = () => reject(req.error);
        });
    }
}
