import Link from 'next/link'
import Image from 'next/image'
import { Article } from '@/lib/api'
import { formatDate } from '@/lib/utils'

interface ArticleSidebarProps {
  article: Article
  relatedArticles: Article[]
}

export default function ArticleSidebar({ article, relatedArticles }: ArticleSidebarProps) {
  return (
    <aside className="space-y-8">
      {/* Author Info */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-bold mb-4">About the Author</h3>
        <div className="flex items-start gap-4">
          {article.author.photo && (
            <Image
              src={article.author.photo.url}
              alt={article.author.name}
              width={64}
              height={64}
              className="rounded-full object-cover"
            />
          )}
          <div>
            <p className="font-semibold text-gray-900">{article.author.name}</p>
            {article.author.bio && (
              <p className="text-sm text-gray-600 mt-1">{article.author.bio}</p>
            )}
          </div>
        </div>
      </div>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <div>
          <h3 className="text-lg font-bold mb-4">Related Articles</h3>
          <div className="space-y-4">
            {relatedArticles
              .filter((a) => a.id !== article.id)
              .slice(0, 3)
              .map((relatedArticle) => (
                <Link
                  key={relatedArticle.id}
                  href={`/articles/${relatedArticle.slug}`}
                  className="block group"
                >
                  <div className="flex gap-3">
                    {relatedArticle.featuredImage && (
                      <div className="relative w-20 h-20 flex-shrink-0">
                        <Image
                          src={relatedArticle.featuredImage.url}
                          alt={relatedArticle.headline}
                          fill
                          className="object-cover rounded group-hover:opacity-80 transition-opacity"
                        />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold line-clamp-2 group-hover:text-primary-600 transition-colors">
                        {relatedArticle.headline}
                      </h4>
                      <p className="text-xs text-gray-500 mt-1">
                        {formatDate(relatedArticle.publishedDate)}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      )}

      {/* Share Section */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-bold mb-4">Share This Article</h3>
        <div className="flex gap-3">
          <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors text-sm font-medium">
            Twitter
          </button>
          <button className="flex-1 px-4 py-2 bg-blue-800 text-white rounded hover:bg-blue-900 transition-colors text-sm font-medium">
            Facebook
          </button>
        </div>
      </div>
    </aside>
  )
}

