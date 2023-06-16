import { ProjectType } from '@/types/project'
import Image from 'next/image'

export default function ProjectOverview({
  number,
  project,
}: {
  number: number
  project: ProjectType
}) {
  return (
    <div className='project-overview'>
      <div className='project-header'>
        <label className='project-number'>
          {number > 9 ? number : `0${number}`}
        </label>
        {project.image.data && (
          <div className='project-image-container'>
            {project.link ? (
              <a href={project.link} className='project-link' target='_blank'>
                <Image
                  src={process.env.DB_HOST + project.image.data.attributes.url}
                  alt={project.image.data.attributes.alternativeText ?? ''}
                  fill
                  className='project-image'
                />
              </a>
            ) : (
              <Image
                src={process.env.DB_HOST + project.image.data.attributes.url}
                alt={project.image.data.attributes.alternativeText ?? ''}
                fill
                className='project-image'
              />
            )}
          </div>
        )}
      </div>
      <div className='project-meta'>
        <label className='project-type'>
          {project.category.data.attributes.title}
        </label>
        <h3 className='project-title'>
          {project.link ? (
            <a href={project.link} className='project-link' target='_blank'>
              {project.title}
            </a>
          ) : (
            project.title
          )}
        </h3>
        <p className='project-description'>{project.description}</p>
      </div>
    </div>
  )
}
