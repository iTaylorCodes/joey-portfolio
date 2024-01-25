import image from '@/lib/assets/images/graphic1.png'
import { Projects } from '@/types/project'
import { StaticImageData } from 'next/image'
import { designer } from './designerData'
import { projects } from './projects'

export interface HomepageData {
  headerImage: StaticImageData
  headerImageAlt: string
  introduction: string
  projects: Projects
}

export const homepageData: HomepageData = {
  headerImage: image,
  headerImageAlt: 'Designer Graphic',
  introduction: `I'm ${designer.firstName}, a UI/UX designer based in ${designer.location}. With a background in customer experiences and a drive for exploration and innovation, I design user-centric digital products.`,
  projects: projects,
}
