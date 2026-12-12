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

Header (sticky, phone + Call Now) → Hero (full-bleed truck photo, Google rating, Call Now +
Get a Free Estimate) → Trust strip → Services (6 photo cards; clicking one preselects it in the
estimate form) → Why Us (photo split) → How it works (pinned on desktop: the four steps
on the left with a progress rail, and a photo on the right that changes per step; the older
animated illustration, `HowItWorks.tsx` + `SepticScene.tsx`, is kept but not rendered) → "Something not working right?" symptom picker
(guidance only, not a diagnosis) → Estimate form (demo, not wired up) → FAQ → Final CTA → Footer.
Phones also get a sticky call bar.

## Conversion tracking

`src/lib/track.ts` pushes events to `window.dataLayer`, ready for Google Tag Manager / GA4 (no container is
installed yet): `call_click`, `estimate_click`, `estimate_form_start`, `estimate_form_error`,
`estimate_form_submit`. No names, numbers or message text are included.

The estimate button wording is `CTA_LABEL` in `src/lib/site.ts`. It says "free" to match the brand video;
change it there if estimates aren't free.

**The form doesn't send anything yet.** It shows a thank-you message but the request goes nowhere, so connect it
(`onSubmit` in `src/components/Estimate.tsx`) before sending real traffic to the page.

## Photos

`public/photos/` holds web-optimised WebP files, plus JPEGs for the How it works section.

- `hero-truck*.webp`, `risers-lids.webp`: the client-supplied truck photo. Another company's
  name and logo on the tank were edited out, and the CS logo plus "Septic service for South
  Carolina homes" were painted onto the tank digitally (`hero-truck*.webp`). Get a real photo
  of CS's own truck before launch.
- `cta-truck*.webp` (behind "Need septic service? Let's talk."): client-supplied photo. The other
  company's logo on the tank, door and shirt was removed and replaced with CS branding digitally.
- `why-install.webp` (Why Us section), `why-lid.webp` (currently unused): client-supplied photos.
  `why-install.webp` only shows on phones and tablets; desktop shows `public/videos/cs-septic.mp4`
  instead (speed and end pause are `PLAYBACK_RATE` / `END_HOLD_MS` in `src/components/BrandVideo.tsx`).
- `how-*.jpg` (How it works): Pexels photos 17158688 (house), 38146892 (tank), 29274530
  (pipework) and 37627672 (drain field trench).
- `tree-*.webp`: rendered tree cut-outs for the (hidden) animated illustration.
- Everything else: stock photos from Pexels (free to use under the Pexels license). Shirt
  logos on `repair.webp` and `new-systems.webp` were blurred. Replace with the client's own
  job photos when available.
