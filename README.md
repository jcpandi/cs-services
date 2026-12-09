# CS Septic & Services — Homepage

One-page homepage built with **Next.js 16 (App Router) + Tailwind CSS 4 + GSAP 3**.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

## Swap in real details before launch

All placeholders live in `src/lib/site.ts`:

- `PHONE_DISPLAY` / `PHONE_HREF` — currently the fake **(555) 010-0123**
- `REVIEW_RATING` / `REVIEW_COUNT` — currently **5.0 · 120+** (placeholder)

The Google badge in the hero links to `#`; point it at the real Google Business profile.

Logo: `public/logo-cs-white.png` is the supplied white logo with the phone-number strip
cropped off (the original file contains the company's real number).

## Non-indexable

Three layers, so nothing gets indexed while this is a preview:

1. `<meta name="robots" content="noindex, nofollow, nocache">` + `googlebot` noindex (in `src/app/layout.tsx`)
2. `X-Robots-Tag: noindex, nofollow, noarchive` header on every response (in `next.config.ts`)
3. `robots.txt` → `User-agent: * / Disallow: /` (in `src/app/robots.txt`)

**Remove all three when the site goes live.**

## Sections

Header (sticky, phone button) → Hero (letterbox intro, animated septic cross-section,
Google rating, call + estimate CTAs, trust chips) → Service marquee + trust pillars →
Services grid (6 cards, tilt/spotlight hover) → "How it works" (pinned, scroll-driven camera
through the system, desktop; stacked on mobile) → Estimate (symptom picker that recommends a
service + short form; form is not wired up) → Call band → Footer. Phones get a sticky call bar.

Menu links "About" and "Reviews", plus footer service links, intentionally go nowhere (`#`).
All motion respects `prefers-reduced-motion`.

## Static export (optional)

`STATIC_EXPORT=1 npm run build` writes a plain static copy to `out/`
(static export drops the X-Robots-Tag header; meta + robots.txt still apply).
