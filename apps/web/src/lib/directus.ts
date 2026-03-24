import { createDirectus, authentication, rest } from '@directus/sdk';
import { config } from '@/config';

export const directus = createDirectus(config.directusUrl)
  .with(authentication('session', { credentials: 'include' }))
  .with(rest({ credentials: 'include' }));
