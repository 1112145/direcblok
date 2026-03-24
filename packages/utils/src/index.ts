export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-');
}

export function generatePagePath(siteSlug: string, pageSlug: string, parentPath?: string): string {
  if (parentPath) {
    return `/${siteSlug}${parentPath}/${pageSlug}`;
  }
  return `/${siteSlug}/${pageSlug}`;
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + '...';
}
