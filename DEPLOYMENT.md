# Deployment Guide - Vercel

This guide covers deploying the HealthForm AI Parser to Vercel.

## Prerequisites

1. GitHub account
2. Vercel account (sign up at https://vercel.com)
3. Anthropic API key

## Deployment Steps

### 1. Push to GitHub

First, initialize git and push your code to GitHub:

```bash
cd healthform-parser

# Initialize git repository (if not already done)
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: HealthForm AI Parser"

# Create a new repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/healthform-parser.git
git branch -M main
git push -u origin main
```

### 2. Import to Vercel

1. Go to https://vercel.com
2. Click "Add New Project"
3. Import your GitHub repository
4. Vercel will auto-detect Next.js

### 3. Configure Environment Variables

In the Vercel project settings, add your environment variable:

1. Go to Project Settings > Environment Variables
2. Add the following variable:
   - **Name**: `ANTHROPIC_API_KEY`
   - **Value**: Your Anthropic API key (starts with `sk-ant-`)
   - **Environment**: Production, Preview, Development (check all)

### 4. Deploy

Click "Deploy" and Vercel will:
1. Install dependencies
2. Build the application
3. Deploy to production
4. Provide you with a URL (e.g., `healthform-parser.vercel.app`)

### 5. Verify Deployment

1. Visit your deployment URL
2. Upload a test medical form
3. Verify parsing works correctly
4. Test all features

## Custom Domain (Optional)

To use a custom domain:

1. Go to Project Settings > Domains
2. Add your domain
3. Follow DNS configuration instructions
4. Wait for DNS propagation (can take up to 24 hours)

## Environment-Specific Configuration

### Production
- Uses production environment variables
- Optimized build
- CDN-enabled assets
- Error tracking recommended (Sentry, etc.)

### Preview
- Generated for each pull request
- Uses preview environment variables
- Useful for testing before merging

### Development
- Not typically deployed
- Run locally with `npm run dev`

## Monitoring & Analytics

### Vercel Analytics

Enable in Vercel dashboard:
1. Go to Analytics tab
2. Enable Web Analytics
3. View real-time performance metrics

### Recommended Additions

1. **Error Tracking**: Sentry
   ```bash
   npm install @sentry/nextjs
   ```

2. **Uptime Monitoring**: UptimeRobot or Vercel's built-in monitoring

3. **API Monitoring**: Track Claude API usage in Anthropic console

## Performance Optimization

The application is already optimized for Vercel:

- Static page generation where possible
- API routes with edge runtime compatibility
- Optimized images and assets
- Minimal bundle size

### Build Configuration

Current `next.config.mjs`:
```javascript
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    serverActions: {
      bodySizeLimit: '5mb',
    },
  },
};
```

## Security Considerations

1. **Environment Variables**: Never commit `.env.local`
2. **API Keys**: Stored securely in Vercel
3. **HTTPS**: Automatic with Vercel
4. **Input Validation**: Implemented on client and server
5. **Rate Limiting**: Consider adding for production

## Troubleshooting

### Build Failures

**Issue**: Build fails on Vercel

**Solution**:
1. Check build logs in Vercel dashboard
2. Verify all dependencies in package.json
3. Ensure TypeScript errors are resolved locally first
4. Run `npm run build` locally to replicate

### API Key Issues

**Issue**: "Configuration Error" in production

**Solution**:
1. Verify `ANTHROPIC_API_KEY` is set in Vercel
2. Check spelling and format
3. Ensure no extra spaces
4. Redeploy after adding environment variable

### Performance Issues

**Issue**: Slow page loads

**Solution**:
1. Check Vercel Analytics
2. Review Core Web Vitals
3. Optimize images if added
4. Consider adding CDN for static assets

### API Timeouts

**Issue**: Claude API calls timing out

**Solution**:
1. Check Anthropic API status
2. Verify API key has sufficient credits
3. Review request size (keep under 4.5MB)
4. Implement longer timeout if needed

## Scaling Considerations

As your application grows:

1. **API Rate Limits**: Monitor Anthropic usage
2. **Vercel Limits**:
   - Free tier: 100GB bandwidth/month
   - Function execution: 100GB-hours/month
   - Consider Pro plan for production

3. **Database**: If adding user accounts, consider:
   - Vercel Postgres
   - PlanetScale
   - Supabase

4. **Caching**: Implement for repeated requests
5. **Queue System**: For high-volume processing

## Continuous Deployment

Vercel automatically deploys:
- **Production**: When you push to `main` branch
- **Preview**: When you open a pull request
- **Rollback**: Instant rollback to previous deployment

### Recommended Workflow

1. Develop in feature branch
2. Create pull request
3. Review preview deployment
4. Merge to main
5. Automatic production deployment

## Cost Estimation

### Vercel Pricing
- **Hobby (Free)**: Perfect for demo/testing
- **Pro ($20/mo)**: Recommended for production
- **Enterprise**: For high-scale deployments

### Anthropic Pricing
- **Claude API**: Pay-per-use
- **Approximate**: $3-5 per 1M input tokens
- Monitor usage in Anthropic console

## Support & Resources

- **Vercel Docs**: https://vercel.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Anthropic Docs**: https://docs.anthropic.com
- **GitHub Issues**: For application-specific problems

## Deployment Checklist

Before deploying to production:

- [ ] All tests passing locally
- [ ] Build succeeds locally
- [ ] Environment variables documented
- [ ] README.md updated
- [ ] Security review complete
- [ ] Performance tested
- [ ] Error handling verified
- [ ] Mobile responsiveness checked
- [ ] Anthropic API key valid
- [ ] GitHub repository created
- [ ] Vercel project configured
- [ ] Environment variables set
- [ ] Custom domain configured (optional)
- [ ] Analytics enabled
- [ ] Error tracking setup (recommended)
- [ ] Monitoring configured

## Post-Deployment

After successful deployment:

1. **Test Production**
   - Upload various medical forms
   - Verify all features work
   - Check mobile responsiveness
   - Test error scenarios

2. **Monitor**
   - Check Vercel Analytics
   - Monitor API usage
   - Watch for errors
   - Track performance

3. **Iterate**
   - Gather user feedback
   - Fix bugs
   - Add features
   - Optimize performance

## Quick Deploy Command

For quick updates:

```bash
git add .
git commit -m "Description of changes"
git push origin main
```

Vercel will automatically deploy within 1-2 minutes.

---

**Your application is now live and ready for Helpcare AI!**
