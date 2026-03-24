// ── Directus System ──────────────────────────────────────────────

export interface DirectusUser {
  id: string;
  email: string;
  first_name: string | null;
  last_name: string | null;
  avatar: string | null;
}

// ── Site ─────────────────────────────────────────────────────────

export interface Site {
  id: string;
  name: string;
  slug: string;
  domain: string | null;
  owner: string; // directus_users FK
  theme: string | null; // themes FK
  favicon: string | null;
  meta_title: string | null;
  meta_description: string | null;
  status: 'draft' | 'published' | 'archived';
  date_created: string;
  date_updated: string | null;
}

// ── Page ─────────────────────────────────────────────────────────

export interface Page {
  id: string;
  site: string; // sites FK
  title: string;
  slug: string;
  path: string;
  sort: number;
  parent_page: string | null; // self FK
  meta_title: string | null;
  meta_description: string | null;
  og_image: string | null;
  status: 'draft' | 'published';
  date_created: string;
  date_updated: string | null;
}

// ── Block ────────────────────────────────────────────────────────

export type BlockType =
  | 'hero'
  | 'text'
  | 'image'
  | 'gallery'
  | 'cta'
  | 'features'
  | 'testimonials'
  | 'pricing'
  | 'faq'
  | 'form'
  | 'html'
  | 'columns';

export interface Block {
  id: string;
  page: string; // pages FK
  type: BlockType;
  sort: number;
  data: Record<string, unknown>;
  settings: BlockSettings;
  status: 'visible' | 'hidden';
  date_created: string;
  date_updated: string | null;
}

export interface BlockSettings {
  padding?: string;
  margin?: string;
  background?: string;
  max_width?: string;
  custom_class?: string;
}

// ── Template ─────────────────────────────────────────────────────

export interface Template {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  thumbnail: string | null;
  category: string | null;
  blocks: Block[];
  status: 'active' | 'inactive';
  date_created: string;
}

// ── Theme ────────────────────────────────────────────────────────

export interface Theme {
  id: string;
  name: string;
  slug: string;
  colors: ThemeColors;
  fonts: ThemeFonts;
  status: 'active' | 'inactive';
  date_created: string;
}

export interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  text: string;
  text_muted: string;
}

export interface ThemeFonts {
  heading: string;
  body: string;
}

// ── Media ────────────────────────────────────────────────────────

export interface Media {
  id: string;
  site: string; // sites FK
  file: string; // directus_files FK
  alt: string | null;
  caption: string | null;
  date_created: string;
}

// ── Utility Types ────────────────────────────────────────────────

export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

export type WithoutTimestamps<T> = Omit<T, 'date_created' | 'date_updated'>;

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    total_count: number;
    filter_count: number;
  };
}
