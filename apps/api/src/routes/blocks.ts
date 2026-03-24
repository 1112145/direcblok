import { Hono } from 'hono';
import { getDirectusClient } from '../services/directus';
import { readItems } from '@directus/sdk';

export const blocks = new Hono();

// GET /blocks?page=:pageId — list blocks for a page
blocks.get('/', async (c) => {
  const pageId = c.req.query('page');
  if (!pageId) {
    return c.json({ error: 'page query param required' }, 400);
  }

  const client = getDirectusClient();
  const data = await client.request(
    readItems('blocks', {
      filter: { page: { _eq: pageId }, status: { _eq: 'visible' } },
      fields: ['*'],
      sort: ['sort'],
    })
  );

  return c.json({ data });
});
