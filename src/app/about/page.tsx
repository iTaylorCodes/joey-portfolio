import { ImageType } from '@/types/image'
import { LinkType } from '@/types/link'
import { HobbyType } from '@/types/hobby'
import Image from 'next/image'
import Hobby from '@/components/Hobby/Hobby'

type AboutPage = {
  about_me_emoji: string
  im_currently_a: string
  header_image: {
    data: {
      id: number
      attributes: ImageType
    }
  }
  contact_links: LinkType[]
  hobbies: {
    data: {
      id: number
      attributes: HobbyType
    }[]
  }
}

export default async function AboutPage() {
  const data: any = await getData()
  const aboutPageData: AboutPage = data.data.attributes

  return (
    <main className='about-page page'>
      {aboutPageData.header_image.data && (
        <div className='header-image-container'>
          <Image
            src={
              process.env.DB_HOST +
              aboutPageData.header_image.data.attributes.url
            }
            alt={
              aboutPageData.header_image.data.attributes.alternativeText ?? ''
            }
            fill
          />
        </div>
      )}

      <div className='content'>
        <div className='contact-links'>
          {aboutPageData.contact_links.map((link, index) => {
            return (
              <a key={index} href={link.url} className='contact-link'>
                {link.name}
              </a>
            )
          })}
        </div>

        <div className='about-section'>
          <label className='about-emoji'>{aboutPageData.about_me_emoji}</label>
          <p className='about-description'>
            I&apos;m currently a
            <span className='currently'>{` ${aboutPageData.im_currently_a}`}</span>
          </p>
        </div>

        <div className='chat-section'>
          <p className='chat-label'>Chat with me about...</p>
          <div className='hobbies'>
            {aboutPageData.hobbies.data.map(({ attributes: hobby }, index) => {
              return <Hobby key={index} hobby={hobby} />
            })}
          </div>
        </div>
      </div>
    </main>
  )
}

const getData = async () => {
  const apiUrl = process.env.API_PATH

  const res = await fetch(
    `${apiUrl}/about-page?populate[header_image][populate][0]=*&populate[contact_links][populate][0]=*&populate[hobbies][populate][0]=*`
  )
  if (!res.ok) {
    throw new Error('Failed to fetch data')
  }

  return res.json()
}
