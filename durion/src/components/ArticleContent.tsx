'use client'

interface ArticleContentProps {
  content: any
}

// Simple rich text renderer - works without Payload CMS
function renderContent(content: any): React.ReactNode {
  if (!content || !Array.isArray(content)) {
    return null
  }

  return content.map((node: any, index: number) => {
    if (node.children) {
      const text = node.children.map((child: any) => child.text || '').join('')
      
      if (text.trim()) {
        // Handle different node types
        if (node.type === 'h1') {
          return <h1 key={index} className="text-4xl font-bold mb-4 mt-8">{text}</h1>
        }
        if (node.type === 'h2') {
          return <h2 key={index} className="text-3xl font-bold mb-3 mt-6">{text}</h2>
        }
        if (node.type === 'h3') {
          return <h3 key={index} className="text-2xl font-semibold mb-2 mt-4">{text}</h3>
        }
        if (node.type === 'blockquote') {
          return <blockquote key={index} className="border-l-4 border-primary-500 pl-4 italic my-4">{text}</blockquote>
        }
        if (node.type === 'ul') {
          return (
            <ul key={index} className="list-disc ml-6 mb-4">
              {node.children.map((item: any, i: number) => (
                <li key={i}>{item.text || ''}</li>
              ))}
            </ul>
          )
        }
        if (node.type === 'ol') {
          return (
            <ol key={index} className="list-decimal ml-6 mb-4">
              {node.children.map((item: any, i: number) => (
                <li key={i}>{item.text || ''}</li>
              ))}
            </ol>
          )
        }
        // Default to paragraph
        return <p key={index} className="mb-4 text-lg leading-relaxed">{text}</p>
      }
    }
    return null
  })
}

export default function ArticleContent({ content }: ArticleContentProps) {
  if (!content) return null

  return (
    <div className="prose prose-lg max-w-none">
      {renderContent(content)}
    </div>
  )
}

