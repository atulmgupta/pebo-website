# Pebo — marketing site

The promotional website for **[Pebo](https://github.com/atulmgupta/pebo)** (Personal Edit
Board Online), a markdown‑first, local‑first notes app built with Kotlin Multiplatform +
Compose Multiplatform.

Built with **[Astro](https://astro.build)** — static HTML output, zero client‑side
framework JavaScript, and a tiny bit of vanilla JS for the theme toggle and scroll reveals.

---

## Local development

Requires **Node 18+** (developed on Node 24).

```bash
npm install      # install dependencies
npm run dev      # start the dev server at http://localhost:4321
npm run build    # build the static site into ./dist
npm run preview  # preview the production build locally
```

## Project structure

```
pebo-website/
├─ public/                # static assets copied verbatim
│  ├─ shots/              # product screenshots
│  ├─ logo.svg, *.png     # brand marks
│  ├─ _headers            # Cloudflare Pages security + cache headers
│  └─ robots.txt
├─ src/
│  ├─ components/         # Nav, Footer, Icon (inline SVG set)
│  ├─ layouts/Base.astro  # <head>, SEO/OG/JSON‑LD, theme + reveal scripts
│  ├─ pages/index.astro   # the single landing page
│  └─ styles/global.css   # the full design system (light + dark tokens)
├─ astro.config.mjs
└─ wrangler.toml          # Cloudflare Pages project config
```

## Deploy to Cloudflare Pages

The site builds to a plain static `dist/` folder, so any static host works. For
**Cloudflare Pages**:

### Option A — Git integration (recommended)

1. Push this repo to GitHub.
2. In the Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**.
3. Pick this repository and use these build settings:
   - **Framework preset:** Astro
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Save and deploy. Every push to `main` triggers a new production build; pull requests get
   preview URLs automatically.

### Option B — Direct upload with Wrangler

```bash
npm run build
npx wrangler pages deploy dist
```

`wrangler.toml` already sets `pages_build_output_dir = "dist"`, so Wrangler picks up the
output directory without extra flags.

## License

The Pebo application is source‑available under the **Functional Source License
(FSL‑1.1‑ALv2)**. This marketing site shares that license. See the
[Pebo repository](https://github.com/atulmgupta/pebo) for full terms.
