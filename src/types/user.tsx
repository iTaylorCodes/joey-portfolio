// ─────────────────────────────────────────────────────────────────────────────
// What Joey's details are made of
//
// A checklist for src/lib/designerData.tsx: it lists every detail and what
// kind of value each one takes. A ? after a name means that detail is optional.
// ─────────────────────────────────────────────────────────────────────────────

import { StaticImageData } from 'next/image'

export interface User {
  firstName: string
  lastName: string
  fullName: string
  image?: StaticImageData
  location: string
  bio: string
  resumeLink?: string
  contact: {
    Email: string
    LinkedIn: string
    // Any other contact methods, for example Dribbble: 'https://…'
    [key: string]: string
  }
}
