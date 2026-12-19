# Joey Taylor's portfolio site

This repo is the portfolio site for Joey Taylor, a UI/UX designer, live at
https://www.designerjoeytaylor.com. Joey updates it with Claude. Anything
pushed to `main` goes live automatically about a minute later, so treat
every push to `main` as publishing.

## Where things live

All of the site's words, links and images are in `src/lib/`. Most changes
only touch these files, not the page components.

| To change…                                         | Edit                          |
| -------------------------------------------------- | ----------------------------- |
| Name, location, bio, résumé link, email, LinkedIn  | `src/lib/designerData.tsx`    |
| The homepage intro and header graphic              | `src/lib/homepageData.tsx`    |
| Projects (name, type, description, images, links)  | `src/lib/projects.tsx`        |
| About page                                         | `src/lib/aboutPageData.tsx`   |
| Contact page                                       | `src/lib/contactPageData.tsx` |
| Menu links                                         | `src/lib/navigationData.tsx`  |

Images are in `src/lib/assets/`:

- `images/`: homepage project thumbnails and Joey's photo.
- `case-studies/`: the long case-study images shown on `/project/<name>`.
- `icons/`: contact icons.

Styles are SCSS: shared ones in `src/styles/`, and each page or component has a
`.module.scss` file next to it.

## Projects

Each entry in `src/lib/projects.tsx` is one project card on the homepage. Its
key (for example `gamer`) must be the project's `name` in lowercase, because the
"View Case Study" button links to `/project/<lowercase name>`.

- `caseStudyImage`: the project gets its own page at `/project/<key>` showing that image.
- `externalCaseStudyLink`: the button opens that link instead (Harp uses a Google Doc), and no page is built.
- Give every project one of the two.
- `prototypeLink` (optional) adds a "Try Prototype" button on its page. `liveProjectLink` (optional) adds "View Live Project" to the card.
- `visible: false` hides a project without deleting it.

## Images

GitHub Pages serves images exactly as they are, with no resizing, so add
images at a sensible size:

- Thumbnails and photos: about 2000 px wide at most, saved as `.webp` (quality around 85). Keep each one under about 300 KB.
- Case-study images: keep the text readable. They are long and can be large, but anything over about 10 MB makes the page slow on phones.

To convert an image, use Pillow, for example:
`python3 -c "from PIL import Image; im=Image.open('in.png'); im.thumbnail((2000, 20000)); im.save('out.webp', quality=85)"`

## Checking a change before pushing

```bash
npm install        # first time only
npm run dev        # preview at http://localhost:3000
npm run lint
npm run build      # must pass: this is what the deploy runs
```

`npm run build` writes the finished site to `out/`. If it fails, the deploy
fails too and the live site stays on the previous version. Run it before
every push.

## How deploying works

- `.github/workflows/deploy.yml` runs on every push to `main`: install, lint, build, then publish `out/` to GitHub Pages.
- Progress and errors are on the repo's **Actions** tab.
- The site is a static export (`output: 'export'` in `next.config.js`), so there is no server. Don't add API routes, server actions, middleware, `next/image` optimization or anything that needs a server at request time, because the build will fail.
- A new dynamic route needs `generateStaticParams`, as `src/app/(routes)/project/[projectName]/page.tsx` has.
- The custom domain is set in the repo's Settings → Pages. Don't add a `CNAME` file.

## Rules

- This repo is public. Never commit passwords, API keys, phone numbers or other private details.
- Keep commits small, with a clear message about what changed on the site (for example "Update bio" or "Add Harp case study").
