import React from 'react';
import clsx from 'clsx';
import { format } from 'date-fns';
import Link from 'next/link';
import type { Article } from '@/types/cms';

interface ArticleCardProps {
  article: Article;
  variant?: 'default' | 'featured' | 'compact';
}

/**
 * Reusable article card component
 * Displays article summary with image, headline, dek, metadata
 */
export function ArticleCard({ article, variant = 'default' }: ArticleCardProps) {
  const imageUrl = article.featuredImage?.url || '';
  const sectionSlug = typeof article.section === 'string' ? article.section : article.section?.slug;

  const containerClasses = clsx(
    'group',
    variant === 'featured' && 'rounded-lg overflow-hidden',
    variant === 'compact' && 'border-b border-neutral-200 pb-4 last:border-b-0'
  );

  const imageClasses = clsx(
    'w-full bg-neutral-200 overflow-hidden',
    variant === 'featured' && 'h-64 sm:h-80',
    variant === 'default' && 'h-48 sm:h-64',
    variant === 'compact' && 'hidden'
  );

  return (
    <article className={containerClasses}>
      <Link href={`/articles/${article.slug}`} className="block hover:no-underline">
        {/* Image */}
        {(variant === 'featured' || variant === 'default') && (
          <div className={imageClasses}>
            {imageUrl && (
              <img
                src={imageUrl}
                alt={article.featuredImage?.alt || article.headline}
                className="w-full h-full object-cover group-hover:opacity-95 transition-opacity"
              />
            )}
          </div>
        )}

        {/* Content */}
        <div
          className={clsx(
            variant === 'featured' && 'p-4 sm:p-6',
            variant === 'default' && 'p-4 sm:p-6',
            variant === 'compact' && 'py-4'
          )}
        >
          {/* Section */}
          {sectionSlug && (
            <p className="text-xs font-sans font-semibold text-primary uppercase mb-2">
              {typeof article.section === 'string' ? sectionSlug : article.section?.title}
            </p>
          )}

          {/* Breaking badge */}
          {article.breaking && (
            <span className="inline-block bg-primary text-white text-xs font-bold px-2 py-1 rounded mb-2">
              BREAKING
            </span>
          )}

          {/* Headline */}
          <h2
            className={clsx(
              'font-serif text-base group-hover:text-primary transition-colors',
              variant === 'featured' && 'text-3xl sm:text-4xl font-bold mb-3',
              variant === 'default' && 'text-xl sm:text-2xl font-bold mb-2',
              variant === 'compact' && 'text-lg font-bold mb-1'
            )}
          >
            {article.headline}
          </h2>

          {/* Dek */}
          {(variant === 'featured' || variant === 'default') && (
            <p className="text-neutral-700 text-sm sm:text-base mb-4">
              {article.dek}
            </p>
          )}

          {/* Metadata */}
          <div className="flex items-center space-x-4 text-xs text-neutral-600">
            {article.authors?.length > 0 && (
              <span>
                {article.authors.map((a) => a.name).join(', ')}
              </span>
            )}
            <span>{format(new Date(article.publishedAt), 'MMM d, yyyy')}</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
