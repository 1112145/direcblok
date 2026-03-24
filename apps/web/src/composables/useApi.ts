import { config } from '@/config';
import type { Site, Page, Block, PaginatedResponse } from '@direcblok/types';

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${config.apiUrl}${path}`, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(error.error || `HTTP ${res.status}`);
  }

  return res.json();
}

export function useApi() {
  // Sites
  async function getSites() {
    return apiFetch<{ data: Site[] }>('/sites');
  }

  async function getSite(slug: string) {
    return apiFetch<{ data: Site }>(`/sites/${slug}`);
  }

  // My sites (authenticated)
  async function getMySites() {
    return apiFetch<{ data: Site[] }>('/my/sites');
  }

  async function createSite(body: Partial<Site>) {
    return apiFetch<{ data: Site }>('/my/sites', {
      method: 'POST',
      body: JSON.stringify(body),
    });
  }

  async function updateSite(id: string, body: Partial<Site>) {
    return apiFetch<{ data: Site }>(`/my/sites/${id}`, {
      method: 'PUT',
      body: JSON.stringify(body),
    });
  }

  // Pages
  async function getPages(siteId: string) {
    return apiFetch<{ data: Page[] }>(`/pages?site=${siteId}`);
  }

  async function getPage(id: string) {
    return apiFetch<{ data: Page & { blocks: Block[] } }>(`/pages/${id}`);
  }

  // Blocks
  async function getBlocks(pageId: string) {
    return apiFetch<{ data: Block[] }>(`/blocks?page=${pageId}`);
  }

  return {
    getSites,
    getSite,
    getMySites,
    createSite,
    updateSite,
    getPages,
    getPage,
    getBlocks,
  };
}
