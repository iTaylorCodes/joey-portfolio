// ─────────────────────────────────────────────────────────────────────────────
// Case-study page (www.designerjoeytaylor.com/project/<key>)
//
// The [projectName] folder name means this one file makes a page for every
// project: /project/wowhead-reimagined, /project/gamer and so on. The part after
// /project/ is the project's key in src/lib/projects.tsx.
//
// From top to bottom:
//   1. "Back to all work", the type label, the project name and description
//   2. Buttons: prototype, Figma file and outside case study (whichever the
//      project has)
//   3. Role, Focus and Outcome
//   4. The project's main picture, with a link to open it full size
//   5. The written case study: each section from `sections`, with its picture
//   6. The original long case-study image, folded away under "View original
//      full case study", if the project has one (caseStudyImage)
//   7. A link back to the other projects
//
// You don't need to edit this file to add or change a case study. Everything
// on the page comes from the project's entry in src/lib/projects.tsx.
// ─────────────────────────────────────────────────────────────────────────────
import Button from '@/app/components/Button/Button'
import { projects } from '@/lib/projects'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import styles from './projectPage.module.scss'

// The site is plain files with no server, so every case-study page is created
// ahead of time, when the site is built. This tells Next.js which pages to
// create: one for each visible project.
export function generateStaticParams() {
  return Object.entries(projects).filter(([, p]) => p.visible).map(([projectName]) => ({ projectName }))
}
// Only the pages listed above exist. Any other /project/... address shows the
// "Page not found" page.
export const dynamicParams = false
interface PropTypes { params: { projectName: string } }

// The browser tab title and search-engine description for each page, for
// example "Gamer case study | Joey Taylor".
export function generateMetadata({ params }: PropTypes) {
  const project = projects[params.projectName]
  return {
    title: project ? `${project.name} case study` : 'Page not found',
    description: project?.description,
  }
}

export default function ProjectPage({ params }: PropTypes) {
  const project = projects[params.projectName]
  if (!project || !project.visible) return notFound()

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <Link className={styles.back} href='/#work'>Back to all work</Link>
        <header className={styles.header}>
          <p className={styles.type}>{project.type}</p>
          <h1>{project.name}</h1>
          <p className={styles.lead}>{project.description}</p>
          {/* 2. Each button only appears if the project has that link.
              They open in a new tab so the portfolio stays open. */}
          <div className={styles.actions}>
            {project.prototypeLink && <Button href={project.prototypeLink} text={project.prototypeLabel ?? 'Try interactive prototype'} variant='primary' newTab />}
            {project.figmaLink && <Button href={project.figmaLink} text='Open Figma exploration' newTab />}
            {project.externalCaseStudyLink && <Button href={project.externalCaseStudyLink} text='Original case study' newTab />}
          </div>
          {/* 3. Role, Focus and Outcome, from the project's role, focus and outcome. */}
          <dl className={styles.facts}>
            <div><dt>Role</dt><dd>{project.role}</dd></div>
            <div><dt>Focus</dt><dd>{project.focus}</dd></div>
            <div><dt>Outcome</dt><dd>{project.outcome}</dd></div>
          </dl>
        </header>
        {/* 4. The project's main picture (its card thumbnail), with a link to
            open it at full size, which helps on phones. */}
        <figure className={styles.cover}>
          <Image src={project.images[0]} alt={`${project.name} project preview`} priority />
          <figcaption><a href={project.images[0].src} target='_blank' rel='noopener noreferrer'>Open full-size preview</a></figcaption>
        </figure>
        {/* 5. The written case study: one block per entry in `sections`. Tall
            pictures (phone screens) get a narrower layout than wide ones. */}
        <div className={styles.story}>
          {project.sections.map((section, index) => (
            <section key={section.heading} id={`section-${index + 1}`} className={styles.section}>
              <div className={styles.sectionCopy}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.points && <ul>{section.points.map((point) => <li key={point}>{point}</li>)}</ul>}
              </div>
              {section.image && (
                <figure className={`${styles.figure} ${section.image.width < section.image.height ? styles.mobile : ''}`}>
                  <Image src={section.image} alt={section.imageAlt ?? section.heading} />
                  {/* Full-size wireframes and screenshots remain readable on smaller screens. */}
                  <figcaption>
                    {section.caption && <span>{section.caption} </span>}
                    <a href={section.image.src} target='_blank' rel='noopener noreferrer' aria-label={`Open full-size image: ${section.heading}`}>Open full size</a>
                  </figcaption>
                </figure>
              )}
            </section>
          ))}
        </div>
        {/* 6. The original long case-study image, hidden until "View original
            full case study" is clicked. loading='lazy' means visitors only
            download this large image if they open it. */}
        {project.caseStudyImage && (
          <details className={styles.original}>
            <summary>View original full case study and visual documentation</summary>
            <p>The original presentation is preserved below. Open it separately for full-size viewing.</p>
            <Button href={project.caseStudyImage.src} text='Open full-resolution image' newTab />
            {/* The source is a long, unchanged presentation image. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={project.caseStudyImage.src} width={project.caseStudyImage.width} height={project.caseStudyImage.height} loading='lazy' alt={`Original ${project.name} visual case study. Read the text summary above for the project overview.`} />
          </details>
        )}
        {/* 7. The way back to the other projects. */}
        <div className={styles.end}>
          <h2>Explore more of my work.</h2>
          <Button href='/#work' text='Back to selected projects' />
        </div>
      </div>
    </main>
  )
}
