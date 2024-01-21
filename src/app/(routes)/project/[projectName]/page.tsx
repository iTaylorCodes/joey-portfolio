import PrototypeButton from '@/app/components/PrototypeButton/PrototypeButton'
import { projects } from '@/lib/projects'
import { notFound } from 'next/navigation'
import styles from './projectPage.module.scss'

interface PropTypes {
  params: { projectName: string }
}

export default function ProjectPage({ params }: PropTypes) {
  const projectName = params.projectName

  const project = projects[projectName]

  if (!project) {
    return notFound()
  }

  return (
    <main className={styles['project-page']}>
      {project.prototypeLink && (
        <div className={styles['prototype-btn-container']}>
          <a href={project.prototypeLink}>
            <PrototypeButton buttonText='Try Prototype' />
          </a>
        </div>
      )}
      <div className={styles['case-study-image-container']}>
        <img
          src={project.caseStudyImage!.src}
          className={styles['case-study-image']}
        />
      </div>
    </main>
  )
}
