'use client';

import React from 'react';
import { Container } from '@/components/Container';
import { ArticleCard } from '@/components/ArticleCard';
import type { Article } from '@/types/cms';

interface HomePageClientProps {
  heroArticle: Article | null;
  secondaryArticles: Article[];
  sectionHighlights: {
    economy: Article | null;
    markets: Article | null;
    business: Article | null;
    kosovo: Article | null;
  };
}

/**
 * Homepage client component
 * Displays featured stories and section highlights with proper editorial hierarchy
 */
export function HomePageClient({
  heroArticle,
  secondaryArticles,
  sectionHighlights,
}: HomePageClientProps) {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      {heroArticle && (
        <section className="border-b border-neutral-200">
          <Container className="py-8 sm:py-12">
            <ArticleCard article={heroArticle} variant="featured" />
          </Container>
        </section>
      )}

      {/* Secondary Stories Grid */}
      {secondaryArticles.length > 0 && (
        <section className="border-b border-neutral-200">
          <Container className="py-8 sm:py-12">
            <h2 className="font-serif text-2xl font-bold text-base mb-8">Latest News</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {secondaryArticles.map((article) => (
                <ArticleCard key={article.id} article={article} variant="default" />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Section Highlights */}
      <section className="bg-neutral-50">
        <Container className="py-8 sm:py-12">
          <h2 className="font-serif text-2xl font-bold text-base mb-8">Section Highlights</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Economy */}
            {sectionHighlights.economy && (
              <div className="border border-neutral-200 rounded-lg overflow-hidden bg-white">
                <ArticleCard article={sectionHighlights.economy} variant="default" />
              </div>
            )}

            {/* Markets */}
            {sectionHighlights.markets && (
              <div className="border border-neutral-200 rounded-lg overflow-hidden bg-white">
                <ArticleCard article={sectionHighlights.markets} variant="default" />
              </div>
            )}

            {/* Business */}
            {sectionHighlights.business && (
              <div className="border border-neutral-200 rounded-lg overflow-hidden bg-white">
                <ArticleCard article={sectionHighlights.business} variant="default" />
              </div>
            )}

            {/* Kosovo */}
            {sectionHighlights.kosovo && (
              <div className="border border-neutral-200 rounded-lg overflow-hidden bg-white">
                <ArticleCard article={sectionHighlights.kosovo} variant="default" />
              </div>
            )}
          </div>
        </Container>
      </section>
    </div>
  );
}
