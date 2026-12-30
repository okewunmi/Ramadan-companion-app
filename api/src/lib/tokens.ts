import { createHash, randomBytes } from 'node:crypto';
import { SignJWT, jwtVerify } from 'jose';
import { config } from '../config.js';
import { unauthorized } from './errors.js';

const secret = new TextEncoder().encode(config.jwtSecret);
const ISSUER = 'ramadan-companion';

/** Short-lived access token. The subject is the user id. */
export function signAccessToken(userId: string): Promise<string> {
  return new SignJWT({})
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(userId)
    .setIssuer(ISSUER)
    .setIssuedAt()
    .setExpirationTime(config.accessTokenTtl)
    .sign(secret);
}

export async function verifyAccessToken(token: string): Promise<{ userId: string }> {
  try {
    const { payload } = await jwtVerify(token, secret, { issuer: ISSUER, algorithms: ['HS256'] });
    if (!payload.sub) throw new Error('missing sub');
    return { userId: payload.sub };
  } catch {
    throw unauthorized('Invalid or expired token');
  }
}

/** Opaque random refresh token. Only its hash is stored in the database. */
export function newRefreshToken(): string {
  return randomBytes(48).toString('base64url');
}

export function hashToken(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}
