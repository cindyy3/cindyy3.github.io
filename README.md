# cindyy3.github.io

My personal site, built with Next.js and exported as a static site for GitHub Pages.

## Editing content

Almost everything you'll want to change is in **`data/content.ts`**: intro, links, experience, projects, awards and skills. Anything in `[brackets]` is a placeholder.

To add a project photo, put the image in `public/projects/` (for example `public/projects/huddle.png`) and add `image: '/projects/huddle.png'` to that project in `data/content.ts`.

## Adding your handwriting

1. Write each piece on plain white paper with a dark felt-tip pen (or on an iPad), a few times, and pick the best one.
2. Turn it into an image with a transparent background, cropped tight. A background remover works, or export straight from your iPad app.
3. Save it in `public/handwriting/` (for example `public/handwriting/hi.png`).
4. In `data/content.ts`, set the matching spot in `handwriting`, for example `hi: '/handwriting/hi.png'`.

## Running it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Deploying

Every push to `main` builds the site and publishes it with GitHub Actions (`.github/workflows/deploy.yml`).
One-time setup: in the repo, go to **Settings › Pages** and set **Source** to **GitHub Actions**.

## Where things live

- `app/page.tsx` puts the sections in order
- `components/` has one file per section, plus the doodles
- `app/globals.css` has all the styles (change `--ink` at the top to change the pink)
