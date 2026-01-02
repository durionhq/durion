# Durion Platform Documentation Index

Welcome to the Durion digital newspaper platform. Use this index to navigate documentation.

## 📖 Quick Reference

| Document | Purpose | Read Time | For |
|----------|---------|-----------|-----|
| [QUICKSTART.md](QUICKSTART.md) | **Start here** - 5-min backend setup, 10-min content setup | 5 min | Everyone |
| [README.md](README.md) | Complete feature overview, API reference, troubleshooting | 15 min | Developers, Editors |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Technical decisions, design patterns, scaling | 10 min | Developers |
| [DEPLOYMENT.md](DEPLOYMENT.md) | Step-by-step production deployment to Vercel & cloud | 10 min | DevOps, Developers |
| [LAUNCH_CHECKLIST.md](LAUNCH_CHECKLIST.md) | Pre-launch, launch day, post-launch tasks | 20 min | Project Manager |
| [BUILD_SUMMARY.md](BUILD_SUMMARY.md) | What was built, complete feature list | 10 min | Everyone |

---

## 🚀 Getting Started (5 Minutes)

### New to the project?
1. Read **[QUICKSTART.md](QUICKSTART.md)** for 5-minute setup
2. Follow steps to start backend and frontend
3. Create test article in CMS
4. View on homepage

### Setting up a fresh machine?
```bash
# Backend
cd backend && npm install && docker-compose up -d && npm run dev

# Frontend (new terminal)
cd frontend && npm install && npm run dev

# Visit http://localhost:3001
```

---

## 👨‍💻 For Developers

### Understanding the codebase
1. **Start with:** [README.md](README.md) - Features & project structure
2. **Then read:** [ARCHITECTURE.md](ARCHITECTURE.md) - Technical decisions
3. **Reference:** [BUILD_SUMMARY.md](BUILD_SUMMARY.md) - What exists

### Common development tasks
- **Starting development:** `make dev` or see [QUICKSTART.md](QUICKSTART.md)
- **Creating new features:** See folder structure in [README.md](README.md)
- **API reference:** See REST API section in [README.md](README.md)
- **Deployment:** See [DEPLOYMENT.md](DEPLOYMENT.md)
- **Security considerations:** See [ARCHITECTURE.md](ARCHITECTURE.md)

### File Structure
```
durion/
├── backend/                  # Payload CMS + PostgreSQL
│   └── src/collections/      # Article, Author, Section, Media models
├── frontend/                 # Next.js application
│   ├── app/                 # Pages & routing
│   ├── components/          # Reusable UI components
│   ├── lib/                 # Utilities & API client
│   └── types/               # TypeScript definitions
└── [Documentation files]    # Guides and checklists
```

---

## 🖊️ For Editors

### Creating your first article
1. Go to CMS admin: `http://localhost:3000/admin`
2. Create sections (Economy, Markets, Business, Kosovo) if not exists
3. Collections > Articles > Create New
4. Fill in headline, dek (subheading), body content
5. Set status to "Published"
6. Click Save
7. Visit `http://localhost:3001` - see article on homepage

### Managing content
- **Draft articles:** Change status to "Draft" - won't appear publicly
- **Schedule articles:** Status = "Scheduled", set future date
- **Breaking news:** Check "Breaking News" checkbox - adds red badge
- **Feature on homepage:** Check "Featured Story" - prioritizes placement
- **Add images:** Upload in Collections > Media
- **Set sections:** Each article must have a section

### Best practices
- Headlines: 60 characters max for SEO
- Dek: Clear, compelling summary sentence
- Body: Use rich text formatting for emphasis
- Images: Add alt text and captions
- Authors: Select from existing authors list
- Tags: Use consistently for categorization

---

## 🚀 For DevOps / Deployment

### Deploying to production
1. **Frontend to Vercel:** See [DEPLOYMENT.md](DEPLOYMENT.md)
2. **Backend to cloud:** See [DEPLOYMENT.md](DEPLOYMENT.md)
3. **Pre-launch:** Use [LAUNCH_CHECKLIST.md](LAUNCH_CHECKLIST.md)

### Deployment checklist
- [ ] Backend running on cloud/VPS
- [ ] PostgreSQL database configured
- [ ] Frontend deployed to Vercel
- [ ] Environment variables set
- [ ] DNS configured
- [ ] SSL/TLS enabled
- [ ] Backups configured
- [ ] Monitoring enabled

### Infrastructure commands
```bash
# Start database
docker-compose up -d

# Build backend
npm run build

# Build frontend  
npm run build

# Production deployment
docker-compose -f docker-compose.prod.yml up -d
```

---

## 📊 For Project Managers

### Launch preparation
1. **Day 1-3:** Review [BUILD_SUMMARY.md](BUILD_SUMMARY.md) - understand scope
2. **Day 4-7:** Use [LAUNCH_CHECKLIST.md](LAUNCH_CHECKLIST.md) - pre-launch tasks
3. **Day 7:** Final checks in [LAUNCH_CHECKLIST.md](LAUNCH_CHECKLIST.md)
4. **Day 8:** Launch day tasks
5. **Week 2-4:** Post-launch monitoring and optimization

### Team assignments
- **Developers:** [README.md](README.md), [ARCHITECTURE.md](ARCHITECTURE.md)
- **DevOps:** [DEPLOYMENT.md](DEPLOYMENT.md), [ARCHITECTURE.md](ARCHITECTURE.md) scaling section
- **Editors:** Content in CMS, article creation best practices
- **Project Manager:** [LAUNCH_CHECKLIST.md](LAUNCH_CHECKLIST.md)

### Key metrics
- Page load time: < 3 seconds
- Lighthouse score: 90+
- Uptime: 99.9%
- Mobile responsive: Yes
- SEO: All meta tags present

---

## 🔍 Finding Information

### "How do I...?"

**...set up the project?**
→ [QUICKSTART.md](QUICKSTART.md)

**...create an article?**
→ [QUICKSTART.md](QUICKSTART.md) - Content Setup section

**...understand the code?**
→ [README.md](README.md) - Project Structure section

**...deploy to Vercel?**
→ [DEPLOYMENT.md](DEPLOYMENT.md)

**...understand the technology choices?**
→ [ARCHITECTURE.md](ARCHITECTURE.md) - Technology Rationale

**...troubleshoot an error?**
→ [README.md](README.md) - Troubleshooting section

**...prepare for launch?**
→ [LAUNCH_CHECKLIST.md](LAUNCH_CHECKLIST.md)

**...see what was built?**
→ [BUILD_SUMMARY.md](BUILD_SUMMARY.md)

---

## 🎯 Success Criteria

The platform successfully delivers when:

✅ **Homepage loads** in < 2 seconds
✅ **Articles display** with proper formatting
✅ **Images load** optimized and fast
✅ **Mobile responsive** on all devices
✅ **SEO optimized** with meta tags
✅ **Easy publishing** for editors in CMS
✅ **Scalable** for growing content library
✅ **Secure** with proper authentication
✅ **Deployed** to production
✅ **Monitored** with error tracking and analytics

---

## 📚 Full File List

### Documentation (Root)
- `README.md` - Main documentation
- `QUICKSTART.md` - 5-minute setup guide
- `DEPLOYMENT.md` - Production deployment
- `ARCHITECTURE.md` - Technical design
- `LAUNCH_CHECKLIST.md` - Pre/post launch tasks
- `BUILD_SUMMARY.md` - Complete build overview
- `Makefile` - Development commands

### Backend (Payload CMS)
- `backend/src/collections/` - Data models
- `backend/src/globals/` - Global configs
- `backend/src/payload.config.ts` - CMS configuration
- `backend/docker-compose.yml` - Database setup
- `backend/Dockerfile` - Container image

### Frontend (Next.js)
- `frontend/app/` - Pages and routing
- `frontend/components/` - Reusable components
- `frontend/lib/` - Utilities and API client
- `frontend/types/` - TypeScript definitions
- `frontend/styles/` - Global styles

---

## 🆘 Need Help?

### Common issues and solutions

**Backend won't start:**
1. Check Docker is running
2. Check port 3000 is free
3. Check environment variables in `.env.local`
4. See [README.md](README.md) - Troubleshooting

**Frontend won't connect to backend:**
1. Check `NEXT_PUBLIC_CMS_URL` is set
2. Check backend is actually running
3. Check CORS settings in `payload.config.ts`
4. See [README.md](README.md) - Troubleshooting

**Articles don't appear:**
1. Check article status = "Published"
2. Check article has a section assigned
3. Check publish time is not in future
4. See [README.md](README.md) - Troubleshooting

**Deployment issues:**
1. Review [DEPLOYMENT.md](DEPLOYMENT.md)
2. Check all environment variables set
3. Verify domain DNS configured
4. Check database connection

---

## 📞 Support

For questions about:
- **Setup:** See [QUICKSTART.md](QUICKSTART.md)
- **Features:** See [README.md](README.md)
- **Architecture:** See [ARCHITECTURE.md](ARCHITECTURE.md)
- **Deployment:** See [DEPLOYMENT.md](DEPLOYMENT.md)
- **Launch:** See [LAUNCH_CHECKLIST.md](LAUNCH_CHECKLIST.md)

---

## 🎓 Learning Resources

- **Next.js:** https://nextjs.org/docs
- **Payload CMS:** https://payloadcms.com/docs
- **Tailwind CSS:** https://tailwindcss.com/docs
- **TypeScript:** https://www.typescriptlang.org/docs/
- **PostgreSQL:** https://www.postgresql.org/docs/

---

**Last Updated:** January 2, 2026
**Version:** 1.0.0 - Production Ready
**Status:** ✅ Complete and Ready for Launch

Start with [QUICKSTART.md](QUICKSTART.md) to get up and running in 5 minutes! 🚀
