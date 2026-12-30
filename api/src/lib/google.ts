import { OAuth2Client } from 'google-auth-library';
import { config } from '../config.js';
import { unauthorized } from './errors.js';

const client = new OAuth2Client();

export interface GoogleProfile {
  sub: string;
  email: string;
  name: string | null;
  picture: string | null;
}

/**
 * Verifies a Google ID token: signature, expiry and that it was issued for one
 * of OUR client ids (the audience). Never trust a token without checking `aud`.
 */
export async function verifyGoogleIdToken(idToken: string): Promise<GoogleProfile> {
  try {
    const ticket = await client.verifyIdToken({
      idToken,
      audience: config.googleClientIds,
    });
    const payload = ticket.getPayload();
    if (!payload?.sub || !payload.email) {
      throw new Error('Token is missing sub or email');
    }
    if (payload.email_verified === false) {
      throw new Error('Google email is not verified');
    }
    return {
      sub: payload.sub,
      email: payload.email,
      name: payload.name ?? null,
      picture: payload.picture ?? null,
    };
  } catch (err) {
    if (!config.isProd) console.warn('Google token verification failed:', err);
    throw unauthorized('Invalid Google token');
  }
}
