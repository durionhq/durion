import { getArticleBySlug, getLatestArticles } from '@/lib/api'
import { notFound } from 'next/navigation'
import ArticleContent from '@/components/ArticleContent'
import ArticleSidebar from '@/components/ArticleSidebar'
import { Metadata } from 'next'
import { formatDate } from '@/lib/utils'

interface PageProps {
  params: {
    slug: string
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const article = await getArticleBySlug(params.slug)
  
  if (!article) {
    return {
      title: 'Article Not Found',
    }
  }

  return {
    title: `${article.headline} | Durion Newspaper`,
    description: article.dek || article.headline,
    openGraph: {
      title: article.headline,
      description: article.dek || article.headline,
      type: 'article',
      publishedTime: article.publishedDate,
      authors: [article.author.name],
      images: article.featuredImage ? [article.featuredImage.url] : [],
    },
  }
}

export default async function ArticlePage({ params }: PageProps) {
  const article = await getArticleBySlug(params.slug)

  if (!article) {
    notFound()
  }

  const relatedArticles = await getLatestArticles(4)

  return (
    <div className="container mx-auto px-4 py-8">
      <article className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="mb-8">
          <div className="mb-4">
            <a
              href={`/sections/${article.section.slug}`}
              className="text-primary-600 hover:text-primary-700 font-semibold uppercase text-sm tracking-wide"
            >
              {article.section.name}
            </a>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            {article.headline}
          </h1>
          
          {article.dek && (
            <p className="text-xl text-gray-600 mb-6 leading-relaxed">
              {article.dek}
            </p>
          )}

          <div className="flex items-center gap-4 text-sm text-gray-600 border-b pb-4">
            <div className="flex items-center gap-2">
              {article.author.photo && (
                <img
                  src={article.author.photo.url}
                  alt={article.author.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
              )}
              <div>
                <p className="font-semibold text-gray-900">{article.author.name}</p>
                <p className="text-xs">{formatDate(article.publishedDate)}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Featured Image */}
        {article.featuredImage && (
          <div className="mb-8">
            <img
              src={article.featuredImage.url}
              alt={article.featuredImage.alt || article.headline}
              className="w-full h-auto rounded-lg"
            />
            {article.featuredImage.alt && (
              <p className="text-sm text-gray-500 mt-2 italic">
                {article.featuredImage.alt}
              </p>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Article Content */}
          <div className="lg:col-span-2">
            <ArticleContent content={article.body} />
            
            {/* Tags */}
            {article.tags && article.tags.length > 0 && (
              <div className="mt-8 pt-8 border-t">
                <div className="flex flex-wrap gap-2">
                  {article.tags.map((tag) => (
                    <a
                      key={tag.id}
                      href={`/tags/${tag.slug}`}
                      className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full text-sm text-gray-700 transition-colors"
                    >
                      #{tag.name}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <ArticleSidebar article={article} relatedArticles={relatedArticles} />
          </div>
        </div>
      </article>
    </div>
  )
}

