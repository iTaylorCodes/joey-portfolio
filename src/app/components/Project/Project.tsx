// A reusable project card. The featured project has a wider layout; all cards
// link to an accessible case-study page rather than directly to a long image.
import Button from '@/app/components/Button/Button'
import { Project } from '@/types/project'
import Image from 'next/image'
import Link from 'next/link'
import styles from './Project.module.scss'

interface PropTypes { project: Project; slug: string }

export default function Project({ project, slug }: PropTypes) {
  const href = `/project/${slug}`
  return (
    <article className={`${styles.project} ${project.featured ? styles.featured : ''}`}>
      <Link className={styles.imageLink} href={href} aria-label={`Read ${project.name} case study`}>
        <Image src={project.images[0]} alt={`${project.name} interface preview`} className={styles.image} />
      </Link>
      <div className={styles.copy}>
        <p className={styles.type}>{project.type}</p>
        <h3 className={styles.name}><Link href={href}>{project.name}</Link></h3>
        <p className={styles.description}>{project.description}</p>
        <div className={styles.actions}>
          <Button href={href} text='View case study' variant={project.featured ? 'primary' : 'outline'} />
          {project.featured && project.prototypeLink && (
            <Button href={project.prototypeLink} text={project.prototypeLabel ?? 'Try prototype'} newTab />
          )}
        </div>
      </div>
    </article>
  )
}
