import Button from '@/app/components/Button/Button'
import { aboutPageData } from '@/lib/aboutPageData'
import { designer } from '@/lib/designerData'
import Image from 'next/image'
import styles from './aboutPage.module.scss'

export default function AboutPage() {
  const pageData = aboutPageData

  return (
    <main className={styles['about-page']}>
      <div className={styles.header}>
        <div className={styles['col-1']}>
          {designer.image && (
            <div className={styles['image-container']}>
              <Image
                src={designer.image}
                alt={`Image of ${designer.fullName}`}
                className={styles.image}
              />
            </div>
          )}

          {designer.resumeLink && (
            <div className={styles['btn-container']}>
              <a href={designer.resumeLink} target='_blank'>
                <Button buttonText='View Resume' />
              </a>
            </div>
          )}
        </div>

        <div className={styles['col-2']}></div>
      </div>
      <div className={styles.content}>
        <h1 className={styles.title}>{pageData.title}</h1>
        <div
          className={styles.bio}
          dangerouslySetInnerHTML={{ __html: designer.bio }}
        />
        <div className={styles.greeting}>{pageData.greeting}</div>
      </div>
    </main>
  )
}
