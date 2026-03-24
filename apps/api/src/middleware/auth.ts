import type { Context, Next } from 'hono';
import { getCookie } from 'hono/cookie';

const DIRECTUS_URL = process.env.DIRECTUS_URL || 'http://localhost:8156';

export async function authMiddleware(c: Context, next: Next) {
  const sessionToken = getCookie(c, 'directus_session_token');

  if (!sessionToken) {
    return c.json({ error: 'Unauthorized' }, 401);
  }

  try {
    const res = await fetch(`${DIRECTUS_URL}/users/me`, {
      headers: {
        Authorization: `Bearer ${sessionToken}`,
      },
    });

    if (!res.ok) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { data } = (await res.json()) as { data: { id: string; email: string } };
    c.set('userId', data.id);
    c.set('userEmail', data.email);
  } catch {
    return c.json({ error: 'Auth service unavailable' }, 503);
  }

  await next();
}
