/**
 * Utility function to handle Slate rich text from Payload CMS
 */

import type { Article } from '@/types/cms';

export function extractPlainText(body: any): string {
  if (!body) return '';

  if (Array.isArray(body)) {
    return body
      .map((block: any) => {
        if (block.children && Array.isArray(block.children)) {
          return block.children.map((child: any) => child.text || '').join('');
        }
        return '';
      })
      .join(' ')
      .substring(0, 160);
  }

  return '';
}

/**
 * Generate reading time estimate
 */
export function estimateReadTime(body: any): number {
  const plainText = extractPlainText(body);
  const wordCount = plainText.split(/\s+/).length;
  const readTimeMinutes = Math.ceil(wordCount / 200); // 200 words per minute

  return Math.max(readTimeMinutes, 1);
}

/**
 * Format article URL
 */
export function getArticleUrl(article: Article): string {
  return `/articles/${article.slug}`;
}

/**
 * Format section URL
 */
export function getSectionUrl(slug: string): string {
  return `/sections/${slug}`;
}

/**
 * Build SEO title
 */
export function buildSeoTitle(headline: string, section?: string): string {
  if (section) {
    return `${headline} | ${section} | Durion`;
  }
  return `${headline} | Durion`;
}
