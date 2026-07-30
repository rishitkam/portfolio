# Rishit Kamboj — Portfolio

A sticker-book playground that happens to be a portfolio. Warm paper, loud
colours, chunky outlines, hard offset shadows, and a small purple blob that
watches your cursor.

Everything is content-driven: each section reads from a module in `src/data/`,
so changing a number or adding a project never means touching a component.

## Run it

```bash
npm install
npm run dev
```

```bash
npm run build && npm start
```

Deploys to Vercel with no configuration.

## Swapping the photo

1. Drop your image at `public/me/original.jpg`
2. Cut the background out:

```bash
npm run photo
```

`scripts/cutout.swift` uses Apple's Vision framework — the same subject-lift
model Preview and Photos use — and writes `public/me/cutout.png`, which the hero
picks up automatically. No Python, no model download, no network.

Point `portrait.src` in `src/data/profile.ts` somewhere else to use a different
file. Until a cut-out exists the hero shows a monogram, not a broken image.

## Editing content

| What | Where |
| --- | --- |
| Name, headline, pitch, hero stats, the four beliefs | `src/data/profile.ts` |
| Internship and work streams | `src/data/experience.ts` |
| Projects, metrics, ladder, scoreboard, blooper reel | `src/data/projects.ts` |
| Skill groups | `src/data/skills.ts` |
| Wins and activities | `src/data/achievements.ts` |
| Degrees | `src/data/education.ts` |
| Nav order, section paper colour, background colour | `src/data/nav.ts` |

Adding a section is two edits: one entry in `src/data/nav.ts` (which sets both
its paper colour and the colour the background turns there) and one component in
`src/app/page.tsx`.

## The toys

- **Mascot** (`components/play/Mascot.tsx`) — eyes track the pointer on a
  spring. Poke it three times and it throws confetti.
- **Cursor** (`components/play/CursorFun.tsx`) — one canvas doing a soft colour
  trail *and* the confetti system. Anything on the page can call `celebrate()`.
- **Stickers** (`components/play/Sticker.tsx`) — draggable with momentum and an
  elastic tether, so they always spring home and can't be lost off-screen.
- **Doodles** (`components/play/Doodles.tsx`) — hand-drawn marks that get
  scribbled on as they scroll into view. Every path is deliberately wobbly.
- **Easter eggs** — the trophy cards pop confetti when clicked, the Invoice AI
  card throws a small burst when you first reach it, and copying the email
  celebrates.

## The background

Four layers at different speeds:

1. **Goo** (`components/background/Goo.tsx`) — a domain-warped blob field on a
   single fullscreen quad. The warp is what makes it read as lava-lamp liquid
   rather than a gradient on fixed orbits. One draw call. It lerps to a new
   palette as you move between sections.
2. **Shapes** — blurred outlined blobs, rings, stars and squircles in three
   parallax lanes.
3. **Dot grid** — masked, drifting fastest.
4. **Grain** — fine multiply-blended noise.

Content always sits on an opaque sheet, so the background can be as busy as it
likes without ever costing legibility. `body` is deliberately transparent — an
opaque background there would paint straight over the negative-z layers.

## Design system

**Type** — Fraunces for display (its `SOFT` and `WONK` axes are where most of
the handmade feeling comes from), Plus Jakarta Sans for body, Space Mono for
labels and numbers.

**Colour** — six accents in `src/lib/accents.ts`, each with three roles:

| Role | Used for | Contrast |
| --- | --- | --- |
| `base` | fills, stickers, blobs, doodles | decorative only |
| `ink` | accent-coloured text | ≥ 4.5:1 on paper |
| `soft` | tinted sheets and pills | — |

Components consume these as CSS variables (`--accent`, `--accent-ink`,
`--accent-soft`) via `accentVars()`, so adding an accent is one entry and
nothing else changes.

**Surfaces** — one primitive, `.sheet`: white, 2.5px ink outline, hard offset
shadow. Everything else is that with a tint.

## Notes for future me

- Framer Motion **cannot** interpolate two SVG `d` strings — it emits
  `undefined` between keyframes and the console fills with path errors. The
  mascot and portrait blobs squish with `scale` instead.
- Cards enter rotated and scaled, which inflates their bounding boxes before
  they animate in. `html { overflow-x: clip }` contains that without creating a
  scroll container, so sticky and fixed positioning still work.

## Accessibility and performance

- `prefers-reduced-motion` disables Lenis, the goo's animation loop, the cursor
  canvas, every parallax lane, all sticker dragging and every float. The page
  renders one static frame.
- Every form field is labelled, every icon-only control has an accessible name,
  and headings run h1 → h2 → h3 without gaps.
- No horizontal scrolling at 360, 390, 820, 1440 or 1920px.
- Decorative emoji are `aria-hidden`; the mascot is a real button with a label.
- Screenshots go through `next/image`, lazily, at the size they render.
