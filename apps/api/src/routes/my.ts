import { Hono } from 'hono';
import { authMiddleware } from '../middleware/auth';
import { getDirectusClient } from '../services/directus';
import { readItems, createItem, updateItem } from '@directus/sdk';

export const my = new Hono();

my.use('*', authMiddleware);

// GET /my/sites — list current user's sites
my.get('/sites', async (c) => {
  const userId = c.get('userId');
  const client = getDirectusClient();

  const data = await client.request(
    readItems('sites', {
      filter: { owner: { _eq: userId } },
      fields: ['*'],
      sort: ['-date_updated'],
    })
  );

  return c.json({ data });
});

// POST /my/sites — create a new site
my.post('/sites', async (c) => {
  const userId = c.get('userId');
  const body = await c.req.json();
  const client = getDirectusClient();

  const data = await client.request(
    createItem('sites', {
      ...body,
      owner: userId,
      status: 'draft',
    })
  );

  return c.json({ data }, 201);
});

// PUT /my/sites/:id — update a site
my.put('/sites/:id', async (c) => {
  const userId = c.get('userId');
  const id = c.req.param('id');
  const body = await c.req.json();
  const client = getDirectusClient();

  // Verify ownership
  const existing = await client.request(
    readItems('sites', {
      filter: { id: { _eq: id }, owner: { _eq: userId } },
      limit: 1,
    })
  );

  if (!existing.length) {
    return c.json({ error: 'Site not found' }, 404);
  }

  const data = await client.request(updateItem('sites', id, body));
  return c.json({ data });
});
