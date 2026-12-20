// ─────────────────────────────────────────────────────────────────────────────
// Case-study page (www.designerjoeytaylor.com/project/<name>)
//
// One page per project, showing its long case-study image, plus a
// "Try Prototype" button if the project has a prototype link.
//
// The [projectName] folder name means this one file makes a page for each
// project: /project/gamer, /project/savr and so on. The part after /project/
// is the project's key in src/lib/projects.tsx.
//
// You don't need to edit this file to add a project. Add it to
// src/lib/projects.tsx with a caseStudyImage, and its page is created when the
// site is built.
// ─────────────────────────────────────────────────────────────────────────────

import Button from '@/app/components/Button/Button'
import { projects } from '@/lib/projects'
import { notFound } from 'next/navigation'
import styles from './projectPage.module.scss'

// The site is plain files with no server, so every case-study page has to be
// created ahead of time, when the site is built. This list tells Next.js which
// pages to create: one for each project that has a case-study image. Projects
// whose case study lives elsewhere (externalCaseStudyLink, like Harp's Google
// Doc) link straight there instead, so they get no page here.
export function generateStaticParams() {
  return Object.entries(projects)
    .filter(([, project]) => project.caseStudyImage)
    .map(([projectName]) => ({ projectName }))
}

// Only the pages listed above exist. Any other /project/... address shows the
// "Page not found" page.
export const dynamicParams = false

interface PropTypes {
  params: { projectName: string }
}

// The browser tab title for each case-study page, for example
// "Gamer case study | Joey Taylor".
export function generateMetadata({ params }: PropTypes) {
  const project = projects[params.projectName]
  return { title: project ? `${project.name} case study` : 'Page not found' }
}

export default function ProjectPage({ params }: PropTypes) {
  const project = projects[params.projectName]

  if (!project || !project.caseStudyImage) {
    return notFound()
  }

  return (
    <main className={styles['project-page']}>
      {/* The page's main heading, hidden on screen (the case-study image
          already shows the title) but read by screen readers and search engines. */}
      <h1 className='visually-hidden'>
        {project.name}: {project.type}
      </h1>

      {/* The "Try Prototype" button, which stays pinned to the top right
          corner while scrolling. Only shown when the project has a prototypeLink. */}
      {project.prototypeLink && (
        <div className={styles['prototype-btn-container']}>
          <Button href={project.prototypeLink} text='Try Prototype' variant='primary' newTab />
        </div>
      )}

      {/* The case-study image, stretched to the full width of the screen.
          It's a plain <img> rather than Next.js's <Image> so the very tall
          image loads as-is. */}
      <div className={styles['case-study-image-container']}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.caseStudyImage.src}
          width={project.caseStudyImage.width}
          height={project.caseStudyImage.height}
          alt={`${project.name} case study`}
          className={styles['case-study-image']}
        />
      </div>
    </main>
  )
}
