# lalolel.github.io

Personal portfolio: software engineering for financial markets.

Built with [Astro](https://astro.build), React islands, [Tailwind CSS v4](https://tailwindcss.com),
[Motion](https://motion.dev) and [Lenis](https://lenis.darkroom.engineering), and deployed to GitHub Pages
with GitHub Actions.

## Getting started

Requires Node.js 22.23.4 or later.

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # type-check, then build to dist/
npm run preview   # serve the production build
npm run format    # Prettier
```

## Editing content

| What                      | Where                        |
| ------------------------- | ---------------------------- |
| Name, intro, about, links | `src/data/site.ts`           |
| Projects                  | `src/content/projects/*.mdx` |
| Build-log notes           | `src/content/notes/*.mdx`    |
| Colors, fonts, motion     | `src/styles/global.css`      |

**Projects.** Each `.mdx` file is a project. The frontmatter is validated by the schema in
`src/content.config.ts`.

- `status: planned` shows an outlined card with no page. Use it for ideas.
- Any other status (`in-development`, `live`, `archived`) gets a case study page at `/projects/<file-name>/`.
- `featured: true` puts the project in the large card at the top of the Work section.
- `milestones` drives the roadmap checklist (`done`, `active`, `next`).

**Notes.** Notes with `draft: true` show up in `npm run dev` but are left out of the production build.
The Build log section only appears once at least one note is published.

## Deploying

Every push to `main` builds and deploys the site through `.github/workflows/deploy.yml`.
One-time setup: in the repository on GitHub, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
