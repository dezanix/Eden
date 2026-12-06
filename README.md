<div align="center">

<h1>🌿 EDEN — Botanical Arcade &amp; Global Flora Archive</h1>

<h2>✨ DEVELOPED BY MAHEDI HASAN FAHIM ✨</h2>

<p>
  <strong>An interactive botanical sanctuary combining a custom HTML5 Canvas Plants vs. Zombies game, a 480,000+ species flora encyclopedia with visual photo search, real-time atmospheric weather, and procedural ASMR soundscapes.</strong>
</p>

<p>
  <img src="https://img.shields.io/badge/Developer-Mahedi%20Hasan%20Fahim-10b981?style=for-the-badge" alt="Developed by Mahedi Hasan Fahim" />
  <img src="https://img.shields.io/badge/React-19-20232a?style=for-the-badge&logo=react" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5.8-3178c6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4.1-38bdf8?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Vite-7-646cff?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 7" />
</p>

</div>

---

## 🌟 About the Project

**EDEN** is a full-stack web experience crafted around nature, play, and botanical discovery. From an interactive 149-frame scroll-animated forest gate on the landing page to an instant-play tower-defense arcade and an earth-scale botanical library, every interaction is tuned for visual polish and smooth performance across both Node.js servers and static edge hosting (such as Cloudflare Workers / Pages).

---

## 🚀 Key Features

### 🎮 Botanical Arcade — Plants vs. Zombies (`/games` & `/games/plants-vs-zombies`)
- **Custom HTML5 Canvas & Web Audio Engine:** Original 60fps browser-native game loop with procedural sound effects and responsive fullscreen support.
- **5 Lanes & 11 Playable Defenders:** Sunflower, Twin Sunflower, Peashooter, Wall-nut, Potato Mine, Fire Pea, Snow Pea, Jalapeno, Cherry Bomb, Repeater, and Melon-pult.
- **6 Instant-Play Stages + Free Endless Survival:** Open progression with zero login or save barriers—jump straight into Morning Lawn through Overlord Boss battles and Endless mode.

### 📚 Global Botanical Encyclopedia (`/collection` & `/collection/:plantId`)
- **480,000+ Accepted Flora Records:** Combines detailed curated botanical monographs with live taxonomic records from **GBIF** and **iNaturalist**.
- **Search by Photo (AI Visual Search):** Upload or drag-and-drop a plant photograph to match botanical traits using CLIP ViT-B/32 embeddings (`@huggingface/transformers`) on the backend or visual color/texture analysis in browser mode.
- **Fast Media Delivery & Caching:** Server-side `sharp` WebP/AVIF resizing and caching on Node.js, plus automatic resized Wikimedia/iNaturalist thumbnail optimization, preconnected image origins, and instant Back-navigation scroll/page caching on static deployments.
- **Rich Species Dossiers:** Taxonomy, habitat, growing guides, pH/sun/water meters, safety & toxicity profiles, high-resolution specimen lightbox, and persistent bookmarks.

### 🌦️ Live Atmosphere & Procedural ASMR Studio
- **Dynamic Canvas Weather Modes:** Switch globally between **Clear** (serene forest fireflies), **Rain** (falling drops & shoreline ripples), **Sunshine** (soft-focus golden sunbeams, bokeh flares & pollen drift), **Mist** (rolling woodland fog), and **Snow** (gentle snowfall & frost).
- **Real-Time Web Audio Soundscapes:** Toggle layered **Rain**, **Wind**, **Birdsong**, and **Water Drop** synthesis alongside **Dark Forest** and **Light Parchment** themes.

### ✨ Bespoke Motion & Custom Botanical UI
- **149-Frame Scroll Portal:** Pre-decoded WebP sequence (`HeroScrollBackdrop`) paired with smooth wheel glide damping before typography reveal.
- **Viewport Bloom Reveals:** Custom `gentle-bloom` CSS keyframe animations triggered via `IntersectionObserver` with full `prefers-reduced-motion` accessibility support.
- **Authentic Tree-Twig Cursor:** Custom pointer sculpted like a weathered woodland twig with bark fissures, petiole-attached leaves, hover halo feedback, and botanical click trails.

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, TypeScript 5.8, Vite 7, Tailwind CSS 4, React Router DOM 7, Framer Motion 12, Zustand 5, Lucide React |
| **Backend** | Express 5, `tsx`, Sharp (WebP/AVIF image pipeline), Zod 4 |
| **Visual Search** | `@huggingface/transformers` (CLIP ViT-B/32) + color/texture visual feature matching |
| **External Data** | iNaturalist API & CDN, GBIF Backbone Taxonomy API, Wikimedia Commons |
| **Testing & Quality** | Vitest 5, Supertest, ESLint |

---

## 📁 Project Structure

```text
├── index.html                  # App entry HTML, fonts/theme bootstrap & LCP hero preload
├── server.ts                   # Express + Vite middleware / production static server
├── vite.config.ts              # Vite build config with optimized vendor chunk splitting
├── public/
│   ├── _headers                # Immutable cache & security headers for static edge hosts
│   ├── favicon.svg / .ico      # App icons
│   └── hero section/           # 149-frame WebP portal animation assets
├── server/
│   └── src/
│       ├── app.ts              # Express app wiring, rate limiting, security & routes
│       ├── config/             # Environment configuration
│       ├── middleware/         # Auth helpers, rate limiter & security headers
│       └── modules/
│           ├── games/          # PvZ catalog & game API endpoints
│           └── library/        # Global flora proxy, Sharp image pipeline & CLIP visual search
├── src/
│   ├── App.tsx                 # Route transitions & scroll restoration
│   ├── index.css               # Tailwind CSS theme tokens, glass surfaces & gentle-bloom keyframes
│   ├── components/
│   │   ├── collection/         # BotanicalImageWithFallback, Pagination & ScrollStory
│   │   ├── cursor/             # Custom weathered tree-twig pointer & particle canvas
│   │   ├── home/               # 149-frame HeroScrollBackdrop canvas
│   │   ├── loading/            # Botanical splash bloom loader
│   │   ├── motion/             # GentleBloom IntersectionObserver reveal hook & wrapper
│   │   └── weather/            # Interactive WeatherOverlay & WeatherControls
│   ├── data/encyclopedia/      # Curated botanical monographs & media manifest
│   ├── games/pvz/              # PvZ engine, levels, types, renderer & procedural audio
│   ├── hooks/                  # Procedural ASMR ambient sound synthesizer
│   ├── pages/                  # Home, Collection, PlantDetail, GamesHub & PlantsVsZombiesPage
│   ├── services/               # Backend API client & static-hosting browser flora fallback
│   └── store/                  # Zustand state store (theme, weather, audio, bookmarks)
└── tests/                      # Vitest API, library & PvZ engine test suites
```

---

## ⚙️ Getting Started

### Prerequisites
- **Node.js 20+**
- **npm** (or compatible package manager)

### 1. Clone the Repository
```bash
git clone <your-github-repo-url>
cd eden-garden
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run in Development Mode
Starts the Express API server with Vite middleware on `http://localhost:3000`:
```bash
npm run dev
```

### 4. Build & Run in Production
```bash
npm run build
npm start
```

### 5. Run Tests & Linting
```bash
npm test
npm run lint
```

---

## 🌐 Deployment Options

- **Full-Stack Node.js Hosting:** Build with `npm run build` and run `npm start` (`tsx server.ts`). Enables the Sharp WebP/AVIF `/api/library/image` proxy and CLIP server-side visual image matching.
- **Static Hosting (Cloudflare Pages / Workers, Vercel, Netlify):** Deploy the generated `dist/` folder directly. EDEN automatically detects static hosting and switches the botanical library, autocomplete, photo search, and responsive Wikimedia/iNaturalist CDN image sizing cleanly to browser-direct mode, with `public/_headers` providing immutable caching for hashed assets and hero frames.

### Environment Variables (Optional for Node.js Server)
| Variable | Default | Description |
| :--- | :--- | :--- |
| `PORT` | `3000` | Server listening port |
| `NODE_ENV` | `development` | Set to `production` for serving `dist/` |
| `ALLOWED_ORIGINS` | `""` | Comma-separated CORS allowlist origins |

---

<div align="center">

<br />

# 👨‍💻 DEVELOPED BY MAHEDI HASAN FAHIM

<h3>Crafted with care for interactive web design, real-time graphics, and botanical exploration.</h3>

</div>
