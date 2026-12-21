// ─────────────────────────────────────────────────────────────────────────────
// Homepage content
//
// The introduction paragraph on the homepage, and the picture used when someone
// shares a link to the site. The project cards come from src/lib/projects.tsx.
// The homepage headline is written in src/app/(routes)/(homepage)/page.tsx.
// ─────────────────────────────────────────────────────────────────────────────

// The share image: the picture in the preview card that appears when someone
// shares a link to the site on LinkedIn, iMessage, Slack and so on (see
// src/app/layout.tsx). It's the illustration of a designer typing at a
// computer. The homepage also shows that illustration beside the introduction,
// but that's set separately, in src/app/(routes)/(homepage)/page.tsx, so the
// two can be changed independently.
//
// To change it, use a .png or .jpg (some apps, including LinkedIn, don't show
// .webp previews), ideally 1200 × 630 px, since previews are about twice as
// wide as they are tall. Apps keep old previews for a while; LinkedIn's
// Post Inspector (linkedin.com/post-inspector) refreshes theirs.
import shareImage from '@/lib/assets/images/graphic1.png'
import { Projects } from '@/types/project'
import { StaticImageData } from 'next/image'
import { designer } from './designerData'
import { projects } from './projects'

// The list of what this file must contain. You don't need to change it.
export interface HomepageData {
  shareImage: StaticImageData
  shareImageAlt: string
  introduction: string
  projects: Projects
}

export const homepageData: HomepageData = {
  shareImage: shareImage,
  // A short description of the share image, for people using screen readers.
  shareImageAlt: 'Illustration of a designer working at a computer',
  // The introduction paragraph. ${designer.firstName} and ${designer.location}
  // fill in Joey's first name and city from src/lib/designerData.tsx.
  introduction: `I’m ${designer.firstName}, a UX/UI designer in ${designer.location}. I turn complex information into approachable digital experiences, with a background in customer experience and a passion for games.`,
  // All the projects from src/lib/projects.tsx. You don't need to change this.
  projects: projects,
}

