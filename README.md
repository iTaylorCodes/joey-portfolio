# UI/UX Designer Portfolio Site

The portfolio site for the UI/UX designer Joey Taylor.

**Live at https://www.designerjoeytaylor.com**

Built with Next.js 14 (static export), TypeScript and SCSS.

## Getting started

Requires Node 22 (see `.nvmrc`).

```bash
git clone https://github.com/iTaylorCodes/joey-portfolio.git
cd joey-portfolio
npm install
npm run dev
```

| Script          | What it does                                    |
| --------------- | ----------------------------------------------- |
| `npm run dev`   | Start the dev server at http://localhost:3000   |
| `npm run build` | Build the static site to `out/`                 |
| `npm run lint`  | Lint                                            |

## Editing content

The site's words, links and images are in `src/lib/`. See `AGENTS.md` for
which file holds what, and for image size guidelines.

## Deploying

The site is hosted on GitHub Pages and deploys automatically:

- **Push to `main`:** `.github/workflows/deploy.yml` lints, builds, and publishes `out/` to Pages. The site updates about a minute later.
- **Pull requests:** the same lint and build run as a check, without publishing.
- **Manual redeploy:** run the "Build and deploy" workflow from the Actions tab.

In the repo's Settings → Pages, Source is **GitHub Actions** and the custom
domain is `www.designerjoeytaylor.com`, with **Enforce HTTPS** on.
