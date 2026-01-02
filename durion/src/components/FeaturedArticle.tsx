'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Article } from '@/lib/api'
import { formatDate } from '@/lib/utils'

interface FeaturedArticleProps {
  article: Article
}

export default function FeaturedArticle({ article }: FeaturedArticleProps) {
  if (!article) {
    return <div className="p-8 bg-white rounded-lg">No article data</div>
  }

  return (
    <div className="w-full">
      <Link href={`/articles/${article.slug}`} className="block">
        <article className="relative overflow-hidden rounded-lg bg-white shadow-lg hover:shadow-xl transition-shadow">
          {/* Image with overlay */}
          {article.featuredImage && (
            <div className="relative w-full h-[500px] bg-gray-900">
              <Image
                src={article.featuredImage.url}
                alt={article.featuredImage.alt || article.headline}
                fill
                className="object-cover"
                priority
                unoptimized
                sizes="100vw"
              />
              {/* Dark gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/40" />
              
              {/* Text content - positioned absolutely over image */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
                {/* Section badge */}
                <div className="mb-4">
                  <span className="inline-block px-4 py-2 bg-primary-600 text-white text-sm font-bold rounded-md shadow-lg">
                    {article.section?.name || 'News'}
                  </span>
                </div>
                
                {/* Headline */}
                <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white leading-tight" style={{ 
                  textShadow: '3px 3px 10px rgba(0,0,0,1), 0 0 20px rgba(0,0,0,0.8)',
                }}>
                  {article.headline}
                </h2>
                
                {/* Dek/Subheadline */}
                {article.dek && (
                  <p className="text-lg md:text-xl mb-5 text-gray-100 max-w-3xl" style={{ 
                    textShadow: '2px 2px 8px rgba(0,0,0,1)',
                  }}>
                    {article.dek}
                  </p>
                )}
                
                {/* Author and date */}
                <div className="flex items-center gap-3 text-base text-gray-200" style={{ 
                  textShadow: '2px 2px 6px rgba(0,0,0,1)',
                }}>
                  <span className="font-medium">{article.author?.name || 'Staff'}</span>
                  <span>•</span>
                  <span>{formatDate(article.publishedDate)}</span>
                </div>
              </div>
            </div>
          )}
          
          {/* Fallback if no image */}
          {!article.featuredImage && (
            <div className="p-8 bg-gradient-to-br from-gray-50 to-gray-100">
              <div className="mb-3">
                <span className="inline-block px-4 py-2 bg-primary-600 text-white text-sm font-bold rounded-md">
                  {article.section?.name || 'News'}
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
                {article.headline}
              </h2>
              {article.dek && (
                <p className="text-lg mb-4 text-gray-700">
                  {article.dek}
                </p>
              )}
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <span className="font-medium">{article.author?.name || 'Staff'}</span>
                <span>•</span>
                <span>{formatDate(article.publishedDate)}</span>
              </div>
            </div>
          )}
        </article>
      </Link>
    </div>
  )
}
