/**
 * Type definitions for Durion CMS content
 */

export interface Author {
  id: string;
  name: string;
  slug: string;
  email: string;
  bio?: string;
  avatar?: Media;
  role: 'editor' | 'reporter' | 'correspondent' | 'columnist';
  active: boolean;
}

export interface Section {
  id: string;
  title: string;
  slug: string;
  description?: string;
  order: number;
}

export interface Media {
  id: string;
  filename: string;
  url: string;
  alt: string;
  caption?: string;
  credit?: string;
  mimeType: string;
  sizes?: {
    thumbnail?: { url: string };
    mobile?: { url: string };
    tablet?: { url: string };
    desktop?: { url: string };
  };
}

export interface Article {
  id: string;
  headline: string;
  slug: string;
  dek: string;
  body: any; // Rich text from Slate
  section: Section | string;
  authors: Author[];
  tags: Array<{ tag: string }>;
  featuredImage: Media;
  metaDescription?: string;
  metaImage?: Media;
  status: 'draft' | 'published' | 'scheduled' | 'archived';
  publishedAt: string;
  scheduledFor?: string;
  breaking: boolean;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface HomepageConfig {
  id: string;
  heroSlug: Article | string;
  heroPosition: 'full' | 'left';
  secondaryStories: Array<{ article: Article | string }>;
  economyHighlight?: Article | string;
  marketsHighlight?: Article | string;
  businessHighlight?: Article | string;
  kosovoHighlight?: Article | string;
}

export interface APIResponse<T> {
  docs: T[];
  totalDocs: number;
  limit: number;
  totalPages: number;
  page: number;
  pagingCounter: number;
  hasPrevPage: boolean;
  hasNextPage: boolean;
  prevPage: number | null;
  nextPage: number | null;
}

export interface APIDocument<T> {
  data: T;
}
