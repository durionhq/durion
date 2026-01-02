import { Container } from '@/components/Container';
import Link from 'next/link';
import cmsApi from '@/lib/cmsApi';
import { format } from 'date-fns';
import type { Article } from '@/types/cms';

/**
 * Homepage - Server Component
 * Fetches featured content from CMS and renders homepage with ISR
 */
export const revalidate = 300; // Revalidate every 5 minutes

async function getHomePageData() {
  try {
    // Fetch featured articles
    const response = await cmsApi.articles.featured(12);
    const articles = response.docs;

    // Fetch section articles
    const [economyRes, marketsRes, businessRes, kosovoRes] = await Promise.all([
      cmsApi.articles.bySection('economy', 3),
      cmsApi.articles.bySection('markets', 3),
      cmsApi.articles.bySection('business', 3),
      cmsApi.articles.bySection('kosovo', 3),
    ]);

    return {
      leadArticle: articles[0] || null,
      secondaryArticles: articles.slice(1, 7) || [],
      sections: {
        economy: economyRes.docs || [],
        markets: marketsRes.docs || [],
        business: businessRes.docs || [],
        kosovo: kosovoRes.docs || [],
      },
    };
  } catch (error) {
    console.error('Error fetching homepage data:', error);
    return {
      leadArticle: null,
      secondaryArticles: [],
      sections: {
        economy: [],
        markets: [],
        business: [],
        kosovo: [],
      },
    };
  }
}

function ArticleHeadline({
  article,
  size = 'md',
}: {
  article: Article;
  size?: 'lg' | 'md' | 'sm';
}) {
  const sizeClasses = {
    lg: 'text-4xl md:text-5xl leading-tight',
    md: 'text-2xl md:text-3xl leading-snug',
    sm: 'text-lg md:text-xl leading-snug',
  };

  return (
    <h2 className={`font-serif font-bold ${sizeClasses[size]}`} style={{ color: '#181818' }}>
      {article.headline}
    </h2>
  );
}

function ArticleMeta({ article }: { article: Article }) {
  const publishDate = article.publishedAt
    ? format(new Date(article.publishedAt), 'MMMM d, yyyy')
    : 'Published';

  const sectionName =
    typeof article.section === 'string' ? article.section : article.section?.slug || 'News';

  return (
    <div className="flex items-center gap-4 text-sm" style={{ color: '#7a7a7a' }}>
      <span>{sectionName}</span>
      <span>•</span>
      <span>{publishDate}</span>
    </div>
  );
}

function ArticleLink({ article }: { article: Article }) {
  return (
    <Link
      href={`/articles/${article.slug}`}
      className="no-underline hover:opacity-70 transition-opacity block"
    >
      <ArticleHeadline article={article} size="md" />
      {article.dek && <p className="mt-2 text-base leading-relaxed" style={{ color: '#666666' }}>{article.dek}</p>}
      <div className="mt-3">
        <ArticleMeta article={article} />
      </div>
    </Link>
  );
}

export default async function Home() {
  const { leadArticle, secondaryArticles, sections } = await getHomePageData();

  return (
    <main style={{ backgroundColor: '#ffffff' }}>
      {/* Lead Story - Below curved header */}
      {leadArticle && (
        <div style={{ paddingTop: '3rem', paddingBottom: '4rem' }}>
          <Container>
            <article>
              <Link
                href={`/articles/${leadArticle.slug}`}
                className="no-underline hover:opacity-70 transition-opacity block"
              >
                {leadArticle.featuredImage?.url && (
                  <div
                    className="mb-6 rounded overflow-hidden"
                    style={{ height: '400px', backgroundColor: '#f0ede9' }}
                  >
                    <img
                      src={leadArticle.featuredImage.url}
                      alt={leadArticle.featuredImage.alt || leadArticle.headline}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                )}

                <div style={{ maxWidth: '800px' }}>
                  <ArticleHeadline article={leadArticle} size="lg" />
                  {leadArticle.dek && (
                    <p className="mt-3 text-xl leading-relaxed" style={{ color: '#666666' }}>
                      {leadArticle.dek}
                    </p>
                  )}
                  <div className="mt-4">
                    <ArticleMeta article={leadArticle} />
                  </div>
                </div>
              </Link>
            </article>
          </Container>
        </div>
      )}

      {/* Secondary Stories Grid */}
      {secondaryArticles.length > 0 && (
        <div style={{ paddingBottom: '4rem', borderBottom: '1px solid #f0ede9' }}>
          <Container>
            <h3 className="text-lg font-serif font-bold mb-8" style={{ color: '#181818' }}>
              Latest Stories
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {secondaryArticles.map((article) => (
                <article key={article.id}>
                  <ArticleLink article={article} />
                </article>
              ))}
            </div>
          </Container>
        </div>
      )}

      {/* Section Blocks */}
      <div style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
        <Container>
          <div className="space-y-12">
            {[
              { key: 'economy' as const, label: 'Economy' },
              { key: 'markets' as const, label: 'Markets' },
              { key: 'business' as const, label: 'Business' },
              { key: 'kosovo' as const, label: 'Kosovo' },
            ].map(({ key, label }) => {
              const sectionArticles = sections[key];
              if (!sectionArticles || sectionArticles.length === 0) return null;

              return (
                <section key={key}>
                  <Link
                    href={`/sections/${key}`}
                    className="no-underline hover:opacity-70 transition-opacity"
                  >
                    <h2
                      className="text-2xl font-serif font-bold mb-6"
                      style={{ color: '#181818' }}
                    >
                      {label}
                    </h2>
                  </Link>

                  <div className="space-y-6">
                    {sectionArticles.map((article) => (
                      <article
                        key={article.id}
                        style={{
                          paddingBottom: '1.5rem',
                          borderBottom: '1px solid #f0ede9',
                        }}
                        className="last:border-b-0"
                      >
                        <ArticleLink article={article} />
                      </article>
                    ))}
                  </div>

                  <Link
                    href={`/sections/${key}`}
                    className="mt-6 text-sm font-medium no-underline hover:opacity-70 transition-opacity"
                    style={{ color: '#9e2a2b' }}
                  >
                    View all {label} →
                  </Link>
                </section>
              );
            })}
          </div>
        </Container>
      </div>
    </main>
  );
}
