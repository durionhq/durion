import { getFeaturedArticle, getLatestArticles, getSections } from '@/lib/api'
import FeaturedArticle from '@/components/FeaturedArticle'
import ArticleGrid from '@/components/ArticleGrid'
import SectionList from '@/components/SectionList'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Durion Newspaper - Latest News & Stories',
  description: 'Stay informed with the latest news, stories, and insights from Durion Newspaper.',
}

export default async function HomePage() {
  let featuredArticle = null
  let latestArticles: any[] = []
  let sections: any[] = []

  try {
    const results = await Promise.all([
      getFeaturedArticle(),
      getLatestArticles(6),
      getSections(),
    ])
    featuredArticle = results[0]
    latestArticles = results[1]
    sections = results[2]
  } catch (error) {
    console.error('Error loading homepage data:', error)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Featured Story */}
        {featuredArticle ? (
          <div className="mb-12">
            <FeaturedArticle article={featuredArticle} />
          </div>
        ) : (
          <div className="mb-12 p-8 bg-white rounded-lg shadow">
            <p className="text-gray-600">No featured article found.</p>
          </div>
        )}

        {/* Latest Articles Section - Always visible */}
        <div className="mt-12 mb-8">
          <h2 className="text-3xl font-bold mb-6 text-gray-900">Latest News</h2>
          {latestArticles && latestArticles.length > 0 ? (
            <ArticleGrid articles={latestArticles} />
          ) : (
            <div className="bg-white rounded-lg shadow p-8">
              <p className="text-gray-600">No articles found.</p>
            </div>
          )}
        </div>

        {/* Sections Sidebar */}
        <div className="mt-8">
          {sections && sections.length > 0 ? (
            <SectionList sections={sections} />
          ) : (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold mb-4">Sections</h3>
              <p className="text-gray-600">No sections available.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
