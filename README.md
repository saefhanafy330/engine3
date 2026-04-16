# MAKINA

<div align="center">

![MAKINA Logo](public/favicon.svg)

### Premium Automotive Engine Reference

*A digital museum experience for automotive enthusiasts*

[![Deploy Status](https://img.shields.io/badge/deploy-ready-success?style=for-the-badge)](./DEPLOYMENT.md)
[![Built with React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org/)
[![Powered by Vite](https://img.shields.io/badge/Vite-6.3-646CFF?style=for-the-badge&logo=vite)](https://vitejs.dev/)

[View Demo](#) • [Deploy Now](./QUICKSTART.md) • [Documentation](./DEPLOYMENT.md)

</div>

---

## ✨ Features

🎨 **Cinematic Dark Design**
- Premium #080808 background with #F97316 orange accents
- Vignette effects and atmospheric lighting
- Smooth animations and hover effects

🏎️ **Comprehensive Engine Database**
- Detailed technical specifications
- Interactive 3D-style component views
- Clickable hotspots for engine parts
- Performance ratings and analysis

📊 **Powerful Tools**
- Side-by-side engine comparison
- Searchable technical glossary with A-Z filtering
- Engine family categorization
- Car database with filtering

📱 **Fully Responsive**
- Mobile-first design
- Adaptive layouts for all screen sizes
- Touch-friendly interactions

---

## 🚀 Quick Deploy

### Option 1: One-Click Deploy

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start)
[![Deploy to Vercel](https://vercel.com/button)](https://vercel.com/import)

### Option 2: Manual Deploy

```bash
# Install dependencies
npm install

# Build for production
npm run build

# Preview production build
npx vite preview
```

The `dist/` folder is ready to deploy to any static hosting service!

📖 **Full deployment guide:** [DEPLOYMENT.md](./DEPLOYMENT.md)

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 18.3 | UI framework |
| **TypeScript** | Latest | Type safety |
| **Vite** | 6.3 | Build tool |
| **React Router** | 7.13 | Routing |
| **Tailwind CSS** | 4.1 | Styling |
| **Motion** | 12.23 | Animations |
| **Lucide React** | 0.487 | Icons |

---

## 📂 Project Structure

```
MAKINA/
├── src/
│   ├── app/
│   │   ├── components/       # Reusable UI components
│   │   ├── pages/            # Page components
│   │   │   ├── Homepage.tsx
│   │   │   ├── EngineFamily.tsx
│   │   │   ├── EngineDetail.tsx
│   │   │   ├── Compare.tsx
│   │   │   └── Glossary.tsx
│   │   ├── data/
│   │   │   └── engines.ts    # Engine database
│   │   ├── routes.tsx        # Route configuration
│   │   └── App.tsx           # Root component
│   ├── styles/
│   │   ├── theme.css         # Design tokens
│   │   ├── fonts.css         # Font imports
│   │   └── index.css         # Global styles
│   └── main.tsx              # Entry point
├── public/                   # Static assets
├── dist/                     # Production build (generated)
├── index.html                # HTML template
├── vite.config.ts            # Vite configuration
└── package.json              # Dependencies
```

---

## 🎨 Design System

### Colors

```css
--bg-primary: #080808;        /* Main background */
--orange-accent: #F97316;     /* Primary accent */
--white-primary: #F5F5F5;     /* Primary text */
--white-muted: #A3A3A3;       /* Secondary text */
```

### Typography

- **Display:** Barlow Condensed (Headers, Titles)
- **Technical:** IBM Plex Mono (Specs, Data)
- **Body:** Barlow (UI Elements, Text)

---

## 📄 Pages

### 🏠 Homepage
- Hero section with featured engines
- Engine family categories
- Feature cards for Compare and Glossary tools

### 🔧 Engine Family
- Family overview and history
- Engine list with specifications
- Category filtering

### 🎯 Engine Detail
- Interactive component view with hotspots
- Technical specifications
- Performance ratings
- Compatible cars database
- Part information modals

### ⚖️ Compare
- Side-by-side engine comparison
- Multi-select engine picker
- Detailed specification comparison table

### 📖 Glossary
- A-Z searchable terminology
- Category filtering
- Technical definitions

---

## 🌐 Browser Support

- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Opera 76+

---

## 📦 Available Scripts

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build for production
npm run preview      # Preview production build

# Deployment
npm run deploy       # Deploy to hosting (if configured)
```

---

## 🤝 Contributing

MAKINA is a showcase project. Feel free to fork and customize for your own use!

---

## 📝 License

This project is for demonstration purposes.

---

## 🎯 Deployment Platforms

MAKINA works seamlessly with:

- **Netlify** - Auto-configured via `netlify.toml`
- **Vercel** - Auto-configured via `vercel.json`
- **GitHub Pages** - Workflow included in `.github/workflows/`
- **Cloudflare Pages** - Zero config needed
- **Any static host** - Just upload the `dist/` folder

---

## 🔗 Links

- [Quick Start Guide](./QUICKSTART.md)
- [Deployment Guide](./DEPLOYMENT.md)
- [Vite Documentation](https://vitejs.dev/)
- [React Router Docs](https://reactrouter.com/)

---

<div align="center">

**Built with ❤️ for automotive enthusiasts**

*MAKINA - Where Engineering Meets Art*

</div>
