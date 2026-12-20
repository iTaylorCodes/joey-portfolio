// ─────────────────────────────────────────────────────────────────────────────
// Homepage content
//
// The illustration at the top of the homepage and the introduction paragraph
// under it. The project cards come from src/lib/projects.tsx.
// ─────────────────────────────────────────────────────────────────────────────

// The illustration at the top of the homepage. It's also the picture used in
// link previews when someone shares the site (see src/app/layout.tsx).
import image from '@/lib/assets/images/graphic1.png'
import { Projects } from '@/types/project'
import { StaticImageData } from 'next/image'
import { designer } from './designerData'
import { projects } from './projects'

// The list of what this file must contain. You don't need to change it.
export interface HomepageData {
  headerImage: StaticImageData
  headerImageAlt: string
  introduction: string
  projects: Projects
}

export const homepageData: HomepageData = {
  headerImage: image,
  // A short description of the illustration, read by screen readers.
  headerImageAlt: 'Illustration of a designer working at a computer',
  // The introduction paragraph. ${designer.firstName} and ${designer.location}
  // fill in Joey's first name and city from src/lib/designerData.tsx.
  introduction: `I'm ${designer.firstName}, a UI/UX designer based in ${designer.location}. With a background in customer experiences and a drive for exploration and innovation, I design user-centric digital products.`,
  // All the projects from src/lib/projects.tsx. You don't need to change this.
  projects: projects,
}
