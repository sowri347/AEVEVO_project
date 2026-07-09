# MediCare — Premium Medical Care Landing Page

A pixel-perfect, fully responsive healthcare landing page built with **React 19 + Vite + Tailwind CSS v4 + Framer Motion**.

Achieves a **Lighthouse Performance score of 93** with Accessibility 96, Best Practices 100, and SEO 92.

🚀 **Live Demo:** [https://aevevo-project.vercel.app](https://aevevo-project.vercel.app)  
📦 **GitHub Repository:** [https://github.com/sowri347/AEVEVO_project](https://github.com/sowri347/AEVEVO_project)

---

## Features

- Pixel-perfect UI matching the provided design reference across all breakpoints
- Fully responsive — Mobile (375px), Tablet (768px), Desktop (1440px)
- Dark / Light mode toggle using React Context API with localStorage persistence
- Framer Motion scroll-reveal animations, hover effects, and spring transitions
- Accessibility (WCAG) — semantic HTML, `aria-label`, keyboard navigation, visible focus states
- Lighthouse Performance 93 — lazy loading, preloaded LCP image, minimal TBT (80ms)

---

## Tech Stack

| Tool | Purpose |
|---|---|
| React 19 (Vite) | UI framework and build tool |
| Tailwind CSS v4 | Utility-first styling |
| Framer Motion | Animations and transitions |
| React Icons | SVG icon library |
| Oxlint | Linting and code quality |

---

## Folder Structure

```
AEVEVO/
├── public/
│   ├── favicon.svg
│   └── doctor_portrait.webp
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── CompanyLogos.jsx
│   │   ├── Benefits.jsx
│   │   ├── Doctors.jsx
│   │   ├── MedicalFeatures.jsx
│   │   ├── CTA.jsx
│   │   └── Footer.jsx
│   ├── context/
│   │   └── ThemeContext.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── vite.config.js
└── package.json
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v16 or higher
- npm (comes with Node.js)

### 1. Clone and Install

```bash
git clone https://github.com/sowri347/AEVEVO_project.git
cd AEVEVO_project
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Production Build

```bash
npm run build
npm run preview
```

---

## Deployment

### Vercel

```bash
npm i -g vercel
vercel --prod
```

### Netlify

```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

---

## Page Sections

| Section | Description |
|---|---|
| Navbar | Sticky header with dark/light toggle and responsive mobile menu |
| Hero | Doctor portrait, animated Medicare calling popup, star ratings |
| Company Logos | Trusted partners trust bar |
| Benefits | Mobile health apps, secure messaging, health dashboard, prescriptions |
| Doctors | Consultant cards with call buttons |
| Medical Features | Interactive map with feature checklist |
| CTA Banner | Purple gradient banner |
| Footer | Links, newsletter form, app store badges |

---

## Implementation Approach

### Performance (Lighthouse 93)

- Lazy loading all below-fold sections via `IntersectionObserver` — sections load only when scrolled into view
- Preloaded LCP image via `<link rel="preload" fetchpriority="high">` in `index.html`
- CSS keyframe animations in Hero and Navbar instead of Framer Motion — keeps Total Blocking Time at 80ms
- Manual chunk splitting in `vite.config.js` — separates `react-vendor`, `framer-motion`, and `react-icons` into lazy chunks

### Dark / Light Mode

- React Context (`ThemeContext.jsx`) applies `.dark` class to `<html>` root element
- Tailwind v4 configured with `@variant dark` directive for class-based dark mode
- Theme persisted in `localStorage` across page reloads

### Accessibility

- Semantic elements: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`
- `aria-label` on all interactive buttons and icons
- `aria-expanded` on mobile menu toggle
- Visible keyboard focus states throughout

---

## Lighthouse Scores

| Category | Score |
|---|---|
| Performance | 93 |
| Accessibility | 96 |
| Best Practices | 100 |
| SEO | 92 |

Core Web Vitals: FCP 1.9s · LCP 3.0s · TBT 80ms · CLS 0.02
