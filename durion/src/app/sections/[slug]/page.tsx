import { getSectionBySlug, getArticles } from '@/lib/api'
import { notFound } from 'next/navigation'
import ArticleGrid from '@/components/ArticleGrid'
import { Metadata } from 'next'

interface PageProps {
  params: {
    slug: string
  }
  searchParams: {
    page?: string
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const section = await getSectionBySlug(params.slug)
  
  if (!section) {
    return {
      title: 'Section Not Found',
    }
  }

  return {
    title: `${section.name} | Durion Newspaper`,
    description: section.description || `Latest news and articles from ${section.name}`,
  }
}

export default async function SectionPage({ params, searchParams }: PageProps) {
  const section = await getSectionBySlug(params.slug)

  if (!section) {
    notFound()
  }

  const page = parseInt(searchParams.page || '1', 10)
  const { docs: articles, totalPages } = await getArticles({
    section: section.id,
    limit: 12,
    page,
    status: 'published',
  })

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold mb-4">{section.name}</h1>
        {section.description && (
          <p className="text-xl text-gray-600">{section.description}</p>
        )}
      </header>

      <ArticleGrid articles={articles} />

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-8 flex justify-center gap-2">
          {page > 1 && (
            <a
              href={`/sections/${params.slug}?page=${page - 1}`}
              className="px-4 py-2 bg-primary-600 text-white rounded hover:bg-primary-700 transition-colors"
            >
              Previous
            </a>
          )}
          <span className="px-4 py-2">
            Page {page} of {totalPages}
          </span>
          {page < totalPages && (
            <a
              href={`/sections/${params.slug}?page=${page + 1}`}
              className="px-4 py-2 bg-primary-600 text-white rounded hover:bg-primary-700 transition-colors"
            >
              Next
            </a>
          )}
        </div>
      )}
    </div>
  )
}

