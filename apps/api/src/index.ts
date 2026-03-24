import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';
import { sites } from './routes/sites';
import { pages } from './routes/pages';
import { blocks } from './routes/blocks';
import { my } from './routes/my';

const app = new Hono();

// Middleware
app.use('*', logger());
app.use(
  '*',
  cors({
    origin: [process.env.APP_URL || 'http://localhost:3004'],
    credentials: true,
  })
);

// Routes
app.route('/sites', sites);
app.route('/pages', pages);
app.route('/blocks', blocks);
app.route('/my', my);

// Health check
app.get('/health', (c) => c.json({ status: 'ok' }));

const port = Number(process.env.API_PORT) || 3005;

console.log(`DirecBlok API running on port ${port}`);

export default {
  port,
  fetch: app.fetch,
};
