import { ProjectType } from '@/types/project'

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
          <img
            src={process.env.DB_HOST + project.image.data.attributes.url}
            className='project-image'
          />
        )}
      </div>
      <div className='project-meta'>
        <label className='project-type'>
          {project.category.data.attributes.title}
        </label>
        <h3 className='project-title'>{project.title}</h3>
        <p className='project-description'>{project.description}</p>
      </div>
    </div>
  )
}
