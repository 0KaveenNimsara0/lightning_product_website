# NOCTRA — Sculptural Lighting Brand Website

[![Live Demo](https://img.shields.io/badge/Demo-Live%20Website-DDBA87?style=for-the-badge&logo=github&logoColor=101110)](https://0kaveennimsara0.github.io/lightning_product_website/)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![React 19](https://img.shields.io/badge/React-19-61dafb.svg?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF.svg?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC.svg?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6.svg?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

> **NOCTRA** is an open-source, art-directed concept website for a luxury architectural lighting brand. Designed for quiet, thoughtfully considered spaces, it pairs oversized display typography, brutalist bronze and stone materiality, warm 2400K illumination, and deliberate negative space.
>
> 🔗 **Live URL**: [https://0kaveennimsara0.github.io/lightning_product_website/](https://0kaveennimsara0.github.io/lightning_product_website/)

---

## Brand Identity & Art Direction

- **Brand**: NOCTRA
- **Concept**: Sculptural lighting for quiet, thoughtfully designed spaces.
- **Design Tokens**:
  - `Background`: `#101110` (Deep obsidian charcoal)
  - `Surface Raised`: `#1B1D1B` & `#161816`
  - `Primary Text`: `#F3EDE2` (Warm alabaster)
  - `Secondary Text`: `#B7B3AB` (Smoked parchment)
  - `Warm Accent`: `#DDBA87` (Aged warm brass & 2400K amber glow)
  - `Hairline Borders`: `rgba(243, 237, 226, 0.08)`
- **Typography**: 
  - Display: **Syne** (Oversized, light-weight, sculptural brutalism)
  - Brand Accent: **Cinzel**
  - Body & Microcopy: **Plus Jakarta Sans** & System Monospace

---

## Tech Stack & Architecture

- **Core**: React 19, Vite 6, TypeScript
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`) with custom brutalist tokens
- **Routing**: React Router v7 (`react-router-dom`) with client-side history, route title management, and scroll restoration
- **Icons**: Lucide React
- **Motion**: Framer Motion (subtle opacity and scale reveals without scroll-hijacking)
- **State Management**: React Context (`BagContext`) with safe `localStorage` hydration and error handling
- **Zero Backend / Zero API Keys Required**: 100% client-side, self-contained local typed dataset

---

## Features

### 1. Art-Directed Asymmetrical Hero
- **Full-Viewport Dark Composition**: Deep charcoal canvas with a warm radial ambient glow behind the fixture.
- **Oversized Typographic Stacking**: Large warm headline fragments (*“Light, made”* and *“personal.”*) layered behind the product in the z-hierarchy without blocking product contours.
- **Asymmetrical Editorial Microcopy**: Negative space layout highlighting the Monolith series and studio origin (Kyoto & Oslo).
- **Interactive Engineering Callouts**: Two pulse-pin markers on the fixture (*Mouth-Blown Diffuser* and *Cast Bronze Monolith*) revealing technical popovers.
- **Reactive Finish Selector**: Live finish switching between *Smoked Obsidian Bronze*, *Raw Brass & Travertine*, and *Verdigris Aged Patina* with matching high-resolution renders.
- **Exploration CTA**: Prominent circular *“Explore Lamp”* button with quick-add actions and edition pricing.
- **Mobile Recomposition**: Stacked layout ensuring clean contrast, zero clipping, and no horizontal scroll on small screens.

### 2. Homepage Editorial Flow
- **Brand Manifesto**: Generous negative space presenting NOCTRA's design philosophy on sensory downshifting and eliminating clinical glare.
- **Varied Scale Curated Editions**: Asymmetric architectural grid spotlighting the wide **MONOLITH Linear Pendant** and the intimate **LUNA Eclipse Sconce**.
- **Craftsmanship & Materiality**: Extreme macro photography (0.4mm seam tolerance) with technical casting benchmarks (Ra 98+ CRI, 100% solid casting, 0 exterior screws).
- **Atmospheric Context Photography**: Full-bleed dusk photograph of an architectural residence in Hakone showing the luminaire in situ.
- **Interactive FAQ Accordion**: Expandable answers addressing optical temperatures, unlacquered living patina aging, architectural dimming (0-10V / DALI), and project concept status.
- **Brutalist Footer**: Studio notes, quick navigation, and transparent non-commercial concept disclosure.

### 3. Collection Catalog (`/collection`)
- Category filtering (*All Objects*, *Table Lamps*, *Floor Lamps*, *Pendants*, *Wall Sconces*).
- Sorting by *Featured Editions*, *Price: Low to High*, *Price: High to Low*, and *Name (A-Z)*.
- Live finish swatches, instant quick-add, and empty state handling.

### 4. Product Detail (`/product/:slug`)
- Multi-angle gallery with interactive thumbnails synchronized with finish options.
- Dynamic finish picker that updates imagery and tactile material notes.
- Stepper quantity controls and instant price updates.
- Tabbed technical documentation: *Description & Materials*, *Optics & Tech*, and *Dimensions & Mass*.
- Parallel works in bronze recommendations.

### 5. Shopping Bag Drawer & Order Preview
- Slide-out drawer with backdrop blur, count badge in navbar, and full keyboard accessibility.
- Increment, decrement, and item removal with live subtotal updates.
- Local persistence via `localStorage` with safe error recovery.
- **“Preview Order” Dialog**: Provides an itemized manifest explaining that this is an open-source concept showcase and no financial charges occur.

### 6. 404 Experience (`/404`)
- Brand-aligned *“Void of Illumination”* page directing users back to the sanctuary or collection.

---

## Directory Structure

```text
├── public/
│   ├── _redirects               # Netlify SPA routing fallback
│   ├── favicon.svg              # Custom NOCTRA bronze column & orb favicon
│   └── images/                  # High-resolution local luminaire renders & photography
├── src/
│   ├── components/
│   │   ├── BagDrawer.tsx        # Shopping bag drawer with Order Preview modal
│   │   ├── Footer.tsx           # Minimal brand footer with emblem
│   │   ├── Navbar.tsx           # Header navigation with brand emblem & bag badge
│   │   └── ScrollToTop.tsx      # Route title updater & scroll restoration
│   ├── context/
│   │   └── BagContext.tsx       # Shopping bag state and localStorage synchronization
│   ├── data/
│   │   └── products.ts          # Local typed luminaire specifications & copy
│   ├── pages/
│   │   ├── CollectionPage.tsx   # Catalog grid with filtering and sorting
│   │   ├── HomePage.tsx         # Art-directed hero & editorial storytelling
│   │   ├── NotFoundPage.tsx     # 404 Void of Illumination screen
│   │   └── ProductDetailPage.tsx# Gallery, finish picker, and tabbed specifications
│   ├── App.tsx                  # Root router and layout container
│   ├── index.css                # Tailwind v4 styles, custom tokens, and radial glows
│   └── main.tsx                 # React application entry point
├── CONTRIBUTING.md              # Open-source contribution guidelines
├── LICENSE                      # Full MIT License with third-party asset licenses
├── package.json
├── tailwind.config.js / vite.config.ts
├── vercel.json                  # Vercel SPA routing rewrite rules
└── README.md
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18.0.0 or higher recommended)
- [npm](https://www.npmjs.com/) (v9.0.0 or higher)

### Installation & Local Run

```bash
# 1. Clone the repository
git clone https://github.com/your-username/premium-lighting-product-website.git

# 2. Enter project directory
cd "premium-lighting-product-website"

# 3. Install dependencies
npm install

# 4. Start local development server
npm run dev
```

Open `http://localhost:5173/` in your browser.

### Production Build

```bash
npm run build
```

This compiles TypeScript and outputs optimized static bundles to `dist/`.

To test the production build locally:
```bash
npm run preview
```

---

## Static Host Deployment

Because this application uses HTML5 client-side history routing via React Router, all sub-routes (`/collection`, `/product/kora-table-lamp`, etc.) must route to `index.html`.

### Vercel
Configuration is included in [`vercel.json`](vercel.json):
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

### Netlify
Configuration is included in [`public/_redirects`](public/_redirects):
```text
/*    /index.html   200
```

### GitHub Pages
Deploy using `gh-pages` with a SPA fallback script or by switching to `HashRouter` in `src/App.tsx`.

---

## Open-Source License & Attributions

This project is open-source software licensed under the **[MIT License](LICENSE)**.

### Third-Party Fonts & Assets
- **Fonts**:
  - *Syne* by Lucas Le Bihan (SIL Open Font License 1.1)
  - *Cinzel* by Natanael Gama (SIL Open Font License 1.1)
  - *Plus Jakarta Sans* by Tokotype (SIL Open Font License 1.1)
- **Icons**:
  - [Lucide Icons](https://lucide.dev/) (ISC License)
- **Imagery**:
  - Original architectural lighting renders and contextual scene photography created specifically for this project and dedicated under **Creative Commons CC0 1.0 Universal (Public Domain)**. All images are bundled locally in `public/images/`.
- **Fictional Brand Notice**:
  - NOCTRA is a fictitious luxury lighting brand concept designed as a frontend art direction and e-commerce design showcase. No commercial retail transactions take place.