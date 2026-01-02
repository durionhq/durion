// Mock data for development/demo purposes
export const mockArticles = [
  {
    id: '1',
    headline: 'Breaking: Major Technology Breakthrough Announced',
    dek: 'Scientists achieve unprecedented results in quantum computing research',
    body: [
      {
        children: [
          {
            text: 'In a groundbreaking development that could reshape the future of computing, researchers have announced a major breakthrough in quantum computing technology. The new system demonstrates unprecedented stability and processing power, opening doors to solving complex problems that were previously thought impossible.',
          },
        ],
      },
      {
        children: [
          {
            text: 'The research team, led by Dr. Sarah Chen, has been working on this project for over five years. "This is a significant milestone," Dr. Chen stated in a press conference. "We\'ve overcome major technical hurdles that have plagued quantum computing for decades."',
          },
        ],
      },
    ],
    featuredImage: {
      url: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=1200&h=600&fit=crop',
      alt: 'Quantum computing laboratory',
    },
    author: {
      id: '1',
      name: 'John Smith',
      email: 'john@example.com',
      photo: {
        url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      },
    },
    section: {
      id: '1',
      name: 'Technology',
      slug: 'technology',
    },
    tags: [
      { id: '1', name: 'Science', slug: 'science' },
      { id: '2', name: 'Technology', slug: 'technology' },
    ],
    status: 'published' as const,
    publishedDate: new Date().toISOString(),
    isFeatured: true,
    homepageOrder: 1,
    slug: 'breaking-major-technology-breakthrough-announced',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    headline: 'Local Sports Team Wins Championship',
    dek: 'Historic victory marks the end of a 20-year drought',
    body: [
      {
        children: [
          {
            text: 'The city erupted in celebration last night as the local sports team secured their first championship in over two decades. The thrilling match went into overtime, with the winning goal scored in the final minutes.',
          },
        ],
      },
    ],
    featuredImage: {
      url: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200&h=600&fit=crop',
      alt: 'Championship celebration',
    },
    author: {
      id: '2',
      name: 'Emily Johnson',
      email: 'emily@example.com',
      photo: {
        url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      },
    },
    section: {
      id: '2',
      name: 'Sports',
      slug: 'sports',
    },
    tags: [
      { id: '3', name: 'Sports', slug: 'sports' },
    ],
    status: 'published' as const,
    publishedDate: new Date(Date.now() - 86400000).toISOString(),
    isFeatured: false,
    slug: 'local-sports-team-wins-championship',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '3',
    headline: 'New Economic Policies Take Effect',
    dek: 'Government announces comprehensive reform package',
    body: [
      {
        children: [
          {
            text: 'A new set of economic policies came into effect today, marking the most significant reform in recent years. The package includes measures aimed at stimulating growth, reducing inflation, and supporting small businesses.',
          },
        ],
      },
    ],
    featuredImage: {
      url: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=600&fit=crop',
      alt: 'Economic growth',
    },
    author: {
      id: '3',
      name: 'Michael Brown',
      email: 'michael@example.com',
    },
    section: {
      id: '3',
      name: 'Politics',
      slug: 'politics',
    },
    tags: [
      { id: '4', name: 'Politics', slug: 'politics' },
      { id: '5', name: 'Economy', slug: 'economy' },
    ],
    status: 'published' as const,
    publishedDate: new Date(Date.now() - 172800000).toISOString(),
    isFeatured: false,
    slug: 'new-economic-policies-take-effect',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
]

export const mockSections = [
  {
    id: '1',
    name: 'Technology',
    slug: 'technology',
    description: 'Latest news and updates from the world of technology',
  },
  {
    id: '2',
    name: 'Sports',
    slug: 'sports',
    description: 'Sports news, scores, and analysis',
  },
  {
    id: '3',
    name: 'Politics',
    slug: 'politics',
    description: 'Political news and analysis',
  },
  {
    id: '4',
    name: 'Business',
    slug: 'business',
    description: 'Business and financial news',
  },
  {
    id: '5',
    name: 'Entertainment',
    slug: 'entertainment',
    description: 'Entertainment news and reviews',
  },
]

