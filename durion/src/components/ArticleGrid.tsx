import Link from 'next/link'
import Image from 'next/image'
import { Article } from '@/lib/api'
import { formatDate } from '@/lib/utils'

interface ArticleGridProps {
  articles: Article[]
}

export default function ArticleGrid({ articles }: ArticleGridProps) {
  if (articles.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No articles found.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {articles.map((article) => (
        <Link
          key={article.id}
          href={`/articles/${article.slug}`}
          className="group bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden"
        >
          {article.featuredImage && (
            <div className="relative h-48 w-full bg-gray-200">
              <Image
                src={article.featuredImage.url}
                alt={article.featuredImage.alt || article.headline}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                unoptimized
              />
            </div>
          )}
          
          <div className="p-6">
            <div className="mb-2">
              <span className="text-primary-600 text-sm font-semibold uppercase tracking-wide">
                {article.section.name}
              </span>
            </div>
            
            <h3 className="text-xl font-bold mb-2 group-hover:text-primary-600 transition-colors line-clamp-2">
              {article.headline}
            </h3>
            
            {article.dek && (
              <p className="text-gray-600 mb-3 line-clamp-2">
                {article.dek}
              </p>
            )}
            
            <div className="flex items-center gap-3 text-sm text-gray-500">
              <span>{article.author.name}</span>
              <span>•</span>
              <span>{formatDate(article.publishedDate)}</span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}

