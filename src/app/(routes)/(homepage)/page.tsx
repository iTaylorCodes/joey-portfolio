// ─────────────────────────────────────────────────────────────────────────────
// Homepage (www.designerjoeytaylor.com/)
//
// Shows the header graphic, Joey's introduction, a card for each project, and
// the "Let's Connect!" footer.
//
// To change the words or images, edit src/lib/homepageData.tsx (intro and
// header graphic) or src/lib/projects.tsx (the projects). This file only
// arranges them on the page.
//
// About the folder names: folders in brackets, like (routes) and (homepage),
// only group files together. They don't appear in the web address, so this
// file is the page at "/".
// ─────────────────────────────────────────────────────────────────────────────

import Footer from '@/app/components/Footer/Footer'
import Project from '@/app/components/Project/Project'
import { designer } from '@/lib/designerData'
import { homepageData } from '@/lib/homepageData'
import Image from 'next/image'
import styles from './homepage.module.scss'

export default function Home() {
  const pageData = homepageData

  return (
    <main className={styles.homepage}>
      {/* The page's main heading. It's hidden on screen (the design doesn't
          show one), but screen readers and search engines read it. */}
      <h1 className='visually-hidden'>{designer.fullName}, UI/UX Designer</h1>

      <div className={styles.content}>
        {/* Header: the illustration and the introduction paragraph. */}
        <div className={styles.header}>
          <div className={styles['header-image']}>
            {/* priority loads this image first, since it's at the top. */}
            <Image src={pageData.headerImage} alt={pageData.headerImageAlt} priority />
          </div>
          <p className={styles.intro}>{pageData.introduction}</p>
        </div>

        {/* One card per project, in the order they're listed in
            src/lib/projects.tsx. Projects with visible: false are skipped. */}
        <div className={styles.projects}>
          {Object.entries(pageData.projects)
            .filter(([, project]) => project.visible)
            .map(([slug, project]) => (
              <Project project={project} slug={slug} key={slug} />
            ))}
        </div>
      </div>

      <Footer />
    </main>
  )
}
