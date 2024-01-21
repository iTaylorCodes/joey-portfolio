import Footer from '@/app/components/Footer/Footer'
import Project from '@/app/components/Project/Project'
import Arrow from '@/app/components/SVG/Arrow'
import { homepageData } from '@/lib/homepageData'
import Image from 'next/image'
import styles from './homepage.module.scss'

export default function Home() {
  const pageData = homepageData

  return (
    <main className={styles.homepage}>
      <div className={styles.content}>
        <div className={styles.header}>
          <div className={styles['header-image']}>
            <Image src={pageData.headerImage} alt={pageData.headerImageAlt} />
          </div>
          <p className={styles.intro}>{pageData.introduction}</p>
        </div>

        <div className={styles['projects-label-container']}>
          <label className={styles['projects-label']}>
            Take a look <Arrow />
          </label>
        </div>

        <div className={styles.projects}>
          {Object.values(pageData.projects)
            .filter(({ visible }) => visible)
            .map((project, index) => {
              return <Project project={project} key={index} />
            })}
        </div>
      </div>

      <Footer />
    </main>
  )
}
