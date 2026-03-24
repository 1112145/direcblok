import { createDirectus, rest, staticToken } from '@directus/sdk';

const DIRECTUS_URL = process.env.DIRECTUS_URL || 'http://localhost:8156';
const DIRECTUS_TOKEN = process.env.DIRECTUS_TOKEN || '';

export function getDirectusClient() {
  return createDirectus(DIRECTUS_URL).with(staticToken(DIRECTUS_TOKEN)).with(rest());
}
