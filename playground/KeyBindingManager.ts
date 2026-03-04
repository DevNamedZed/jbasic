import CommandRegistry from './CommandRegistry';

interface KeyBinding {
    shortcut: string;
    commandId: string;
}

function normalizeShortcut(shortcut: string): string {
    // Normalize shortcut string to consistent format
    return shortcut.toLowerCase()
        .replace(/ctrl\+/g, 'ctrl+')
        .replace(/shift\+/g, 'shift+')
        .replace(/alt\+/g, 'alt+');
}

function eventToShortcut(e: KeyboardEvent): string {
    const parts: string[] = [];
    if (e.ctrlKey || e.metaKey) parts.push('ctrl');
    if (e.shiftKey) parts.push('shift');
    if (e.altKey) parts.push('alt');

    let key = e.key.toLowerCase();
    // Normalize special keys
    if (key === '=' || key === '+') key = '=';

    parts.push(key);
    return parts.join('+');
}

export default class KeyBindingManager {
    private bindings: Map<string, string> = new Map(); // shortcut → commandId
    private registry: CommandRegistry;

    constructor(registry: CommandRegistry) {
        this.registry = registry;
    }

    bind(shortcut: string, commandId: string): void {
        this.bindings.set(normalizeShortcut(shortcut), commandId);
    }

    unbind(shortcut: string): void {
        this.bindings.delete(normalizeShortcut(shortcut));
    }

    /** Try to handle a keyboard event. Returns true if handled. */
    handle(e: KeyboardEvent): boolean {
        const shortcut = eventToShortcut(e);
        const commandId = this.bindings.get(shortcut);
        if (commandId) {
            const cmd = this.registry.get(commandId);
            if (cmd && (!cmd.enabled || cmd.enabled())) {
                e.preventDefault();
                cmd.execute();
                return true;
            }
        }

        // Also try without modifier keys for function keys
        if (e.key.startsWith('F') && /^F\d+$/.test(e.key)) {
            const fkey = e.key.toLowerCase();
            const fkeyShortcut = [
                ...(e.ctrlKey ? ['ctrl'] : []),
                ...(e.shiftKey ? ['shift'] : []),
                ...(e.altKey ? ['alt'] : []),
                fkey,
            ].join('+');
            const fCommandId = this.bindings.get(fkeyShortcut);
            if (fCommandId && fCommandId !== commandId) {
                const cmd = this.registry.get(fCommandId);
                if (cmd && (!cmd.enabled || cmd.enabled())) {
                    e.preventDefault();
                    cmd.execute();
                    return true;
                }
            }
        }

        return false;
    }

    /** Get the shortcut string for a command */
    getShortcut(commandId: string): string | undefined {
        for (const [shortcut, id] of this.bindings) {
            if (id === commandId) return shortcut;
        }
        return undefined;
    }

    /** Get all bindings */
    getAll(): KeyBinding[] {
        return Array.from(this.bindings.entries()).map(([shortcut, commandId]) => ({
            shortcut,
            commandId,
        }));
    }
}
