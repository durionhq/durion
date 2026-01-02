# Durion Launch Checklist

Complete this checklist to prepare Durion for public launch.

## Pre-Launch (Development & Staging)

### Development Environment
- [ ] Run `npm install` in both frontend and backend
- [ ] Start backend: `npm run dev` in backend/
- [ ] Start frontend: `npm run dev` in frontend/
- [ ] Visit http://localhost:3001 – homepage loads
- [ ] Visit http://localhost:3000/admin – Payload admin loads
- [ ] Create test section (Economy)
- [ ] Create test author
- [ ] Upload test image
- [ ] Create test article and publish
- [ ] Verify article appears on homepage
- [ ] Click article and verify full page loads
- [ ] Go to section page and verify article listed
- [ ] Run `npm run build` in frontend – builds without errors

### Database Setup
- [ ] PostgreSQL running (docker-compose up)
- [ ] Database migrations complete
- [ ] Sample data loaded or ready to load
- [ ] Backups configured
- [ ] Connection string verified

### Content Creation
- [ ] All main sections created (Economy, Markets, Business, Kosovo)
- [ ] Core authors added with bios
- [ ] 10+ articles created and published
- [ ] Featured article selected for homepage
- [ ] Homepage configuration complete
- [ ] Images optimized (< 500KB each)

### Brand & Design
- [ ] Logo finalized
- [ ] Brand colors verified (#9e2a2b, #181818)
- [ ] Typography (Georgia/serif, system sans-serif) verified
- [ ] Mobile design tested on actual devices
- [ ] Dark mode support considered (optional)
- [ ] Print styles tested (optional)

### Testing
- [ ] All links functional (navigation, articles, sections)
- [ ] Search responsive on mobile/tablet/desktop
- [ ] Images load and display correctly
- [ ] No console errors in browser DevTools
- [ ] Accessibility: proper heading hierarchy
- [ ] Accessibility: alt text on all images
- [ ] Page load times < 3 seconds
- [ ] Lighthouse score 90+

### SEO Verification
- [ ] Meta titles set for all pages
- [ ] Meta descriptions present
- [ ] Open Graph tags configured
- [ ] robots.txt created
- [ ] sitemap.xml auto-generated
- [ ] Structured data (JSON-LD) present
- [ ] Mobile viewport configured
- [ ] Canonical URLs set

---

## Staging/Production Preparation

### Backend Deployment (Docker)
- [ ] Dockerfile created
- [ ] docker-compose.prod.yml created
- [ ] Environment variables documented
- [ ] Database backup strategy planned
- [ ] Error logging configured
- [ ] Health checks working
- [ ] SSL/HTTPS certificate ready
- [ ] CORS settings for production domain
- [ ] Upload directory mounted as volume

### Frontend Deployment (Vercel)
- [ ] GitHub repository created
- [ ] All code committed
- [ ] .env.local not committed (.gitignore working)
- [ ] Vercel account created
- [ ] Project imported from GitHub
- [ ] Environment variables configured in Vercel
- [ ] Build settings verified
- [ ] Domain configured (custom or Vercel)
- [ ] SSL/TLS auto-enabled

### Domain & DNS
- [ ] Domain registered (e.g., durion.com)
- [ ] DNS A/CNAME records configured
- [ ] DNS propagation verified (24-48 hours)
- [ ] SSL certificate provisioned (auto via Vercel/cloud)
- [ ] Email forwarding configured (optional)
- [ ] Subdomain for CMS ready (e.g., cms.durion.com or admin.durion.com)

### Security Pre-Launch
- [ ] Admin password changed from default
- [ ] JWT secret regenerated
- [ ] Payload secret regenerated
- [ ] Database password is strong
- [ ] No hardcoded secrets in code
- [ ] Environment variables stored securely
- [ ] HTTPS/TLS enforced in production
- [ ] CORS limited to your domains only
- [ ] Rate limiting configured (optional)
- [ ] WAF rules configured (optional)

### Analytics & Monitoring
- [ ] Google Analytics 4 configured
- [ ] Error tracking (Sentry) configured
- [ ] Uptime monitoring configured
- [ ] Performance monitoring active
- [ ] Alerts configured for critical errors
- [ ] Log aggregation setup (optional)

### Performance Pre-Launch
- [ ] CDN configured (Vercel handles this)
- [ ] Image optimization verified
- [ ] Database indexes created
- [ ] Caching headers configured
- [ ] Minification enabled
- [ ] Code splitting verified
- [ ] Bundle size acceptable

---

## Launch Day

### Final Checks
- [ ] Test backend API directly: `curl https://api.durion.com/api/articles`
- [ ] Test frontend loads: visit production URL
- [ ] Navigate all pages
- [ ] Check mobile on iOS and Android
- [ ] Verify articles display correctly
- [ ] Test article search/filtering
- [ ] Check images load
- [ ] Verify timestamps display correctly
- [ ] Check author information displays
- [ ] Verify section organization

### Go Live
- [ ] Point production domain to backend/frontend
- [ ] Update CMS URL in frontend environment
- [ ] Verify frontend connects to production backend
- [ ] Monitor error logs for 30 minutes
- [ ] Monitor performance metrics
- [ ] Have rollback plan ready if needed
- [ ] Document launch time
- [ ] Notify stakeholders of launch

### Post-Launch (First 24 Hours)
- [ ] Monitor error rates
- [ ] Check performance metrics
- [ ] Verify database backups working
- [ ] Test admin login and article creation
- [ ] Publish first article on production
- [ ] Verify article appears on live site
- [ ] Check all social media links work
- [ ] Monitor traffic and user behavior
- [ ] Document any issues found

---

## Post-Launch (First Week)

### Content
- [ ] Publish daily articles consistently
- [ ] Test scheduled articles work correctly
- [ ] Test breaking news badge functionality
- [ ] Monitor article performance
- [ ] Gather user feedback

### Operations
- [ ] Daily backup verification
- [ ] Error log review
- [ ] Performance metric review
- [ ] User behavior analysis
- [ ] Comment/feedback response (if enabled)

### Optimization
- [ ] Analyze slow pages
- [ ] Optimize images if needed
- [ ] Review Core Web Vitals
- [ ] Check SEO rankings beginning
- [ ] Fix any usability issues found

### Team
- [ ] Train editorial team on CMS
- [ ] Establish publishing schedule
- [ ] Create content style guide (if not done)
- [ ] Set up editorial calendar
- [ ] Document common tasks

---

## Post-Launch (First Month)

### Analytics
- [ ] Review traffic sources
- [ ] Analyze page performance
- [ ] Check conversion goals (subscriptions, etc.)
- [ ] Analyze user behavior (heatmaps optional)
- [ ] Compare against KPIs

### SEO
- [ ] Submit sitemap to Google Search Console
- [ ] Submit to Bing Webmaster Tools
- [ ] Monitor search rankings
- [ ] Check search analytics
- [ ] Find pages needing SEO improvement

### Security
- [ ] Run security audit
- [ ] Check for vulnerabilities
- [ ] Update dependencies if updates available
- [ ] Test backup restoration
- [ ] Review admin access logs

### Infrastructure
- [ ] Monitor server costs
- [ ] Check database performance
- [ ] Monitor API response times
- [ ] Review Vercel analytics
- [ ] Plan capacity for scaling if needed

### Team
- [ ] Collect feedback from editorial team
- [ ] Refine editorial workflow based on feedback
- [ ] Create training documentation
- [ ] Plan content calendar for next month

---

## Ongoing Operations

### Weekly Tasks
- [ ] Review error logs
- [ ] Monitor performance metrics
- [ ] Publish scheduled content
- [ ] Backup verification

### Monthly Tasks
- [ ] Analytics review
- [ ] SEO performance check
- [ ] Dependency updates
- [ ] Infrastructure cost review
- [ ] Team feedback session
- [ ] Plan content for next month

### Quarterly Tasks
- [ ] Major version updates (if any)
- [ ] Security audit
- [ ] Performance optimization
- [ ] Capacity planning
- [ ] Feature roadmap planning
- [ ] Competitive analysis

### Annual Tasks
- [ ] Complete security audit
- [ ] Architecture review
- [ ] Technology stack evaluation
- [ ] Major feature planning
- [ ] Disaster recovery drill
- [ ] Business metrics review

---

## Critical Success Factors

- **Fast page loads:** Monitor Core Web Vitals weekly
- **High uptime:** Set target 99.9% (< 45 min/month downtime)
- **Data integrity:** Test backups monthly
- **Security:** Regular updates and audits
- **User satisfaction:** Monitor feedback and engagement
- **SEO:** Consistent, quality content
- **Team efficiency:** Regular training and process improvement

---

## Launch Status

- [ ] All Development tasks complete
- [ ] All Staging/Production tasks complete
- [ ] All Launch Day tasks complete
- [ ] All First 24 Hours tasks complete

**Estimated Time to Complete Checklist:** 1-2 weeks depending on team size

**Launch Readiness:** [Date when fully ready]

---

## Contact & Support

**During Launch:**
- Primary contact: [Name]
- Backup contact: [Name]
- Escalation: [Management]

**Post-Launch Support:**
- Development issues: [Dev team contact]
- Editorial issues: [Editor contact]
- Infrastructure issues: [Ops contact]

---

**Remember:** A successful launch is not about having everything perfect, but about having a solid foundation and a plan to improve continuously.
