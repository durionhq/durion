import React from 'react';
import { Container } from '@/components/Container';
import cmsApi from '@/lib/cmsApi';
import { format } from 'date-fns';
import type { Article } from '@/types/cms';
import type { Metadata } from 'next';
import Link from 'next/link';

interface ArticlePageProps {
  params: {
    slug: string;
  };
}

/**
 * Article page - Server Component with SSG
 * Large serif headline, dek, byline, single column reading layout
 */
export const revalidate = 3600; // Revalidate hourly

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  try {
    const article = await cmsApi.articles.getBySlug(params.slug);

    if (!article) {
      return {
        title: 'Article Not Found',
      };
    }

    return {
      title: article.headline,
      description: article.dek,
      openGraph: {
        title: article.headline,
        description: article.dek,
        type: 'article',
      },
    };
  } catch {
    return {
      title: 'Article Not Found',
    };
  }
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  let article: Article | null = null;
  let relatedArticles: Article[] = [];

  try {
    article = await cmsApi.articles.getBySlug(params.slug);

    if (article) {
      const sectionSlug = typeof article.section === 'string' ? article.section : article.section?.slug;
      if (sectionSlug) {
        const response = await cmsApi.articles.bySection(sectionSlug, 3);
        relatedArticles = response.docs.filter((a) => a.slug !== article!.slug).slice(0, 2);
      }
    }
  } catch (error) {
    console.error('Error fetching article:', error);
  }

  if (!article) {
    return (
      <main style={{ backgroundColor: '#ffffff' }}>
        <Container narrow>
          <div style={{ paddingTop: '4rem', paddingBottom: '4rem', textAlign: 'center' }}>
            <h1 className="text-3xl font-serif font-bold mb-4" style={{ color: '#181818' }}>
              Article Not Found
            </h1>
            <p style={{ color: '#666666' }}>The article you're looking for could not be found.</p>
            <Link href="/" className="mt-4 text-sm font-medium no-underline hover:opacity-70 transition-opacity" style={{ color: '#9e2a2b' }}>
              Return to homepage →
            </Link>
          </div>
        </Container>
      </main>
    );
  }

  const sectionName =
    typeof article.section === 'string' ? article.section : article.section?.slug || 'News';
  const sectionSlug =
    typeof article.section === 'string' ? article.section : article.section?.slug || '';

  const publishDate = article.publishedAt
    ? format(new Date(article.publishedAt), 'MMMM d, yyyy')
    : 'Published';

  const authorNames = Array.isArray(article.authors)
    ? article.authors
        .map((author) => {
          if (typeof author === 'string') return '';
          return author.name || '';
        })
        .filter(Boolean)
        .join(', ')
    : '';

  return (
    <main style={{ backgroundColor: '#ffffff' }}>
      {/* Article Header */}
      <article style={{ paddingTop: '3rem', paddingBottom: '3rem' }}>
        <Container narrow>
          {/* Section and Meta */}
          <div className="mb-4">
            <Link
              href={`/sections/${sectionSlug}`}
              className="text-sm font-medium no-underline hover:opacity-70 transition-opacity"
              style={{ color: '#9e2a2b' }}
            >
              {sectionName}
            </Link>
          </div>

          {/* Headline - Large serif */}
          <h1
            className="font-serif font-bold leading-tight mb-4"
            style={{
              fontSize: '3rem',
              color: '#181818',
              lineHeight: '1.2',
            }}
          >
            {article.headline}
          </h1>

          {/* Dek - Larger than body */}
          {article.dek && (
            <p
              className="text-xl leading-relaxed mb-6"
              style={{ color: '#666666' }}
            >
              {article.dek}
            </p>
          )}

          {/* Byline and publish info */}
          <div
            className="flex flex-col gap-1 text-sm"
            style={{ color: '#7a7a7a', borderTop: '1px solid #f0ede9', paddingTop: '1.5rem' }}
          >
            {authorNames && <div>By {authorNames}</div>}
            <div>{publishDate}</div>
          </div>
        </Container>
      </article>

      {/* Featured Image */}
      {article.featuredImage?.url && (
        <div
          style={{
            height: '500px',
            overflow: 'hidden',
            backgroundColor: '#f0ede9',
          }}
        >
          <img
            src={article.featuredImage.url}
            alt={article.featuredImage.alt || article.headline}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        </div>
      )}

      {/* Article Body */}
      <div style={{ paddingTop: '3rem', paddingBottom: '4rem' }}>
        <Container narrow>
          <div
            className="prose prose-lg"
            style={{
              fontSize: '1rem',
              lineHeight: '1.8',
              color: '#181818',
            }}
          >
            {article.body && typeof article.body === 'string' ? (
              <div
                dangerouslySetInnerHTML={{ __html: article.body }}
                style={{
                  lineHeight: '1.8',
                  color: '#181818',
                }}
              />
            ) : (
              <p>{JSON.stringify(article.body)}</p>
            )}
          </div>
        </Container>
      </div>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <div
          style={{
            paddingTop: '3rem',
            paddingBottom: '3rem',
            borderTop: '1px solid #f0ede9',
            backgroundColor: '#f9f9f7',
          }}
        >
          <Container narrow>
            <h2 className="text-2xl font-serif font-bold mb-6" style={{ color: '#181818' }}>
              More from {sectionName}
            </h2>

            <div className="space-y-6">
              {relatedArticles.map((relArticle) => {
                const relatedDate = relArticle.publishedAt
                  ? format(new Date(relArticle.publishedAt), 'MMMM d, yyyy')
                  : '';

                return (
                  <Link
                    key={relArticle.id}
                    href={`/articles/${relArticle.slug}`}
                    className="block no-underline hover:opacity-70 transition-opacity pb-6 border-b border-neutral-200 last:border-b-0"
                  >
                    <h3
                      className="text-lg font-serif font-bold mb-2"
                      style={{ color: '#181818' }}
                    >
                      {relArticle.headline}
                    </h3>
                    {relArticle.dek && (
                      <p className="text-sm leading-relaxed" style={{ color: '#666666' }}>
                        {relArticle.dek}
                      </p>
                    )}
                    <div className="text-xs mt-2" style={{ color: '#7a7a7a' }}>
                      {relatedDate}
                    </div>
                  </Link>
                );
              })}
            </div>
          </Container>
        </div>
      )}
    </main>
  );
}
