# Durion - Independent Kosovo News Platform

A production-ready digital newspaper platform for Durion, an independent newsroom focused on Kosovo's economy, markets, business, and major national developments.

## Features

### Editorial Excellence
- **Clear, credible journalism** - Neutral reporting focused on facts
- **Fast news delivery** - Breaking news badges and featured story management
- **SEO optimized** - Server-side rendering, meta tags, structured data
- **Content hierarchy** - Homepage featuring, section management, article scheduling

### Technology Stack

**Frontend:**
- Next.js 14 with App Router and TypeScript
- Server-side rendering and static generation for performance
- Tailwind CSS with Durion brand colors and typography
- Responsive design (mobile-first)

**Backend:**
- Payload CMS headless content management
- PostgreSQL database
- REST API for content delivery
- Rich text editing, media management, version control

**Deployment:**
- Frontend: Vercel (optimized for Next.js)
- Backend: Cloud/VPS (Docker-ready)

## Project Structure

```
durion/
├── frontend/                    # Next.js frontend
│   ├── app/                    # App Router pages
│   │   ├── page.tsx           # Homepage
│   │   ├── articles/[slug]/   # Article pages
│   │   ├── sections/[slug]/   # Section pages
│   │   └── layout.tsx         # Root layout
│   ├── components/            # Reusable components
│   │   ├── Header.tsx         # Global header
│   │   ├── Footer.tsx         # Global footer
│   │   ├── ArticleCard.tsx    # Article preview card
│   │   └── Container.tsx      # Layout container
│   ├── lib/                   # Utilities and helpers
│   │   ├── cmsApi.ts         # CMS API client
│   │   └── designTokens.ts   # Design system
│   ├── styles/               # Global styles
│   │   └── globals.css       # Tailwind directives
│   ├── types/                # TypeScript definitions
│   │   └── cms.ts           # CMS data types
│   └── next.config.js        # Next.js configuration
│
├── backend/                    # Payload CMS backend
│   ├── src/
│   │   ├── collections/       # Content models
│   │   │   ├── Articles.ts
│   │   │   ├── Authors.ts
│   │   │   ├── Sections.ts
│   │   │   └── Media.ts
│   │   ├── globals/           # Global configurations
│   │   │   └── HomepageConfig.ts
│   │   ├── payload.config.ts  # Payload configuration
│   │   └── server.ts          # Express server
│   ├── docker-compose.yml     # PostgreSQL setup
│   └── package.json
│
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Set up PostgreSQL with Docker (recommended):**
```bash
docker-compose up -d
```

4. **Configure environment variables:**
```bash
cp .env.example .env.local
```
Edit `.env.local` with your database and JWT configuration.

5. **Start the backend server:**
```bash
npm run dev
```

The Payload CMS admin dashboard will be available at `http://localhost:3000/admin`

### Frontend Setup

1. **Navigate to frontend directory:**
```bash
cd frontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Configure environment variables:**
```bash
cp .env.local.example .env.local
```
Ensure `NEXT_PUBLIC_CMS_URL` points to your backend (e.g., `http://localhost:3000`)

4. **Start the development server:**
```bash
npm run dev
```

The frontend will be available at `http://localhost:3001`

## Development Workflow

### 1. Create Content Structure in CMS
1. Go to Payload admin at `http://localhost:3000/admin`
2. Create sections (Economy, Markets, Business, Kosovo)
3. Add authors
4. Upload media
5. Create and publish articles

### 2. Publish Articles
- Draft articles appear only to CMS users
- Set status to "Published" to make articles visible on the frontend
- Use "Scheduled" status to set future publication times
- Toggle "Breaking" flag for breaking news badges
- Toggle "Featured" flag to prioritize homepage placement

### 3. Configure Homepage
- Go to Globals > Homepage Configuration in Payload admin
- Select hero story
- Choose secondary featured stories
- Set section highlights (Economy, Markets, Business, Kosovo)

## Key Features & Usage

### Homepage
- **Hero story:** Prominently displayed featured article
- **Secondary stories:** Grid of featured articles
- **Section highlights:** Four dedicated blocks for key sections
- **Breaking news:** Automatic badge for breaking stories

### Article Pages
- Large, readable typography with serif headlines
- Author byline and publish timestamp
- Featured image with caption and credit
- Rich text body with support for inline images
- Related articles from the same section
- Tag system for content categorization

### Section Pages
- Chronological article lists
- Clean, scannable layout with headlines and dates
- Pagination for browsing archives

### Admin Dashboard
- Fast, table-based article management
- Quick filters by status, section, author
- Drag-to-reorder for homepage placement
- Rich text editor for article body
- Image optimization and management
- Scheduled publishing workflow

## Design System

### Colors
- **Primary (Brand Red):** `#9e2a2b` - Used for links, breaking news, highlights
- **Base (Dark Text):** `#181818` - Headlines, navigation, body text
- **Background:** White / `#f5f5f5` - Cards and sections
- **Neutral Palette:** Gray scale for secondary content and borders

### Typography
- **Headlines:** Georgia / Garamond (serif) - Authoritative, clear
- **Body:** System fonts (sans-serif) - Optimized for long-form reading
- **Line height:** 1.5-2.0 for comfortable reading
- **Container width:** Max 780px for articles (optimal reading width)

### Philosophy
- No gradients or decorative elements
- Clear visual hierarchy
- Accessibility-first design
- Mobile-first responsive approach
- Speed and clarity over visual effects

## API Documentation

### REST API Endpoints

#### Articles
- `GET /api/articles?status=published&sort=-publishedAt` - List published articles
- `GET /api/articles?slug={slug}&status=published` - Get article by slug
- `GET /api/articles?section.slug={slug}&status=published` - Get articles by section
- `GET /api/articles?featured=true&status=published` - Get featured articles

#### Authors
- `GET /api/authors` - List all authors

#### Sections
- `GET /api/sections?sort=order` - List sections in display order

#### Media
- `GET /api/media` - List all media

#### Globals
- `GET /api/globals/homepage-config` - Get homepage configuration

All endpoints support pagination with `?page=1&limit=10`

For full API documentation, see Payload CMS docs at `http://localhost:3000/api-docs`

## SEO Optimization

- **Server-side rendering:** All pages rendered on server for search engines
- **Static generation:** Homepage and articles pre-rendered where possible
- **Meta tags:** Article headlines, descriptions, images in head
- **Structured data:** OpenGraph tags for social sharing
- **XML sitemap:** Generated automatically by Next.js
- **Fast page loads:** Image optimization, code splitting, caching
- **Mobile responsive:** Mobile-first design, Core Web Vitals optimized

## Performance Optimization

- **ISR (Incremental Static Regeneration):** Homepage revalidates every 5 minutes
- **Image optimization:** Next.js Image component with WebP format
- **Font optimization:** System fonts (no external font requests)
- **Code splitting:** Automatic by Next.js App Router
- **API caching:** Aggressive caching in CMS client

## Deployment

### Frontend (Vercel)

1. **Push code to GitHub**
2. **Create Vercel project** and connect GitHub repo
3. **Set environment variables:**
   ```
   NEXT_PUBLIC_CMS_URL=https://your-cms-domain.com
   ```
4. **Deploy:** Automatic on push to main branch

### Backend (VPS or Cloud Provider)

#### Docker Deployment
1. **Build Docker image:**
   ```bash
   docker build -t durion-cms .
   ```

2. **Run with Docker Compose:**
   ```bash
   docker-compose -f docker-compose.prod.yml up -d
   ```

3. **Configure PostgreSQL:** Use managed database service or self-hosted

4. **Set environment variables** for production:
   ```
   NODE_ENV=production
   DATABASE_URL=postgresql://user:pass@db-host:5432/durion_cms
   PAYLOAD_SECRET=generate-strong-random-key
   JWT_SECRET=generate-strong-random-key
   PAYLOAD_PUBLIC_SERVER_URL=https://cms.your-domain.com
   FRONTEND_URL=https://your-domain.com
   ```

5. **SSL/HTTPS:** Configure reverse proxy (nginx/Caddy) with SSL certificates

#### Cloud Deployment Options
- **AWS:** EC2 + RDS PostgreSQL
- **DigitalOcean:** App Platform + Managed Database
- **Heroku:** Easy deployment with add-ons
- **Render:** Simple PostgreSQL + backend hosting

## Security Best Practices

- Change default JWT and Payload secrets in production
- Use strong database passwords
- Enable CORS only for your frontend domain
- Use HTTPS/SSL in production
- Regular security updates for dependencies
- Database backups and disaster recovery plan
- Rate limiting on API endpoints
- Admin authentication via Payload's built-in system

## Troubleshooting

### Frontend doesn't fetch articles
- Ensure backend is running (`npm run dev` in `backend/`)
- Check `NEXT_PUBLIC_CMS_URL` environment variable
- Verify CORS settings in `payload.config.ts`
- Check browser console for API errors

### Payload admin won't load
- Clear browser cache
- Check `PAYLOAD_PUBLIC_SERVER_URL` matches your backend URL
- Verify database connection

### Images not loading
- Check that media was uploaded to Payload
- Verify image URL format in returned API responses
- Check `next.config.js` `domains` configuration

## Contributing

This platform is built for Durion's editorial team. For contributions:
1. Create feature branch
2. Make changes with clear commits
3. Submit pull request with description
4. Test thoroughly before merging

## License

© Durion - All rights reserved

## Support

For issues, feature requests, or questions contact the Durion development team.
