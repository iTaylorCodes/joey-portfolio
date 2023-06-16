import { ImageType } from '@/types/image'
import { ProjectType } from '@/types/project'
import Image from 'next/image'
import ProjectOverview from '@/components/ProjectOverview/ProjectOverview'

type DesignPage = {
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

export default async function DesignPage() {
  const data: any = await getData()
  const designPageData: DesignPage = data.data.attributes

  return (
    <main className='design-page page'>
      {designPageData.header_image.data && (
        <div className='header-image-container'>
          <Image
            src={
              process.env.DB_HOST +
              designPageData.header_image.data.attributes.url
            }
            alt={
              designPageData.header_image.data.attributes.alternativeText ?? ''
            }
            fill
          />
        </div>
      )}

      <div className='content'>
        <div className='projects'>
          {designPageData.projects.data.map(
            ({ attributes: project }, index) => {
              return (
                <ProjectOverview
                  key={index}
                  number={index + 1}
                  project={project}
                />
              )
            }
          )}
        </div>
      </div>
    </main>
  )
}

const getData = async () => {
  const apiUrl = process.env.API_PATH

  const res = await fetch(
    `${apiUrl}/design-page?populate[header_image][populate][0]=*&populate[projects][populate][0]=category&populate[projects][populate][1]=image`
  )
  if (!res.ok) {
    throw new Error('Failed to fetch data')
  }

  return res.json()
}
