# Shubham Sharma portfolio

The interactive portfolio runs in the browser. Messages remain in memory and reset when the page reloads. The studio landing page is available at `/studio`, and the portfolio is available at `/` and `/portfolio`.

## Local development

Use Node.js 24.

```sh
npm install
npm run dev
```

The plain version is available at `/plain`. The development and build commands regenerate its static HTML from the project content.

## Checks and production build

```sh
npm test
npm run build
npm run preview
```

Vercel can build the project using the included configuration. The social image URL uses the Vercel production domain when available.

## Content

Project copy lives in `src/content/projects.ts`. Owner decisions and outstanding content are recorded in `DECISIONS.md`.
