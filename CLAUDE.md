# BiasOps Landing Page (biasops.ai)

## Project
Marketing landing page for BiasOps — AI governance / fairness infrastructure product. Single-page app at biasops.ai.

## Tech Stack
- **Framework**: Create React App (CRA)
- **Styling**: Tailwind CSS v3 base + plain CSS classes in `src/index.css`
- **Fonts**: Barlow (body, buttons), Inter Tight (headings), IBM Plex Mono (code) via Google Fonts (loaded in public/index.html)
- **Icons**: lucide-react (ChevronRight, Github, Menu, Moon, Sun, X)

## Design System — v6 editorial light with dark sidebar

Tokens are CSS variables in `src/index.css` (`:root` = light, `:root[data-theme="dark"]` = dark).

| Token | Light | Dark |
|-------|-------|------|
| `--side` (sidebar) | `#161618` | `#161618` |
| `--bg` | `#E5E6E8` | `#1D1D20` |
| `--card` | `#F8F8F8` | `#26262A` |
| `--ink` (headings, dark buttons) | `#0B0B0C` | `#F5F5F6` |
| `--text` | `#2C2D31` | `#D3D4D8` |
| `--muted` | `#5C5E64` | `#9A9CA3` |
| `--line` | `#D6D7DB` | `#36363C` |
| `--accent` (links) | `#4A3FA6` | `#A99CFF` |

- Headings: Inter Tight 700, letter-spacing -0.035em, line-height ~1
- Buttons: 40px tall, 4px radius, 13px uppercase, 0.1em tracking, trailing chevron (`Btn` component: `dark`, `ghost`, `light`)
- Don't name CSS classes after Tailwind utilities (`.table`, `.block`, ...) — they collide

## Pages
- `src/components/BiasOpsLanding.jsx` — main SPA landing page (styled by `src/index.css`)
- `public/fair-lending.html` — fair lending compliance deep-dive doc
- `public/llm-observability.html` — LLM compliance observability deep-dive doc
- `public/why-we-build.html` — founding vision doc
- `public/contact.html` — contact/demo request form powered by Formspree
- `public/blogs.html` — blog index (poster cards linking to Medium)

### Static pages (shared shell)
All five static pages use the same v6 look as the landing page through two shared files:
- `public/site.css` — tokens, sidebar, buttons, footer, poster art (mirrors `src/index.css`) plus the document components (cards, dark "screen" blocks, tables, accordion, form). If a token changes in `src/index.css`, change it here too.
- `public/site.js` — loaded first in `<body>`. Injects the sidebar and footer, handles the theme toggle and mobile menu, adds button chevrons and the CTA scan strip, builds the "On this page" index from `.content > h2` (shown at 1500px and wider), and drives the reading-progress bar on the sidebar edge.

Each page keeps its own content markup and class names; only the `<head>`, nav and footer were replaced. Doc pages open with a `.hero.has-art` block (poster cover + `.hero-copy`).

## Main File
Markup and content are in `src/components/BiasOpsLanding.jsx`; all styling is in `src/index.css`.

### Helper Components
- **`PixelWordmark` / `DotWordmark`** — "BIASOPS" drawn from a 6×5 bitmap (`GLYPHS`): solid for the sidebar, animated dot matrix for the footer
- **`Mark`** — square pixel balance-scale mark
- **`Btn`** — uppercase button link with chevron
- **Hero collage** — `YamlCard`, `ChecksCard`, `HeatmapCard`, `ChartCard`, `ReportCard`, `SealCard` (illustrative demo data, `aria-hidden`)
- **`PackArt`** — CSS-only poster covers for policy packs
- **`ScanStrip`** — pixel scan animation in the CTA card
- **`Clock`** — live UTC clock in the footer

### Content arrays
`NAV`, `PRODUCTS`, `PACKS`, `STATS`, `FOOTER` at the top of the component file drive the sidebar, product table, pack cards, stats and footer.

### Page Sections (top to bottom)
1. **Sidebar** — fixed dark column: vertical pixel wordmark, theme toggle, nav links, Book a demo. Collapses to a top bar with a menu under 860px (the hero stacks from 1020px down)
2. **Hero** — floating card collage (left) + eyebrow, h1, paragraph, two buttons (right)
3. **Statement** — heading + button (left), paragraph + stats (right)
4. **Product table** (`#product`) — Product / What it does / Actions
5. **Policy packs** (`#packs`) — three poster cards
6. **CTA** (`#cta`) — framed card with scan strip
7. **Footer** — mark, link columns, dot-matrix wordmark, email / clock / copyright

### Theme
Light by default; toggle stores `biasops-theme` in localStorage and sets `data-theme` on `<html>`.

### CTA Routing
- All "Book a Demo" / CTA links point to `/contact.html` (not `#cta`)
- Contact form submits to Formspree (`https://formspree.io/f/mqeywdzg`), redirects to `/contact.html?thanks=1` on success

## Environment
- Sign-in link points directly to `https://app.biasops.ai/sign-in`
- All CTA / "Book a Demo" links point to `/contact.html`

## Deployment
- **Vercel project**: `bias-ops-site`
- **Production URL**: https://www.biasops.ai / https://biasops.ai
- **Build**: `npx react-scripts build` (Vercel builds on deploy; `build/` is gitignored)
- **Social preview**: `public/og-image.png` (1200×630), referenced by the Open Graph tags in `public/index.html`
- **Local**: `npx serve -s build -l 3002`

## Related Repos
- **biasops-saas** (`/Users/vineethreddy/biasops-saas/`) — SaaS dashboard (Next.js + Clerk), deployed at app.biasops.ai
- **biasops-policy-marketplace** (`/Users/vineethreddy/biasops-policy-marketplace/`) — Python policy engine

## Git Rules
- NEVER add Co-authored-by trailers to any commits
- Commit messages: conventional commits (feat:, fix:, docs:, chore:)
