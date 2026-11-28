# Zachary Schroeder's portfolio

Live at https://zacharyjohn1.github.io/ReactPortfolio/

A single-page React site built with Vite, using Bun for installs and scripts.

## Updating the content

Everything the site says lives in `src/content.js`: the intro, work history, projects, education and links. Entries marked `placeholder: true` show with a dashed outline until they are replaced with real details. Empty a list and its section disappears.

## Commands

| Command | What it does |
| --- | --- |
| `bun install` | Install dependencies |
| `bun run dev` | Run the site locally with live reload |
| `bun run build` | Build the production site into `dist/` |
| `bun run preview` | Serve the production build locally |
| `bun run deploy` | Build and publish `dist/` to the `gh-pages` branch |
