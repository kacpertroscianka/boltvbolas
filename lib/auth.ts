import { createHmac, timingSafeEqual, scrypt as nodeScrypt } from 'crypto';
import { promisify } from 'util';

const scryptVerify = promisify(nodeScrypt) as (
  password: string,
  salt: Buffer,
  keylen: number
) => Promise<Buffer>;

export const SESSION_COOKIE = 'candy_session';
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

export function signSession(payload: string, secret: string): string {
  const sig = createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function verifySession(token: string | undefined, secret: string): boolean {
  if (!token || !secret) return false;
  const idx = token.lastIndexOf('.');
  if (idx <= 0) return false;
  const payload = token.slice(0, idx);
  const sig = token.slice(idx + 1);
  const expected = createHmac('sha256', secret).update(payload).digest('base64url');
  if (sig.length !== expected.length) return false;
  if (!timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return false;
  const [expiresAt] = payload.split('|');
  if (!expiresAt || Number.isNaN(Number(expiresAt))) return false;
  return Number(expiresAt) > Date.now();
}

export async function verifyPasswordHash(password: string, stored: string): Promise<boolean> {
  // Format: scrypt:<saltHex>:<hashHex>
  const parts = stored.split(':');
  if (parts.length !== 3 || parts[0] !== 'scrypt') return false;
  const [, saltHex, hashHex] = parts;
  const salt = Buffer.from(saltHex, 'hex');
  const expected = Buffer.from(hashHex, 'hex');
  return new Promise((resolve) => {
    scryptVerify(password, salt, 64)
      .then((actual) => {
        resolve(actual.length === expected.length && timingSafeEqual(actual, expected));
      })
      .catch(() => resolve(false));
  });
}
