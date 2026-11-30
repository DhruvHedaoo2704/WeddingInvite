# Shubh Vivah — an illustrated Indian wedding invitation

A mobile-first, Ghibli-inspired interactive wedding storybook: envelope opening → Ganesh Vandana with a typewriter Shloka → announcement & countdown → groom, bride, families → **nine individually themed ceremonies** → venues → gallery → **family organizers** → final invitation.

**Stack:** React · Vite · TypeScript · Tailwind CSS v4 · Motion for React · GSAP + ScrollTrigger · CSS keyframes · SVG animation · Howler · date-fns · qrcode.react · Yet Another React Lightbox · React Intersection Observer · Lucide.

## Edit your details (one place each)

| What | File |
| --- | --- |
| Names, wedding date/time, share text, music file | `src/data/wedding.ts` |
| Groom & bride profiles (+ optional real portrait path) | `src/data/couple.ts` |
| Families (+ optional family photos) | `src/data/family.ts` |
| The nine ceremonies: date, time, venue, description, dress code, colours, particles, optional frame photo | `src/data/events.ts` |
| Venues, addresses, Google Maps links, parking, hotels | `src/data/venues.ts` |
| Gallery photos | `src/data/gallery.ts` |

Everything in `[SQUARE_BRACKETS]` is an editable placeholder. No addresses or family details are invented.

## Ceremony photo frames + curtain reveal

All nine ceremony sections share one golden-arch photo frame (`src/components/EventCard/WeddingPhotoFrame.tsx`): a clean cream interior, thin gold border, and a royal maroon-and-gold **curtain reveal** (`WeddingCurtainReveal.tsx`) that parts once when the frame scrolls into view.

- To add a photo to a ceremony, set `photo: "/images/events/mehandi.webp"` (files in `public/images/events/`) in `src/data/events.ts`. Until then the frame is a clean empty cream arch.
- **Chandan** and **Mandap Pujan** are the exception: they keep their original animated scenes inside the frame (see `src/events/registry.ts`), revealed by the same curtain.
- The curtain never blocks clicks, plays only once, and is skipped for `prefers-reduced-motion` users.

## Couple photographs (central image config)

All couple photographs are configured in **`src/data/weddingImages.ts`**:

| Key | Path to upload |
| --- | --- |
| `weddingImages.couple.main` | `public/images/wedding/couple/couple-main.webp` |
| `weddingImages.couple.final` | `public/images/wedding/couple/couple-final.webp` |
| `weddingImages.groom.main` | `public/images/wedding/groom/groom-main.webp` |
| `weddingImages.bride.main` | `public/images/wedding/bride/bride-main.webp` |
| `weddingImages.family.groom` | `public/images/wedding/family/groom-family.webp` |
| `weddingImages.family.bride` | `public/images/wedding/family/bride-family.webp` |

Each slot accepts an optional `objectPosition` (e.g. `"50% 35%"`) to control how the photograph is cropped inside its frame.

The opening couple portrait (announcement), Meet the Groom, Meet the Bride and the closing portrait use the same golden-arch frame with the curtain reveal. The two **family portraits** use a separate premium oval frame with their own subtle reveal animation (frame → photograph → golden glow → floral accents) — no curtain. Until a file is uploaded the frame stays a clean empty cream arch (no placeholder photos are generated).

## Music

A soft ambient raag-style score is synthesised in the browser (no audio file needed) and managed with Howler. It starts only after the guest taps the envelope (or the floating player) and never restarts on navigation. To use your own track, upload/ copy your MP3 to **`public/audio/music.mp3`**. The app checks for that file and uses it automatically; until it is present, the built-in ambient score is used. The upload folder is `public/audio/` and the browser URL is `/audio/music.mp3`.

## Develop / build / deploy

```bash
npm install
npm run dev
npm run build     # outputs dist/index.html
```

Deploy to Vercel by importing the repository (framework preset: Vite). Set `siteUrl` in `src/data/wedding.ts` to the final URL so the QR code points to it.

## Accessibility & performance notes

- `prefers-reduced-motion` is honoured (Motion, GSAP, CSS keyframes); decorative particles are hidden.
- Decorative animations pause when off-screen and when the tab is hidden.
- Semantic landmarks, labelled form fields, focus-visible styles, keyboard-closable drawer and menus.
- Images are WebP, lazy-loaded below the fold, with explicit dimensions to avoid layout shift.
