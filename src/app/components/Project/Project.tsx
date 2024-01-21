import Button from '@/app/components/Button/Button'
import { Project } from '@/types/project'
import Image from 'next/image'
import styles from './Project.module.scss'

interface PropTypes {
  project: Project
}

const Project = ({ project }: PropTypes) => {
  return (
    <div className={styles.project}>
      <div className={styles['col-1']}>
        <div className={styles.images}>
          {project.images.map((image, index) => (
            <Image
              src={image}
              alt={`${project.name} Image ${index + 1}`}
              className={styles.image}
              key={index}
            />
          ))}
        </div>
      </div>

      <div className={styles['col-2']}>
        <div className={styles.meta}>
          <h3 className={styles.name}>{project.name}</h3>
          <label className={styles.type}>{project.type}</label>
          <p className={styles.description}>{project.description}</p>
        </div>

        <div className={styles['btn-container']}>
          <a
            href={
              project.externalCaseStudyLink
                ? project.externalCaseStudyLink
                : `/project/${project.name.toLowerCase()}`
            }
            target={project.externalCaseStudyLink ? '_blank' : '_self'}
          >
            <Button buttonText='View Case Study' />
          </a>
          {project.liveProjectLink && (
            <a href={project.liveProjectLink} target='_blank'>
              <Button buttonText='View Live Project' />
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

export default Project
