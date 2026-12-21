// ─────────────────────────────────────────────────────────────────────────────
// Project card
//
// One project in "Selected work" on the homepage: its thumbnail, type label,
// name, description and buttons. The featured project (featured: true) gets a
// bigger, wider card and also shows its prototype button.
//
// The image, the name and "View case study" all go to the project's own page at
// /project/<key>.
//
// You don't need to edit this file to add or change a project. The words,
// images and links all come from src/lib/projects.tsx.
// ─────────────────────────────────────────────────────────────────────────────
import Button from '@/app/components/Button/Button'
import { Project } from '@/types/project'
import Image from 'next/image'
import Link from 'next/link'
import styles from './Project.module.scss'

// What the card needs: the project's details from projects.tsx, and its key
// (slug), which is the end of its web address.
interface PropTypes { project: Project; slug: string }

export default function Project({ project, slug }: PropTypes) {
  const href = `/project/${slug}`
  return (
    <article className={`${styles.project} ${project.featured ? styles.featured : ''}`}>
      {/* The thumbnail, which also links to the case study. */}
      <Link className={styles.imageLink} href={href} aria-label={`Read ${project.name} case study`}>
        <Image src={project.images[0]} alt={`${project.name} interface preview`} className={styles.image} />
      </Link>
      <div className={styles.copy}>
        <p className={styles.type}>{project.type}</p>
        <h3 className={styles.name}><Link href={href}>{project.name}</Link></h3>
        <p className={styles.description}>{project.description}</p>
        <div className={styles.actions}>
          <Button href={href} text='View case study' variant={project.featured ? 'primary' : 'outline'} />
          {/* Only the featured card shows a prototype button. Other projects'
              prototypes are on their case-study pages. */}
          {project.featured && project.prototypeLink && (
            <Button href={project.prototypeLink} text={project.prototypeLabel ?? 'Try prototype'} newTab />
          )}
        </div>
      </div>
    </article>
  )
}
