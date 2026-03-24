import { Hono } from 'hono';
import { getDirectusClient } from '../services/directus';
import { readItems, readItem } from '@directus/sdk';

export const sites = new Hono();

// GET /sites — list published sites
sites.get('/', async (c) => {
  const client = getDirectusClient();
  const data = await client.request(
    readItems('sites', {
      filter: { status: { _eq: 'published' } },
      fields: ['id', 'name', 'slug', 'domain', 'meta_title', 'meta_description', 'status'],
    })
  );
  return c.json({ data });
});

// GET /sites/:slug — get site by slug
sites.get('/:slug', async (c) => {
  const slug = c.req.param('slug');
  const client = getDirectusClient();

  const items = await client.request(
    readItems('sites', {
      filter: { slug: { _eq: slug } },
      fields: ['*'],
      limit: 1,
    })
  );

  if (!items.length) {
    return c.json({ error: 'Site not found' }, 404);
  }

  return c.json({ data: items[0] });
});
