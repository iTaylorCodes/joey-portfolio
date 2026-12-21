// ─────────────────────────────────────────────────────────────────────────────
// Menu links
//
// The links in the bar at the top of every page. The same list is used on
// computers and in the phone menu. Each line is
//   Label shown: '/address',
// and the links appear in the order listed. A label with a space or accent in
// it needs quotes: 'Case studies': '/work',
// ─────────────────────────────────────────────────────────────────────────────

// The checklist for the list below: a label, then the address it goes to.
export interface NavData { [key: string]: string }

export const navigationData: NavData = {
  Work: '/',
  About: '/about',
  Resume: '/resume',
  Contact: '/contact',
}

// An older name for the same list, kept so nothing that still uses it breaks.
export const navigationDataSimplified = navigationData
