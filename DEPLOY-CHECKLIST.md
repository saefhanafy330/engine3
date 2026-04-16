# 🚀 MAKINA Deployment Checklist

Use this checklist before deploying MAKINA to production.

---

## Pre-Build Checklist

- [ ] All dependencies installed (`npm install`)
- [ ] No build errors or warnings
- [ ] Fonts loading correctly (Barlow, Barlow Condensed, IBM Plex Mono)
- [ ] Theme colors applied (#080808 background, #F97316 orange)
- [ ] Images and assets optimized

---

## Build Process

```bash
# Clean previous build
rm -rf dist

# Install dependencies
npm install

# Run production build
npm run build

# Test production build locally
npx vite preview
```

- [ ] Build completes successfully
- [ ] No console errors in preview
- [ ] All routes accessible (/, /compare, /glossary, /engines/*)
- [ ] Mobile responsiveness works

---

## Functionality Testing

### Navigation
- [ ] Homepage loads
- [ ] Engine family pages work
- [ ] Engine detail pages load
- [ ] Compare tool functional
- [ ] Glossary search works
- [ ] Back buttons work
- [ ] Breadcrumbs functional

### Interactive Features
- [ ] Interactive hotspots clickable
- [ ] Part detail modals open/close
- [ ] Engine comparison works
- [ ] Filter buttons functional
- [ ] Hover effects active
- [ ] Animations smooth

### Performance
- [ ] Page load time < 3 seconds
- [ ] No layout shifts
- [ ] Images load properly
- [ ] Smooth scrolling
- [ ] No memory leaks

---

## SEO & Meta Tags

- [ ] Page titles correct
- [ ] Meta descriptions set
- [ ] Open Graph tags present
- [ ] Twitter card tags present
- [ ] Favicon displays
- [ ] robots.txt accessible
- [ ] sitemap.xml accessible

---

## Platform-Specific Setup

### Netlify
- [ ] `netlify.toml` configured
- [ ] `public/_redirects` file present
- [ ] Build command: `npm run build`
- [ ] Publish directory: `dist`

### Vercel
- [ ] `vercel.json` configured
- [ ] Auto-detect settings accepted
- [ ] Environment variables set (if any)

### GitHub Pages
- [ ] `.github/workflows/deploy.yml` present
- [ ] GitHub Actions enabled
- [ ] Pages settings configured

---

## Post-Deployment Verification

### Live Site Testing
- [ ] Site accessible at production URL
- [ ] SSL certificate active (HTTPS)
- [ ] All routes work (no 404s)
- [ ] Forms/interactions functional
- [ ] Mobile device testing
- [ ] Cross-browser testing

### Performance Metrics
- [ ] Lighthouse score > 90
- [ ] First Contentful Paint < 1.5s
- [ ] Largest Contentful Paint < 2.5s
- [ ] Cumulative Layout Shift < 0.1
- [ ] Time to Interactive < 3.5s

---

## Browser Testing

Test on these browsers:
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari (iOS)
- [ ] Chrome Mobile (Android)

---

## Security

- [ ] No API keys exposed in client code
- [ ] HTTPS enabled
- [ ] Security headers configured
- [ ] Dependencies up to date (no vulnerabilities)

---

## Documentation

- [ ] README.md updated
- [ ] DEPLOYMENT.md accurate
- [ ] Environment variables documented
- [ ] Known issues documented

---

## Final Steps

1. Tag release version in git
2. Update CHANGELOG (if applicable)
3. Notify stakeholders
4. Monitor for errors in first 24 hours
5. Set up monitoring/analytics (optional)

---

## Quick Deploy Commands

### Netlify
```bash
npm run build
netlify deploy --prod --dir=dist
```

### Vercel
```bash
npm run build
vercel --prod
```

### Manual Upload
```bash
npm run build
# Upload dist/ folder contents to your host
```

---

## Rollback Plan

If issues occur:

1. Keep previous deployment active
2. Fix issues locally
3. Test thoroughly
4. Redeploy when ready

Most platforms allow instant rollback to previous deployment.

---

## Support Resources

- [Netlify Docs](https://docs.netlify.com/)
- [Vercel Docs](https://vercel.com/docs)
- [Vite Deployment](https://vitejs.dev/guide/static-deploy.html)
- [React Router Deployment](https://reactrouter.com/en/main/start/tutorial#deploying)

---

**✅ All checks passed? You're ready to deploy MAKINA! 🏁**
