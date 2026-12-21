# Joey Taylor's portfolio site

Instructions for AI coding assistants (Claude, ChatGPT/Codex and others)
working on this repo. `CLAUDE.md` points here, so every assistant reads the
same file: edit this one, not `CLAUDE.md`.

This repo is the portfolio site for Joey Taylor, a UX/UI designer, live at
https://www.designerjoeytaylor.com. Joey updates it with AI assistants. Anything
pushed to `main` goes live automatically about a minute later, so treat
every push to `main` as publishing.

Joey is a designer, not a developer. When you work with him:

- Explain what you changed in plain words, and what he'll see on the site.
- Before pushing, tell him which pages changed and check them in the local preview.
- Every file starts with a plain-English comment saying what it does, and the
  code has comments explaining what each part is for. Keep them accurate:
  update a comment when you change the code it describes, and add comments in
  the same style to anything new.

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
- `case-studies/`: the long case-study images (`.jpg`) shown on `/project/<key>`.
- `icons/`: contact icons.

Fonts: headings use EB Garamond (`$heading-font`, installed from npm as `@fontsource/eb-garamond`); body text uses Lato (installed through `@fontsource/lato`). Both are loaded in `src/app/layout.tsx`. Don't add font files to the repo unless their license allows it.

Styles are SCSS: shared ones in `src/styles/`, and each page or component has a
`.module.scss` file next to it.

## Projects

Each entry in `src/lib/projects.tsx` is one project card on the homepage, in
the order listed. The featured project is identified by `featured: true`. Its key (for example `gamer`) is the end of the project's web
address (`/project/gamer`), so use lowercase letters and dashes only. The
`name` shown on the card can be anything.

- Every visible project has a readable page at `/project/<key>` with structured sections, role, focus and outcome.
- `caseStudyImage`: preserves an optional original long case-study image, with a full-resolution link.
- `externalCaseStudyLink`: links to an optional original external case study (Harp uses a Google Doc).
- `prototypeLink` (optional) adds a "Try Prototype" button on its page. `liveProjectLink` (optional) adds "View Live Project" to the card.
- `visible: false` hides a project without deleting it.

## Images

GitHub Pages serves images exactly as they are, with no resizing, so add
images at a sensible size:

- Thumbnails and photos: about 2000 px wide at most, saved as `.webp` (quality around 85). Keep each one under about 300 KB.
- Case-study images: save as high-quality `.jpg` at their full width (quality around 88), so the text stays readable. Keep each under about 10 MB. JPEG has no transparency, so fill transparent areas with the site background, `#f9f7f0`.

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
- `src/app/layout.tsx` wraps every page (navbar, fonts, link-preview details), and `src/app/not-found.tsx` becomes `404.html`.
- Buttons are links: use `<Button href=… text=… />` from `src/app/components/Button`, never a `<button>` inside an `<a>`. Links to other websites get `newTab`.
- Each page sets its browser tab title with `export const metadata = { title: '…' }`.
- The custom domain is set in the repo's Settings → Pages. Don't add a `CNAME` file.

## Things to know

- Joey's title is written **UX/UI** everywhere ("UX/UI designer"), never "UI/UX". Keep new text, page titles and the résumé consistent with that. The `uiux` in his email address and LinkedIn link is part of those addresses; leave it as is.
- The bio in `src/lib/designerData.tsx` is HTML: each paragraph goes in `<p>…</p>`.
- A new contact method needs an icon in `src/lib/assets/icons/` and an entry in `contactIcons` in `src/app/components/Footer/Footer.tsx`, or it won't appear in the footer.
- Navigation uses dark teal/neutral text and visible keyboard focus. Keep contrast and mobile menu behavior accessible.

## Rules

- This repo is public. Never commit passwords, API keys, phone numbers or other private details.
- Keep commits small, with a clear message about what changed on the site (for example "Update bio" or "Add Harp case study").

