// ─────────────────────────────────────────────────────────────────────────────
// What a project is made of
//
// This is a checklist for src/lib/projects.tsx: it lists every detail a project
// can have and what kind of value each one takes. If a project is missing a
// required detail, or has a typo in a name, the build stops with an error that
// points at the problem, before anything goes live.
//
// A ? after a name means that detail is optional. string means text in quotes;
// string[] means a list of texts in square brackets; StaticImageData means an
// image imported at the top of projects.tsx. What each detail does is explained
// at the top of src/lib/projects.tsx.
//
// You only need to change this file to add a new kind of detail to projects.
// ─────────────────────────────────────────────────────────────────────────────
import { StaticImageData } from 'next/image'

// One block of a written case study: a heading, its paragraphs, and optionally
// a bulleted list and a picture.
export interface StudySection {
  heading: string
  paragraphs: string[]
  points?: string[]
  image?: StaticImageData
  imageAlt?: string
  caption?: string
}

// One project: its card on the homepage and its case-study page.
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

// All the projects, each under its short key (for example 'gamer').
export interface Projects {
  [key: string]: Project
}
