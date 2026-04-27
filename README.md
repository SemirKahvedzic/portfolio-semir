# Semir Kahvedzic — Portfolio

A modern, feature-rich portfolio website built for a QA Engineer, showcasing professional experience, projects, and an in-depth technical blog. Built with React, TypeScript, and Vite.

## Tech Stack

| Category | Technology |
|---|---|
| Framework | React 18 + TypeScript |
| Build Tool | Vite 5 (SWC compiler) |
| Styling | Tailwind CSS + shadcn/ui |
| Routing | React Router DOM 6 |
| Data Fetching | TanStack Query |
| Forms | React Hook Form + Zod |
| Charts | Recharts |
| Icons | Lucide React |
| Theming | next-themes (dark/light mode) |

## Features

- **Aurora Background** — Animated gradient with dot grid and noise texture
- **Custom Cursor** — Animated cursor ring on desktop
- **Scroll Progress Bar** — Visual page scroll indicator
- **Dark / Light Mode** — System-aware theme toggle
- **Audio Guide** — Per-page audio narration across 16 routes
- **Background Music** — Ambient player with fade-in/fade-out via Web Audio API
- **16 Blog Posts** — In-depth QA and engineering articles
- **SEO Optimized** — React Helmet, OG images, sitemap.xml, robots.txt
- **GDPR Compliant** — Google Consent Mode V2 + cookie manager
- **Code Splitting** — Lazy-loaded routes and vendor chunks for fast load times
- **Responsive** — Mobile-first design with proper touch targets

## Pages

| Route | Description |
|---|---|
| `/` | Home — Hero, Projects, Skills, Experience, Contact |
| `/blog` | Blog listing with all articles |
| `/qa-testing-sarajevo` | QA Testing services page |
| `/qa-engineer-sarajevo` | About / Background page |
| `/privacy-policy` | Privacy Policy |
| `/cookie-policy` | Cookie Policy |

## Getting Started

```bash
# Install dependencies
npm install

# Start development server (http://localhost:8080)
npm run dev

# Production build
npm run build

# Preview production build locally
npm run preview

# Lint
npm run lint
```

## Project Structure

```
src/
├── components/         # Feature components (Navbar, Footer, AudioGuide, etc.)
│   └── ui/             # 49 shadcn/ui primitives
├── pages/              # Top-level route pages
│   └── blog/           # Individual blog post pages (16 articles)
├── App.tsx             # Router with lazy-loaded routes
└── index.css           # Global styles and design tokens

public/
├── sitemap.xml
├── robots.txt
├── og-image.png
└── ...                 # Fonts, audio, images
```

## Design System

The site uses a custom **"Midnight Glass"** theme built on top of Tailwind CSS:

- **Background:** Near-black `#09090E`
- **Primary:** Violet `#8B5CF6`
- **Secondary:** Cyan `#06B6D4`
- **Accent:** Amber `#F59E0B`
- **Tertiary:** Pink `#E87BA8`

Custom animations include fade-up, slide-in, bounce-in, float, glow-pulse, and more.

## Image Optimization

Run the included compression script to optimize images for production:

```bash
node scripts/compress-images.mjs
```

## License

All rights reserved. © Semir Kahvedzic
