# portfolio-site

Personal portfolio for [github.com/comradesean](https://github.com/comradesean) —
server emulators, save-file tools, and game-preservation utilities.

## Stack

- [Astro](https://astro.build) 7, static output
- Vanilla CSS (scoped per page), no framework runtime
- Web Animations API for the card-to-detail morph; CSS for everything else

## Structure

- `src/pages/index.astro` — the whole site: hero (boot-log terminal + animated
  server mesh), project cards, detail dialogs
- `src/data/repos.ts` — project facts, sourced from the GitHub API
- `src/data/readme-excerpts.json` — README excerpts for the detail views

## Development

```sh
npm install
astro dev --background   # http://localhost:4321
npm run build            # outputs to dist/
```