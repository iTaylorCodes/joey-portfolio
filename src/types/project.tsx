// ─────────────────────────────────────────────────────────────────────────────
// What a project is made of
//
// This is a checklist for src/lib/projects.tsx: it lists every detail a
// project can have, and what kind of value each one takes. If a project is
// missing a required detail, or has a typo in a name, the build stops with an
// error pointing at the problem, before anything goes live.
//
// A ? after a name means that detail is optional.
// You only need to change this file to add a new kind of detail to projects.
// ─────────────────────────────────────────────────────────────────────────────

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

// All the projects, each under its short key (for example 'gamer').
export interface Projects {
  [key: string]: Project
}
