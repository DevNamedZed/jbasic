// ShareManager — compress source into URL fragment for sharing.
// Uses pako (zlib) for compression and base64url encoding.

import pako from 'pako';

export default class ShareManager {
    /**
     * Encode source code into a URL-safe fragment string.
     */
    static encode(source: string): string {
        const bytes = new TextEncoder().encode(source);
        const compressed = pako.deflate(bytes);
        return this.base64urlEncode(compressed);
    }

    /**
     * Decode a URL fragment back to source code.
     */
    static decode(fragment: string): string {
        const compressed = this.base64urlDecode(fragment);
        const bytes = pako.inflate(compressed);
        return new TextDecoder().decode(bytes);
    }

    /**
     * Generate a shareable URL for the given source.
     */
    static createShareUrl(source: string): string {
        const encoded = this.encode(source);
        const url = new URL(window.location.href);
        url.hash = 'code=' + encoded;
        return url.toString();
    }

    /**
     * Check if the current URL contains a shared program.
     */
    static getSharedCode(): string | null {
        const hash = window.location.hash;
        if (!hash.startsWith('#code=')) return null;
        try {
            return this.decode(hash.slice(6));
        } catch {
            return null;
        }
    }

    /**
     * Copy text to clipboard with fallback.
     */
    static async copyToClipboard(text: string): Promise<boolean> {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch {
            // Fallback for older browsers
            const textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.select();
            const ok = document.execCommand('copy');
            document.body.removeChild(textarea);
            return ok;
        }
    }

    private static base64urlEncode(data: Uint8Array): string {
        let binary = '';
        for (let i = 0; i < data.length; i++) {
            binary += String.fromCharCode(data[i]);
        }
        return btoa(binary)
            .replace(/\+/g, '-')
            .replace(/\//g, '_')
            .replace(/=+$/, '');
    }

    private static base64urlDecode(str: string): Uint8Array {
        // Restore base64 padding
        let b64 = str.replace(/-/g, '+').replace(/_/g, '/');
        while (b64.length % 4 !== 0) b64 += '=';
        const binary = atob(b64);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) {
            bytes[i] = binary.charCodeAt(i);
        }
        return bytes;
    }
}
