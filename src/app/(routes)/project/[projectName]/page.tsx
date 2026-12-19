import PrototypeButton from '@/app/components/PrototypeButton/PrototypeButton'
import { projects } from '@/lib/projects'
import { notFound } from 'next/navigation'
import styles from './projectPage.module.scss'

// The site is plain static files, so a page is built ahead of time for each
// project that has a case-study image. Projects with an external case study
// (externalCaseStudyLink) link straight to it and get no page here.
export const dynamicParams = false

export function generateStaticParams() {
  return Object.entries(projects)
    .filter(([, project]) => project.caseStudyImage)
    .map(([projectName]) => ({ projectName }))
}

interface PropTypes {
  params: { projectName: string }
}

export default function ProjectPage({ params }: PropTypes) {
  const projectName = params.projectName

  const project = projects[projectName]

  if (!project || !project.caseStudyImage) {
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
          src={project.caseStudyImage.src}
          alt={`${project.name} case study`}
          className={styles['case-study-image']}
        />
      </div>
    </main>
  )
}
