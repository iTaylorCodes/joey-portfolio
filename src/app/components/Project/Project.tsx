// ─────────────────────────────────────────────────────────────────────────────
// Project card
//
// One project on the homepage: its thumbnail image on one side, and its name,
// type, description and buttons on the other.
//
// You don't need to edit this file to add or change a project. The words,
// images and links all come from src/lib/projects.tsx.
// ─────────────────────────────────────────────────────────────────────────────

import Button from '@/app/components/Button/Button'
import { Project } from '@/types/project'
import Image from 'next/image'
import styles from './Project.module.scss'

interface PropTypes {
  // The project's details, from src/lib/projects.tsx.
  project: Project
  // The project's short ID: its key in src/lib/projects.tsx (for example
  // 'gamer'). It's used to build the address of its case-study page,
  // /project/gamer.
  slug: string
}

const Project = ({ project, slug }: PropTypes) => {
  // Where "View Case Study" goes. If the project has an outside case study
  // (like Harp's Google Doc), go there. Otherwise, go to the project's own
  // page on this site.
  const caseStudyHref = project.externalCaseStudyLink ?? `/project/${slug}`

  return (
    <div className={styles.project}>
      {/* Left column (top on phones): the thumbnail image or images. */}
      <div className={styles['col-1']}>
        <div className={styles.images}>
          {project.images.map((image, index) => (
            <Image
              src={image}
              // A short description for screen readers and search engines.
              alt={`${project.name}: ${project.type}`}
              className={styles.image}
              key={index}
            />
          ))}
        </div>
      </div>

      {/* Right column (bottom on phones): the text and buttons. */}
      <div className={styles['col-2']}>
        <div className={styles.meta}>
          <h2 className={styles.name}>{project.name}</h2>
          <p className={styles.type}>{project.type}</p>
          <p className={styles.description}>{project.description}</p>
        </div>

        <div className={styles['btn-container']}>
          <Button
            href={caseStudyHref}
            text='View Case Study'
            // Outside case studies open in a new tab, so the portfolio stays open.
            newTab={Boolean(project.externalCaseStudyLink)}
          />
          {/* Only shown when the project has a liveProjectLink. */}
          {project.liveProjectLink && (
            <Button href={project.liveProjectLink} text='View Live Project' newTab />
          )}
        </div>
      </div>
    </div>
  )
}

export default Project
