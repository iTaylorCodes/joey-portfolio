import { ImageType } from '@/types/image'
import { ProjectType } from '@/types/project'
import ProjectOverview from '@/components/ProjectOverview/ProjectOverview'

type Homepage = {
  your_name: string
  bio: string
  header_image: {
    data: {
      id: number
      attributes: ImageType
    }
  }
  projects: {
    data: {
      id: number
      attributes: ProjectType
    }[]
  }
}

export default async function Home() {
  const data: any = await getData()
  const homepageData: Homepage = data.data.attributes

  return (
    <main className='homepage page'>
      {homepageData.header_image.data && (
        <div className='header-image'>
          <img
            src={
              process.env.DB_HOST +
              homepageData.header_image.data.attributes.url
            }
            alt={
              homepageData.header_image.data.attributes.alternativeText ?? ''
            }
          />
        </div>
      )}

      <div className='content'>
        <div className='intro'>
          <h1 className='intro-title'>{homepageData.your_name}</h1>
          <p className='intro-description'>{homepageData.bio}</p>
        </div>

        <div className='projects'>
          {homepageData.projects.data.length > 0 &&
            homepageData.projects.data.map(({ attributes: project }, index) => {
              return (
                <ProjectOverview
                  key={index}
                  number={index + 1}
                  project={project}
                />
              )
            })}
        </div>
      </div>
    </main>
  )
}

const getData = async () => {
  const apiUrl = process.env.API_PATH

  const res = await fetch(
    `${apiUrl}/homepage?populate[header_image][populate][0]=*&populate[projects][populate][0]=category&populate[projects][populate][1]=image`
  )
  if (!res.ok) {
    throw new Error('Failed to fetch data')
  }

  return res.json()
}
