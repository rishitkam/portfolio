# Rishit Kamboj, portfolio

Next.js site. Names and links live in `src/data/work.ts`, the technical write-ups in `src/data/details.ts`; each project's icon is in `src/components/Icon.tsx`.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

- `/` landing page, research, recent projects, experience
- `/projects` endless canvas of every project (drag, scroll or arrow keys), with a list view
- `/projects/[slug]` and `/research/[slug]` one page each

Your photo: save it as `public/me.png` and it replaces the placeholder on `/about`.

To add a project: add an entry to `work.ts`, a write-up to `details.ts` and an icon, all with the same slug.
