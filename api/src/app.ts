import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import { config } from './config.js';
import { errorHandler, notFoundHandler } from './middleware/error.js';
import { requireAuth } from './middleware/auth.js';
import { healthRouter } from './routes/health.js';
import { authRouter } from './routes/auth.js';
import { meRouter } from './routes/me.js';
import { settingsRouter } from './routes/settings.js';
import { deedsRouter } from './routes/deeds.js';
import { fastsRouter } from './routes/fasts.js';
import { khatmRouter } from './routes/khatm.js';
import { donationsRouter } from './routes/donations.js';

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

  app.use('/health', healthRouter);

  const v1 = express.Router();
  v1.use('/auth', authRouter);
  // Everything below this line needs a valid access token.
  v1.use('/me', requireAuth, meRouter);
  v1.use('/settings', requireAuth, settingsRouter);
  v1.use('/deeds', requireAuth, deedsRouter);
  v1.use('/fasts', requireAuth, fastsRouter);
  v1.use('/khatm', requireAuth, khatmRouter);
  v1.use('/donations', requireAuth, donationsRouter);
  app.use('/v1', v1);

  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}
