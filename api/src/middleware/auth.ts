import type { Request, RequestHandler } from 'express';
import { unauthorized } from '../lib/errors.js';
import { verifyAccessToken } from '../lib/tokens.js';

/** Requires a valid Bearer access token and sets req.userId. */
export const requireAuth: RequestHandler = async (req, _res, next) => {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) throw unauthorized('Missing bearer token');
  const { userId } = await verifyAccessToken(header.slice('Bearer '.length));
  req.userId = userId;
  next();
};

/** Returns the authenticated user id. Call only in handlers behind requireAuth. */
export function currentUserId(req: Request): string {
  if (!req.userId) throw unauthorized();
  return req.userId;
}
