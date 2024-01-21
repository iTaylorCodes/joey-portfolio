import { StaticImageData } from 'next/image'

export interface Project {
  name: string
  images: StaticImageData[]
  type: string
  description: string
  caseStudyImage?: StaticImageData
  externalCaseStudyLink?: string
  liveProjectLink?: string
  prototypeLink?: string
  visible: boolean
}

export interface Projects {
  [key: string]: Project
}
