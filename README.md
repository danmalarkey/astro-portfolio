# Dan Malarkey Portfolio

Astro-based portfolio and writing platform for Dan Malarkey.

## Purpose

- Positioning for select advisory and fractional design leadership engagements
- Outcome-led proof of product/design leadership impact
- Writing and long-term professional platform
- Personal builder/lab features over time

## Local Development

```bash
npm install
npm run dev
```

## Google tag

The public GA4 Measurement ID is set in [`src/data/google-analytics.mjs`](src/data/google-analytics.mjs). Local production builds and GitHub Pages builds use this same setting. The production build fails if the homepage, About, or Work with me is missing the configured Google tag. Local development does not send analytics events.

## Scripts

- `npm run dev` - Start Astro dev server
- `npm run build` - Production build
- `npm run preview` - Preview built site
- `npm run push:checkpoint -- "message"` - Stage, commit, and push checkpoint
- `npm run lint:style-guards` - Run style guard checks

## Documentation

Project continuity and system decisions live in `docs/`, especially:

- `docs/PROJECT_CONTEXT.md`
- `docs/WORKLOG.md`
- `docs/homepage-system-audit.md`
- `docs/featured-outcomes-proof-matrix.md`
- `docs/imagery-rubric.md`
