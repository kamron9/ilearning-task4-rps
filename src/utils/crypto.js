const encoder = new TextEncoder();

function toHex(bytes) {
    return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
}

function fromHex(hex) {
    const pairs = hex.match(/[0-9a-f]{2}/gi) ?? [];
    return new Uint8Array(pairs.map((pair) => parseInt(pair, 16)));
}

export function generateKey() {
    return toHex(crypto.getRandomValues(new Uint8Array(32)));
}

export function getRandomIndex(length) {
    return crypto.getRandomValues(new Uint32Array(1))[0] % length;
}

export async function calculateHmac(keyHex, message) {
    const key = await crypto.subtle.importKey(
        'raw',
        fromHex(keyHex),
        { name: 'HMAC', hash: 'SHA-256' },
        false,
        ['sign'],
    );
    const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(message));
    return toHex(new Uint8Array(signature));
}
