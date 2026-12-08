# MrWaduud — Artist website

Portfolio for MrWaduud, painter and muralist in Lagos.

Next.js (App Router), TypeScript and plain CSS. Monochrome design: black, white and greys only; the artwork brings the colour. Buttons live in `src/components/Button.tsx` (`solid` / `line`, `sm` / `md` / `lg`).

## Editing content

Everything editable lives in **`src/content/site.ts`**: contact details, The Discerning series, selected works,
statements, murals, process videos, exhibitions, TEDx and commission offers.

Fields marked `TODO` (domain, email, WhatsApp) still need confirming.

## Media

- Images: `public/art/{slug}-{640|1280|2000}.webp`, served with a hand-written `srcset`.
- Videos: `public/video/{slug}.mp4` (540×960, muted, H.264) with a `{slug}.webp` poster.

**The Next.js / Vercel image optimiser is bypassed** (`images.unoptimized: true` in `next.config.ts`).
Images are plain `<img>` tags, so resize new images yourself before adding them, e.g.:

```bash
for w in 640 1280 2000; do convert in.jpg -auto-orient -resize "${w}x${w}>" -strip -quality 78 public/art/my-slug-$w.webp; done
```

## Develop

```bash
npm install
npm run dev
```

## Deploy

Import the repo on Vercel. Update `site.url` in `src/content/site.ts` to the final domain.
