import { sql } from '../db.js';
import { config } from '../config.js';
import { unauthorized } from '../lib/errors.js';
import { hashToken, newRefreshToken, signAccessToken } from '../lib/tokens.js';

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
  /** Seconds until the access token expires. */
  expiresIn: number;
}

const ACCESS_TTL_SECONDS = 15 * 60;

const refreshExpiry = () =>
  new Date(Date.now() + config.refreshTokenTtlDays * 24 * 60 * 60 * 1000).toISOString();

/** Creates a new session (one per device sign-in) and returns fresh tokens. */
export async function createSession(userId: string, userAgent: string | undefined): Promise<TokenPair> {
  const refreshToken = newRefreshToken();
  await sql`
    INSERT INTO sessions (user_id, refresh_hash, user_agent, expires_at)
    VALUES (${userId}, ${hashToken(refreshToken)}, ${userAgent ?? null}, ${refreshExpiry()})
  `;
  return {
    accessToken: await signAccessToken(userId),
    refreshToken,
    expiresIn: ACCESS_TTL_SECONDS,
  };
}

/**
 * Exchanges a refresh token for a new pair and revokes the old one (rotation).
 * If a token that was already revoked is presented, someone may have copied it,
 * so every session for that user is revoked.
 */
export async function rotateSession(refreshToken: string, userAgent: string | undefined): Promise<TokenPair> {
  const hash = hashToken(refreshToken);
  const [session] = await sql`
    SELECT id, user_id, expires_at, revoked_at FROM sessions WHERE refresh_hash = ${hash}
  `;
  if (!session) throw unauthorized('Invalid refresh token');

  if (session.revoked_at) {
    await sql`UPDATE sessions SET revoked_at = now() WHERE user_id = ${session.user_id} AND revoked_at IS NULL`;
    throw unauthorized('Refresh token reuse detected');
  }
  if (new Date(session.expires_at as string) < new Date()) {
    throw unauthorized('Refresh token expired');
  }

  const nextToken = newRefreshToken();
  await sql.transaction([
    sql`UPDATE sessions SET revoked_at = now() WHERE id = ${session.id}`,
    sql`
      INSERT INTO sessions (user_id, refresh_hash, user_agent, expires_at)
      VALUES (${session.user_id}, ${hashToken(nextToken)}, ${userAgent ?? null}, ${refreshExpiry()})
    `,
  ]);

  return {
    accessToken: await signAccessToken(session.user_id as string),
    refreshToken: nextToken,
    expiresIn: ACCESS_TTL_SECONDS,
  };
}

export async function revokeSession(refreshToken: string): Promise<void> {
  await sql`UPDATE sessions SET revoked_at = now() WHERE refresh_hash = ${hashToken(refreshToken)} AND revoked_at IS NULL`;
}
