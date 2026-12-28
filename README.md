# Techborg corporate website

React 18, Vite 5 and React Router 7. Node 22 and npm were used for this review.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

## Architecture and changes

The original checkout was a static SPA with product links and four division pages. It contains no backend handlers, CMS, auth, database, server integrations, or required environment variables. Search filters local content. Contact and career links open the visitor's email client. No server submission or subscriber storage is involved.

Changed and added files:

- `package.json`, `package-lock.json`: Lucide, locally hosted Inter and Space Grotesk, compatible dependency fixes.
- `index.html`, `vite.config.js`, `src/data/pages.js`, `public/robots.txt`: metadata, responsive preload, structured data and crawl directives. The build emits `dist/sitemap.xml` and HTML files for each route with their own canonical URL and social metadata.
- `src/App.jsx`, `src/pages/FeaturePage.jsx`: route handling, titles, canonical links, loading/error states, division pages, privacy and terms.
- `src/index.css`: shared tokens in `:root`, responsive layout, focus and reduced-motion styles.
- `src/components/{Navbar,HeroSection,FeaturesSection,ProductGrid,ProductCard,Stories,Footer}.jsx`: navigation, search, highlights, organization and division cards, product directory, editorial sections and footer.
- `src/data/{features,products,site}.js`: content, external URLs, availability and shared contact details. Editorial content is in `Stories.jsx`.
- `public/mark.svg`, `public/*.webp`, `public/{inter,space-grotesk}-license.txt`: artwork and font notices. Sources below.
- `README.md`: audit, maintenance and preview instructions.

Routes: `/`, `/features/{robotics,drones,ai,blockchain}` (original), `/features/{render,learn,os}`, `/privacy`, `/terms`. Unknown routes show a recovery link and request `noindex` on the client. Division metadata is derived from `features.js`; register other new routes in `src/data/pages.js`. Search matches titles first, then division applications and related keywords. Enter opens the first result.

## Cloudflare Pages

Project `techborg-main`, build `npm run build`, output `dist`, root at this repository. Keep the Pages SPA fallback (no top-level `404.html`). Check deep links on refresh. The production branch is `main`; review on `feature/techborg-website-redesign`. To upload a new preview with authenticated Wrangler after building:

```sh
wrangler pages deploy dist --project-name techborg-main --branch feature/techborg-website-redesign
```

Review the generated preview URL. Only merge into `main` following approval through the existing GitHub deployment workflow. No Render, database, Cloudflare domain, DNS, SSL or secret changes are required.

## Review checks

- Local production build: pass. Chrome checks covered 360, 390, 480, 768, 820, 1024, 1280, 1440, 1920 and 2560 px. Check menu, search, Escape, slide controls, section navigation, all ten sitemap routes and invalid paths. No horizontal overflow, missing internal targets, image decode failures or console errors observed.
- Mobile Lighthouse on local preview: performance 93, accessibility 100, best practices 100, SEO 100. Results vary by hardware and network. Automated axe checks on desktop/mobile home and a feature page found no violations.
- Playwright checks in Chrome, Firefox and WebKit: hero controls retain their vertical position across all three slides at 320–2560px. Arrow keys, mobile drawer, Escape, search and navigation to/from a division passed. Chrome also passed an emulated horizontal swipe. Physical device and assistive technology checks are still pending.
- `npm audit --omit=dev`: zero findings. Full audit still reports two development-tool findings (Vite/esbuild); npm proposes a breaking Vite upgrade. Keep local development on localhost.
- Render site responded with its product title. AI and Learn returned Cloudflare challenges (403); the supplied URLs remain marked unverified. Confirm access before changing their status. No verified OS product URL; its link goes to the division page.

## Artwork and editorial review

`world.webp`, `world-medium.webp`, `world-mobile.webp` are original procedural skyline composites with the sky texture below. `map.webp` uses Natural Earth land outlines from world-atlas. `labs-logo.webp` contains the emblem from the [Digital Labs GitHub avatar](https://github.com/techborg.png). The master `mark.svg` is provisional. Replace with the approved parent logo and compare against the missing design reference before sign-off.

Illustrative photography from [Unsplash](https://unsplash.com/license), not production stills:

- [Labs](https://images.unsplash.com/photo-1518770660439-4636190af475)
- [Studios](https://images.unsplash.com/photo-1485846234645-a62644f84728)
- [Games](https://images.unsplash.com/photo-1511512578047-dfb367046420)
- [Sky texture and lantern mood image](https://images.unsplash.com/photo-1534447677768-be436bb09401)
- [Arcade streetscape](https://images.unsplash.com/photo-1519608487953-e999c86e7455)

Supply final project stills, a captioned video before enabling Watch Showreel, founding history, leadership biographies and approved newsroom and legal copy. LinkedIn could not be verified; WhatsApp and Discord require official invite URLs. Email and X are sourced from the [Techborg organization](https://github.com/techborg); Facebook, Instagram, YouTube and Telegram match the supplied handles and public profile titles.
