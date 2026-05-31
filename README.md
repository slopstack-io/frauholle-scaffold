# Frau Holle Scaffold

Production-ready Next.js scaffold with shadcn/ui, designed for the **Frau Holle pipeline**. This is the base template that Solist clones for every new customer project.

## What's Included

- **Next.js 16** with TypeScript and App Router
- **Tailwind CSS v4** configured
- **shadcn/ui** (New York style) with 14 pre-installed components
- **Static export** (`output: 'export'`) — builds to pure HTML/CSS/JS
- **PWA-ready**: manifest.json, service worker, meta tags
- **Design tokens** for 4 template variants (base, bento, editorial, premium)
- **Mobile-first** responsive layout
- **ESLint** configured

## Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production (static export to /out)
npm run build
```

## Design Variants

Switch between template variants by setting the `data-theme` attribute on `<html>`:

```tsx
// In src/app/layout.tsx, change:
<html data-theme="base" ...>
// To one of:
<html data-theme="bento" ...>
<html data-theme="editorial" ...>
<html data-theme="premium" ...>
```

Or dynamically via JavaScript:

```js
document.documentElement.dataset.theme = "bento";
```

### Variant Descriptions

| Variant | Description | Use Case |
|---------|-------------|----------|
| **base** | Clean, neutral, professional | SaaS, dashboards, tools |
| **bento** | Playful, colorful, rounded | Creative, consumer apps, portfolios |
| **editorial** | Serif headings, warm tones | Blogs, magazines, content sites |
| **premium** | Dark background, gold accents | Luxury brands, exclusive services |

### Design Token Structure

All tokens are CSS custom properties prefixed with `--fh-`:

```css
/* Core colors */
--fh-primary / --fh-primary-foreground
--fh-secondary / --fh-secondary-foreground
--fh-accent / --fh-accent-foreground
--fh-muted / --fh-muted-foreground
--fh-destructive

/* Surfaces */
--fh-background / --fh-foreground
--fh-card / --fh-card-foreground
--fh-popover / --fh-popover-foreground

/* Borders & Input */
--fh-border / --fh-input / --fh-ring

/* Typography */
--fh-font-heading / --fh-font-body
--fh-heading-weight / --fh-body-weight

/* Spacing scale */
--fh-space-xs through --fh-space-3xl

/* Shadows */
--fh-shadow-sm / --fh-shadow-md / --fh-shadow-lg

/* Radius */
--fh-radius (used to derive sm/md/lg/xl/2xl/3xl/4xl)
```

## Pre-installed shadcn/ui Components

These components are ready to import from `@/components/ui/`:

- `button` — Multiple variants and sizes
- `card` — Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter
- `input` — Text input
- `label` — Form label
- `select` — Select dropdown (with trigger, content, item, etc.)
- `textarea` — Multi-line text input
- `badge` — Status badges
- `dialog` — Modal dialogs
- `sheet` — Slide-out panels
- `navigation-menu` — Navigation structures
- `tabs` — Tabbed content
- `separator` — Visual divider
- `avatar` — User avatars
- `dropdown-menu` — Dropdown menus

Add more with: `npx shadcn@latest add <component>`

## Project Structure

```
frauholle-scaffold/
├── public/
│   ├── manifest.json          # PWA manifest
│   ├── sw.js                  # Service worker
│   └── icons/                 # PWA icons (add 192 & 512 PNGs)
├── src/
│   ├── app/
│   │   ├── globals.css        # Tailwind + shadcn theme
│   │   ├── layout.tsx         # Root layout with PWA meta
│   │   └── page.tsx           # Demo homepage
│   ├── components/
│   │   └── ui/                # shadcn/ui components
│   ├── lib/
│   │   └── utils.ts           # cn() utility
│   └── styles/
│       └── design-tokens.css  # 4 variant design tokens
├── next.config.ts             # Static export config
├── tailwind.config.ts         # Tailwind configuration
├── tsconfig.json
└── package.json
```

## PWA Setup

The scaffold includes:
- `public/manifest.json` — Web app manifest
- `public/sw.js` — Service worker with stale-while-revalidate caching
- Auto-registration via script in `layout.tsx`

### Required: Add PWA Icons

Place these files in `public/icons/`:
- `icon-192.png` — 192×192 app icon
- `icon-512.png` — 512×512 app icon

## Static Export

The project is configured for static export. Running `npm run build` produces a fully static site in the `/out` directory.

**Note:** Static export means:
- No server-side features (API routes, server actions, middleware)
- All pages are pre-rendered at build time
- Use `output: 'export'` in `next.config.ts`
- Images use `unoptimized: true`

## Pipeline Integration (Solist)

When Solist clones this scaffold for a new project:

1. Copy this entire directory
2. Update `package.json` name/description
3. Set the desired `data-theme` variant in `layout.tsx`
4. Replace the demo `page.tsx` with customer content
5. Add PWA icons
6. Build and deploy the `/out` directory

## License

MIT — Part of the Slopstack Frau Holle pipeline.
