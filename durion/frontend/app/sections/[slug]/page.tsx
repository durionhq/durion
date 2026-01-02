import React, { useState } from 'react';
import { Container } from '@/components/Container';
import { ArticleCard } from '@/components/ArticleCard';
import cmsApi from '@/lib/cmsApi';
import type { Article } from '@/types/cms';
import type { Metadata } from 'next';

interface SectionPageProps {
  params: {
    slug: string;
  };
  searchParams: {
    page?: string;
  };
}

export const revalidate = 600; // Revalidate every 10 minutes

export async function generateMetadata({ params }: SectionPageProps): Promise<Metadata> {
  try {
    const section = await cmsApi.sections.getBySlug(params.slug);

    if (!section) {
      return { title: 'Section Not Found' };
    }

    return {
      title: `${section.title} | Durion`,
      description: section.description || `Read latest ${section.title} news from Durion`,
      openGraph: {
        title: section.title,
        description: section.description || `${section.title} news from Durion`,
        type: 'website',
      },
    };
  } catch (error) {
    return { title: 'Section Not Found' };
  }
}

async function getSectionArticles(slug: string, page: number = 1, limit: number = 12) {
  try {
    const response = await cmsApi.articles.bySection(slug, limit * 5);
    const articles = response.docs;
    const totalPages = Math.ceil(articles.length / limit);
    const startIdx = (page - 1) * limit;
    const endIdx = startIdx + limit;

    return {
      articles: articles.slice(startIdx, endIdx),
      totalPages,
      currentPage: page,
      totalArticles: articles.length,
    };
  } catch (error) {
    console.error(`Error fetching articles for section ${slug}:`, error);
    return {
      articles: [],
      totalPages: 0,
      currentPage: page,
      totalArticles: 0,
    };
  }
}

export default async function SectionPage({
  params,
  searchParams,
}: SectionPageProps) {
  const page = parseInt(searchParams.page || '1', 10);
  const section = await cmsApi.sections.getBySlug(params.slug);
  const { articles, totalPages, currentPage, totalArticles } = await getSectionArticles(
    params.slug,
    page
  );

  if (!section) {
    return (
      <Container className="py-12 text-center">
        <h1 className="text-4xl font-bold mb-4">Section Not Found</h1>
        <p className="text-neutral-600">
          The section you're looking for could not be found.
        </p>
      </Container>
    );
  }

  return (
    <div className="bg-white">
      {/* Section Header */}
      <div className="border-b border-neutral-200">
        <Container className="py-12">
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-base mb-2">
            {section.title}
          </h1>
          {section.description && (
            <p className="text-lg text-neutral-700">{section.description}</p>
          )}
        </Container>
      </div>

      {/* Articles List */}
      <Container className="py-12">
        {articles.length > 0 ? (
          <>
            <div className="space-y-8 mb-12">
              {articles.map((article) => (
                <ArticleCard key={article.id} article={article} variant="compact" />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <nav className="flex items-center justify-center space-x-4 border-t border-neutral-200 pt-8">
                {currentPage > 1 && (
                  <a
                    href={`/sections/${params.slug}?page=${currentPage - 1}`}
                    className="px-4 py-2 border border-neutral-300 rounded hover:bg-neutral-50 transition-colors"
                  >
                    Previous
                  </a>
                )}

                {Array.from({ length: totalPages }, (_, i) => {
                  const pageNum = i + 1;
                  const isCurrentPage = pageNum === currentPage;
                  return (
                    <a
                      key={pageNum}
                      href={`/sections/${params.slug}?page=${pageNum}`}
                      className={`px-3 py-2 rounded transition-colors ${
                        isCurrentPage
                          ? 'bg-primary text-white'
                          : 'border border-neutral-300 hover:bg-neutral-50'
                      }`}
                    >
                      {pageNum}
                    </a>
                  );
                }).slice(0, 5)}

                {currentPage < totalPages && (
                  <a
                    href={`/sections/${params.slug}?page=${currentPage + 1}`}
                    className="px-4 py-2 border border-neutral-300 rounded hover:bg-neutral-50 transition-colors"
                  >
                    Next
                  </a>
                )}
              </nav>
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-neutral-600">No articles found in this section yet.</p>
          </div>
        )}
      </Container>
    </div>
  );
}
