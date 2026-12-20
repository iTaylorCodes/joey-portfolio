// ─────────────────────────────────────────────────────────────────────────────
// Menu links
//
// The links in the bar at the top of every page. Each line is
//   'Words shown': '/address',
// The links appear in the order they're listed here.
// ─────────────────────────────────────────────────────────────────────────────

type LinkName = string
type LinkDestination = string

export interface NavData {
  [key: LinkName]: LinkDestination
}

// The row of links shown on wider screens (tablets and computers).
export const navigationData: NavData = {
  'My Projects': '/',
  'About Me': '/about',
  'Contact Me': '/contact',
}

// The shorter names used in the full-screen menu on phones.
// Keep this list in step with the one above.
export const navigationDataSimplified: NavData = {
  Projects: '/',
  About: '/about',
  Contact: '/contact',
}
