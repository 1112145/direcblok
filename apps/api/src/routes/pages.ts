import { Hono } from 'hono';
import { getDirectusClient } from '../services/directus';
import { readItems } from '@directus/sdk';

export const pages = new Hono();

// GET /pages?site=:siteId — list pages for a site
pages.get('/', async (c) => {
  const siteId = c.req.query('site');
  if (!siteId) {
    return c.json({ error: 'site query param required' }, 400);
  }

  const client = getDirectusClient();
  const data = await client.request(
    readItems('pages', {
      filter: { site: { _eq: siteId }, status: { _eq: 'published' } },
      fields: ['id', 'title', 'slug', 'path', 'sort', 'parent_page', 'status'],
      sort: ['sort'],
    })
  );

  return c.json({ data });
});

// GET /pages/:id — get page with blocks
pages.get('/:id', async (c) => {
  const id = c.req.param('id');
  const client = getDirectusClient();

  const items = await client.request(
    readItems('pages', {
      filter: { id: { _eq: id } },
      fields: ['*'],
      limit: 1,
    })
  );

  if (!items.length) {
    return c.json({ error: 'Page not found' }, 404);
  }

  const blocks = await client.request(
    readItems('blocks', {
      filter: { page: { _eq: id }, status: { _eq: 'visible' } },
      fields: ['*'],
      sort: ['sort'],
    })
  );

  return c.json({ data: { ...items[0], blocks } });
});
