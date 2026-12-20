// Project data for homepage cards and readable, statically generated case studies.
import { StaticImageData } from 'next/image'

export interface StudySection {
  heading: string
  paragraphs: string[]
  points?: string[]
  image?: StaticImageData
  imageAlt?: string
  caption?: string
}

export interface Project {
  name: string
  images: StaticImageData[]
  type: string
  description: string
  role: string
  focus: string
  outcome: string
  sections: StudySection[]
  caseStudyImage?: StaticImageData
  externalCaseStudyLink?: string
  liveProjectLink?: string
  prototypeLink?: string
  prototypeLabel?: string
  figmaLink?: string
  featured?: boolean
  visible: boolean
}

export interface Projects {
  [key: string]: Project
}
