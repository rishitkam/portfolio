# Portrait

1. Drop your photo here as `original.jpg` (or .png/.heic).
2. Run `npm run photo` — this cuts the background out using Apple's Vision
   framework and writes `cutout.png`, which the hero picks up automatically.

To use a different image entirely, change `portrait.src` in
`src/data/profile.ts`. Nothing else references the path.

Until a cut-out exists the hero shows a monogram instead of a broken image.
