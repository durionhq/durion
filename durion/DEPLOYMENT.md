# Vercel Deployment Guide

This guide walks through deploying Durion's Next.js frontend to Vercel.

## Prerequisites
- Vercel account (free at vercel.com)
- GitHub account with code pushed
- Backend URL (API endpoint)

## Step 1: Connect GitHub to Vercel

1. Go to https://vercel.com/dashboard
2. Click "Add New..." → "Project"
3. Select "Import Git Repository"
4. Find your Durion repository and click "Import"

## Step 2: Configure Project

On the "Configure Project" screen:

1. **Framework Preset:** Select "Next.js"
2. **Root Directory:** Set to `frontend/`
3. **Build Command:** Keep default `next build`
4. **Output Directory:** Keep default `.next`
5. **Environment Variables:** Add:
   ```
   NEXT_PUBLIC_CMS_URL=https://your-cms-domain.com
   ```

## Step 3: Deploy

Click "Deploy" button. Vercel will:
- Build the project
- Run tests
- Deploy to live URL
- Give you `your-project.vercel.app`

## Step 4: Custom Domain (Optional)

1. Go to project settings
2. Click "Domains"
3. Add your custom domain (durion.com)
4. Update DNS records as shown
5. Enable SSL (automatic)

## Environment Variables

In Vercel Dashboard > Settings > Environment Variables:

```
NEXT_PUBLIC_CMS_URL
  Production: https://cms.durion.com
  Preview: https://cms-staging.durion.com
  Development: http://localhost:3000
```

## Monitoring

After deployment:
- Check deployment logs for errors
- Visit your live URL
- Test article pages and sections
- Verify images load
- Check Core Web Vitals in Analytics

## Auto-Deploy on Push

Vercel automatically:
- Rebuilds on every push to main branch
- Creates preview deployments for pull requests
- Builds production on merge

## Rollback

If deployment has issues:
1. Go to Deployments tab
2. Click previous working deployment
3. Click "Promote to Production"

## Environment-Specific Configuration

For Preview (staging) vs Production:
1. Use environment variable overrides
2. Deploy to staging branch separately
3. Test before merging to main

## Troubleshooting

### Images not loading in production
- Check `NEXT_PUBLIC_CMS_URL` is correct
- Ensure backend CORS allows Vercel domain
- Verify images exist in CMS

### API calls failing
- Check environment variables
- Test API directly: `curl https://your-cms-domain/api/articles`
- Check backend logs

### Build failing
- Check build logs in Vercel dashboard
- Ensure all dependencies installed
- Verify TypeScript types correct

## Performance Monitoring

Vercel provides:
- **Analytics:** Page views, performance
- **Web Vitals:** CLS, FID, LCP metrics
- **Function Monitoring:** API response times

Monitor these to optimize:
- Image sizes
- Code splitting
- Caching strategies

## Next Steps

- Set up GitHub status checks
- Configure preview deployments
- Set up error tracking (Sentry)
- Monitor performance metrics
