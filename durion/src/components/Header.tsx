import Link from 'next/link'
import { getSections } from '@/lib/api'

export default async function Header() {
  let sections = []
  try {
    sections = await getSections()
  } catch (error) {
    console.error('Error loading sections:', error)
  }

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <Link href="/" className="text-3xl font-bold text-primary-600">
            Durion
          </Link>
          
          <nav className="hidden md:flex gap-6">
            <Link
              href="/"
              className="text-gray-700 hover:text-primary-600 transition-colors font-medium"
            >
              Home
            </Link>
            {sections.slice(0, 6).map((section) => (
              <Link
                key={section.id}
                href={`/sections/${section.slug}`}
                className="text-gray-700 hover:text-primary-600 transition-colors font-medium"
              >
                {section.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  )
}

