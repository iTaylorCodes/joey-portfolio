// ─────────────────────────────────────────────────────────────────────────────
// About page content
//
// The big title and the closing greeting on the About page. Joey's photo, bio
// and résumé link are in src/lib/designerData.tsx.
// ─────────────────────────────────────────────────────────────────────────────

import { designer } from './designerData'

// The list of what this file must contain. You don't need to change it.
export interface AboutPageData {
  title: string
  // Shown at the bottom of the page, after the bio.
  greeting: string
}

export const aboutPageData: AboutPageData = {
  // ${designer.firstName} fills in Joey's first name.
  title: `Hello, I’m ${designer.firstName}.`,
  // Shown at the bottom of the page, after the bio.
  greeting: `Let’s build something useful together.`,
}

