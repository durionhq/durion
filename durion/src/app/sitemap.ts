import { MetadataRoute } from 'next'
import { getArticles, getSections } from '@/lib/api'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
  
  const [articlesResult, sections] = await Promise.all([
    getArticles({ limit: 1000, status: 'published' }),
    getSections(),
  ])

  const articleUrls: MetadataRoute.Sitemap = articlesResult.docs.map((article) => ({
    url: `${baseUrl}/articles/${article.slug}`,
    lastModified: new Date(article.updatedAt),
    changeFrequency: 'daily',
    priority: 0.8,
  }))

  const sectionUrls: MetadataRoute.Sitemap = sections.map((section) => ({
    url: `${baseUrl}/sections/${section.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.7,
  }))

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'hourly',
      priority: 1,
    },
    ...articleUrls,
    ...sectionUrls,
  ]
}

