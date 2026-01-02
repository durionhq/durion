import Link from 'next/link'
import { Section } from '@/lib/api'

interface SectionListProps {
  sections: Section[]
}

export default function SectionList({ sections }: SectionListProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl font-bold mb-4">Sections</h3>
      <ul className="space-y-2">
        {sections.map((section) => (
          <li key={section.id}>
            <Link
              href={`/sections/${section.slug}`}
              className="block px-4 py-2 rounded hover:bg-gray-100 transition-colors text-gray-700 hover:text-primary-600"
            >
              {section.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

