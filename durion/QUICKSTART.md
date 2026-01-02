# Quick Start Guide for Durion News Platform

## 5-Minute Setup

### 1. Start Backend

```bash
cd backend
npm install
docker-compose up -d
npm run dev
```

Backend will be ready at `http://localhost:3000/admin`

### 2. Start Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend will be ready at `http://localhost:3001`

## 10-Minute Content Setup

### 1. Log into CMS Admin
Go to `http://localhost:3000/admin`
- Default credentials set during first run
- Create admin account

### 2. Create Sections
Admin > Collections > Sections
- Economy
- Markets
- Business
- Kosovo

### 3. Create Authors
Admin > Collections > Authors
- Add staff writers
- Set names, emails, roles

### 4. Upload Sample Media
Admin > Collections > Media
- Upload article images
- Add alt text and captions

### 5. Create First Article
Admin > Collections > Articles
- Add headline, dek (subheading), body text
- Attach featured image
- Select section and authors
- Set status to "Published"

### 6. Configure Homepage
Admin > Globals > Homepage Configuration
- Select hero story
- Choose 6 secondary stories
- Set section highlights

## Check It Out
- Homepage: `http://localhost:3001`
- Article: Click any story
- Section: `http://localhost:3001/sections/economy`
- CMS Admin: `http://localhost:3000/admin`

## Key Features to Explore

### Payload CMS Admin Dashboard
- **Articles**: Create, edit, publish, schedule
- **Authors**: Manage staff writers
- **Sections**: Organize content
- **Media**: Upload and manage images
- **Homepage Config**: Control featured content placement

### Frontend Features
- **Responsive Design**: Mobile, tablet, desktop
- **Fast Loading**: Server-side rendering and ISR
- **SEO Optimized**: Meta tags and structured data
- **Article Pages**: Rich text with images, bylines, related articles
- **Section Pages**: Chronological lists with pagination

## Common Tasks

### Publish an Article
1. Go to Collections > Articles
2. Click "Create New"
3. Fill headline, dek, body
4. Select section and authors
5. Upload featured image
6. Set status to "Published"
7. Click Save

### Schedule Article for Later
1. Create article as above
2. Set status to "Scheduled"
3. Set "Scheduled For" date/time
4. Save - will auto-publish at scheduled time

### Mark as Breaking News
1. Edit article
2. Check "Breaking News" checkbox
3. Save - red "BREAKING" badge appears on all pages

### Feature on Homepage
1. Edit article
2. Check "Featured Story" checkbox
3. Go to Homepage Configuration global
4. Add to secondary stories or section highlights

## Architecture Overview

```
Frontend (Next.js)
  └─→ API Requests ←─ Backend (Payload CMS)
                         └─→ Database (PostgreSQL)

Public sees: Homepage → Article Pages → Section Pages
Editors use: CMS Admin Dashboard → Publish → Public sees updates
```

## Performance Tips

- Images are auto-optimized
- Homepage caches for 5 minutes
- Articles cache for 1 hour
- Use featured flag strategically
- Limit related articles shown

## Security Checklist

- [ ] Change admin password after setup
- [ ] Use HTTPS in production
- [ ] Set strong JWT secrets
- [ ] Restrict admin to VPN/firewall
- [ ] Regular database backups
- [ ] Keep dependencies updated

## Need Help?

See full documentation in `README.md`:
- Detailed API endpoints
- Deployment instructions
- Troubleshooting guide
- Design system
