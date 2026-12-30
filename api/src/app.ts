import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import { config } from './config.js';
import { errorHandler, notFoundHandler } from './middleware/error.js';

export function createApp() {
  const app = express();

  // Required when running behind a load balancer so rate limiting sees the real client IP.
  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  app.use(helmet());
  app.use(
    cors({
      // Native apps do not send an Origin header, so CORS only matters for web clients.
      origin: config.corsOrigins.length ? config.corsOrigins : false,
    }),
  );
  app.use(express.json({ limit: '100kb' }));

  app.use(
    rateLimit({
      windowMs: 60_000,
      limit: 120,
      standardHeaders: 'draft-7',
      legacyHeaders: false,
    }),
  );

  app.get('/health', (_req, res) => {
    res.json({ ok: true });
  });

  // Routes are mounted under /v1 in later commits.

  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}
