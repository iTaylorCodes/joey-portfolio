// Readable case-study pages for every project. Original full-size presentations
// remain accessible, and all routes are generated at build time for GitHub Pages.
import Button from '@/app/components/Button/Button'
import { projects } from '@/lib/projects'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import styles from './projectPage.module.scss'

export function generateStaticParams() {
  return Object.entries(projects).filter(([, p]) => p.visible).map(([projectName]) => ({ projectName }))
}
export const dynamicParams = false
interface PropTypes { params: { projectName: string } }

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
          <div className={styles.actions}>
            {project.prototypeLink && <Button href={project.prototypeLink} text={project.prototypeLabel ?? 'Try interactive prototype'} variant='primary' newTab />}
            {project.figmaLink && <Button href={project.figmaLink} text='Open Figma exploration' newTab />}
            {project.externalCaseStudyLink && <Button href={project.externalCaseStudyLink} text='Original case study' newTab />}
          </div>
          <dl className={styles.facts}>
            <div><dt>Role</dt><dd>{project.role}</dd></div>
            <div><dt>Focus</dt><dd>{project.focus}</dd></div>
            <div><dt>Outcome</dt><dd>{project.outcome}</dd></div>
          </dl>
        </header>
        {/* Provide a readable full-resolution preview, especially on phones. */}
        <figure className={styles.cover}>
          <Image src={project.images[0]} alt={`${project.name} project preview`} priority />
          <figcaption><a href={project.images[0].src} target='_blank' rel='noopener noreferrer'>Open full-size preview</a></figcaption>
        </figure>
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
        <div className={styles.end}>
          <h2>Explore more of my work.</h2>
          <Button href='/#work' text='Back to selected projects' />
        </div>
      </div>
    </main>
  )
}
