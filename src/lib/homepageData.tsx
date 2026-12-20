// ─────────────────────────────────────────────────────────────────────────────
// Homepage content
//
// The featured project screenshot and the introduction paragraph
// under it. The project cards come from src/lib/projects.tsx.
// ─────────────────────────────────────────────────────────────────────────────

// The featured project screenshot. It's also the picture used in
// link previews when someone shares the site (see src/app/layout.tsx).
import image from '@/lib/assets/images/wowhead-dashboard.webp'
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
  headerImageAlt: 'Wowhead Reimagined grayscale character-aware homepage wireframe',
  // The introduction paragraph. ${designer.firstName} and ${designer.location}
  // fill in Joey's first name and city from src/lib/designerData.tsx.
  introduction: `I’m ${designer.firstName}, a UX/UI designer in ${designer.location}. I turn complex information into approachable digital experiences, with a background in customer experience and a passion for games.`,
  // All the projects from src/lib/projects.tsx. You don't need to change this.
  projects: projects,
}

