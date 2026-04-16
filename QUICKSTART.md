# MAKINA - Quick Start Guide

## 🚀 Deploy in 3 Steps

### Step 1: Build the Project
```bash
npm install
npm run build
```

### Step 2: Choose Your Platform

#### Option A: Netlify (Easiest)
1. Drag and drop the `dist` folder to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Done! Your site is live.

#### Option B: Vercel
```bash
npm install -g vercel
vercel --prod
```

#### Option C: Any Static Host
Upload the `dist` folder contents to your hosting provider.

---

## 📦 What's Included

Your build includes:
- ✅ Fully optimized production bundle
- ✅ Code splitting for faster loads
- ✅ All routes configured
- ✅ Mobile responsive
- ✅ SEO meta tags
- ✅ Browser caching headers

---

## 🌐 Test Locally

After building:
```bash
npx vite preview
```

Open http://localhost:4173 to preview your production build.

---

## 📋 Pre-Deployment Checklist

- [x] All dependencies installed
- [x] Build runs successfully
- [x] Routes work correctly (React Router configured)
- [x] Fonts load properly (Google Fonts)
- [x] Orange accent theme (#F97316) applied
- [x] Dark background (#080808) set
- [x] Mobile responsive

---

## 🔧 Troubleshooting

**Build error?**
```bash
rm -rf node_modules dist
npm install
npm run build
```

**Routes not working after deploy?**
- Netlify/Vercel: Already configured via netlify.toml/vercel.json
- Other hosts: Add a redirect rule from `/*` to `/index.html`

**Missing fonts?**
- Check that fonts.css is importing from Google Fonts
- Verify internet connection during build

---

## 📚 Full Documentation

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed platform-specific instructions.

---

**Ready to deploy? Run `npm run build` now! 🏁**
