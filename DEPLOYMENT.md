# MAKINA - Deployment Guide

## 🚀 Quick Deploy

MAKINA is ready to deploy to any static hosting service. Choose your preferred platform:

---

## Option 1: Netlify (Recommended)

### One-Click Deploy
1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect your GitHub repository
5. Use these settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Node version**: 18 or higher

### Manual Deploy
```bash
# Build the project
npm run build

# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

---

## Option 2: Vercel

### One-Click Deploy
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your repository
5. Vercel auto-detects Vite settings - just click Deploy!

### CLI Deploy
```bash
# Build the project
npm run build

# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

---

## Option 3: GitHub Pages

1. Add this to your `vite.config.ts`:
```typescript
export default defineConfig({
  base: '/your-repo-name/',
  // ... rest of config
})
```

2. Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: 18
          
      - name: Install dependencies
        run: npm install
        
      - name: Build
        run: npm run build
        
      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

3. Enable GitHub Pages in repository settings (source: gh-pages branch)

---

## Option 4: Cloudflare Pages

1. Push code to GitHub
2. Go to [pages.cloudflare.com](https://pages.cloudflare.com)
3. Create new project
4. Connect repository
5. Build settings:
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Node version**: 18

---

## Local Build & Preview

```bash
# Install dependencies
npm install

# Build for production
npm run build

# Preview production build locally
npx vite preview
```

The built files will be in the `dist/` folder.

---

## Environment Configuration

MAKINA is a fully client-side application with no backend dependencies or environment variables needed.

### Custom Domain Setup

After deployment, you can add a custom domain through your hosting provider's dashboard:

- **Netlify**: Site settings → Domain management
- **Vercel**: Project settings → Domains
- **Cloudflare Pages**: Custom domains tab
- **GitHub Pages**: Repository settings → Pages → Custom domain

---

## Performance Optimizations

The build is already optimized with:
- ✅ Code splitting
- ✅ Tree shaking
- ✅ Minification
- ✅ Asset optimization
- ✅ Lazy loading for routes

### Additional Recommendations:

1. **Enable CDN** (automatic on Netlify, Vercel, Cloudflare)
2. **Enable HTTPS** (automatic on all platforms)
3. **Configure caching headers** for static assets
4. **Enable Brotli/Gzip compression** (automatic on most platforms)

---

## Browser Support

MAKINA supports all modern browsers:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Opera 76+

---

## Troubleshooting

### Build fails with memory error
```bash
NODE_OPTIONS=--max-old-space-size=4096 npm run build
```

### Routes not working on deployed site
Add a `_redirects` file for Netlify or `vercel.json` for Vercel:

**Netlify** - Create `/public/_redirects`:
```
/*    /index.html   200
```

**Vercel** - Create `vercel.json`:
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

---

## Post-Deployment Checklist

- [ ] Test all routes (homepage, engine families, details, compare, glossary)
- [ ] Check mobile responsiveness
- [ ] Verify interactive hotspots work
- [ ] Test navigation and breadcrumbs
- [ ] Confirm all fonts load correctly
- [ ] Check orange accent colors and dark theme
- [ ] Verify animations and hover effects

---

## Need Help?

MAKINA is built with:
- **React** 18.3
- **Vite** 6.3
- **React Router** 7.13
- **Tailwind CSS** 4.1
- **Motion** (Framer Motion) 12.23

For hosting support, refer to your platform's documentation.

**Enjoy your MAKINA deployment! 🏁**
