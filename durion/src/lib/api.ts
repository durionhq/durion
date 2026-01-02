// Using mock data for now - replace with actual Payload CMS integration later
import { mockArticles, mockSections } from './mockData'

const USE_MOCK_DATA = true // Set to false when CMS is configured

// Import Payload client only when not using mock data
let getPayloadClient: any = null
if (!USE_MOCK_DATA) {
  const payloadModule = require('./payload')
  getPayloadClient = payloadModule.getPayloadClient
}

export interface Article {
  id: string
  headline: string
  dek?: string
  body: any
  featuredImage?: {
    url: string
    alt?: string
  }
  author: {
    id: string
    name: string
    email: string
    photo?: {
      url: string
    }
  }
  section: {
    id: string
    name: string
    slug: string
  }
  tags?: Array<{
    id: string
    name: string
    slug: string
  }>
  status: 'draft' | 'published' | 'scheduled'
  publishedDate: string
  isFeatured: boolean
  homepageOrder?: number
  slug: string
  createdAt: string
  updatedAt: string
}

export interface Section {
  id: string
  name: string
  slug: string
  description?: string
  featuredImage?: {
    url: string
  }
}

export interface Author {
  id: string
  name: string
  email: string
  bio?: string
  photo?: {
    url: string
  }
}

export async function getArticles(params?: {
  limit?: number
  page?: number
  section?: string
  tag?: string
  status?: 'published' | 'draft' | 'scheduled'
  featured?: boolean
}): Promise<{ docs: Article[]; totalPages: number; totalDocs: number }> {
  if (USE_MOCK_DATA) {
    let filtered = [...mockArticles]
    
    if (params?.status) {
      filtered = filtered.filter(a => a.status === params.status)
    } else {
      filtered = filtered.filter(a => a.status === 'published')
    }
    
    if (params?.section) {
      filtered = filtered.filter(a => a.section.id === params.section || a.section.slug === params.section)
    }
    
    if (params?.tag) {
      filtered = filtered.filter(a => a.tags?.some(t => t.id === params.tag || t.slug === params.tag))
    }
    
    if (params?.featured !== undefined) {
      filtered = filtered.filter(a => a.isFeatured === params.featured)
    }
    
    // Sort
    if (params?.featured) {
      filtered.sort((a, b) => (a.homepageOrder || 999) - (b.homepageOrder || 999))
    } else {
      filtered.sort((a, b) => new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime())
    }
    
    const limit = params?.limit || 10
    const page = params?.page || 1
    const start = (page - 1) * limit
    const end = start + limit
    const paginated = filtered.slice(start, end)
    const totalPages = Math.ceil(filtered.length / limit)
    
    return {
      docs: paginated as Article[],
      totalPages,
      totalDocs: filtered.length,
    }
  }
  
  // TODO: Implement actual Payload CMS integration
  throw new Error('Payload CMS not configured. Set USE_MOCK_DATA to true or configure Payload CMS.')
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  if (USE_MOCK_DATA) {
    const article = mockArticles.find(a => a.slug === slug && a.status === 'published')
    return article as Article | null
  }
  
  // TODO: Implement actual Payload CMS integration
  throw new Error('Payload CMS not configured. Set USE_MOCK_DATA to true or configure Payload CMS.')
}

export async function getSections(): Promise<Section[]> {
  if (USE_MOCK_DATA) {
    return mockSections as Section[]
  }
  
  // TODO: Implement actual Payload CMS integration
  throw new Error('Payload CMS not configured. Set USE_MOCK_DATA to true or configure Payload CMS.')
}

export async function getSectionBySlug(slug: string): Promise<Section | null> {
  if (USE_MOCK_DATA) {
    const section = mockSections.find(s => s.slug === slug)
    return section as Section | null
  }
  
  // TODO: Implement actual Payload CMS integration
  throw new Error('Payload CMS not configured. Set USE_MOCK_DATA to true or configure Payload CMS.')
}

export async function getFeaturedArticle(): Promise<Article | null> {
  if (USE_MOCK_DATA) {
    const featured = mockArticles
      .filter(a => a.isFeatured && a.status === 'published')
      .sort((a, b) => (a.homepageOrder || 999) - (b.homepageOrder || 999))[0]
    return featured as Article | null
  }
  
  // TODO: Implement actual Payload CMS integration
  throw new Error('Payload CMS not configured. Set USE_MOCK_DATA to true or configure Payload CMS.')
}

export async function getLatestArticles(limit: number = 6): Promise<Article[]> {
  const { docs } = await getArticles({ limit, status: 'published' })
  return docs
}

