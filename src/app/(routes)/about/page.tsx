// ─────────────────────────────────────────────────────────────────────────────
// About page (www.designerjoeytaylor.com/about)
//
// Shows Joey's photo, a "View Resume" button, the page title, the bio and a
// closing greeting.
//
// Where the content comes from:
//   - Photo, bio and résumé link: src/lib/designerData.tsx
//   - Title ("Hello! I'm Joey.") and greeting: src/lib/aboutPageData.tsx
// ─────────────────────────────────────────────────────────────────────────────

import Button from '@/app/components/Button/Button'
import { aboutPageData } from '@/lib/aboutPageData'
import { designer } from '@/lib/designerData'
import Image from 'next/image'
import styles from './aboutPage.module.scss'

// The browser tab title for this page: "About | Joey Taylor".
export const metadata = { title: 'About' }

export default function AboutPage() {
  const pageData = aboutPageData

  return (
    <main className={styles['about-page']}>
      <div className={styles.header}>
        <div className={styles['col-1']}>
          {/* Joey's photo, shown only if one is set in designerData.tsx. */}
          {designer.image && (
            <div className={styles['image-container']}>
              <Image
                src={designer.image}
                alt={`Photo of ${designer.fullName}`}
                className={styles.image}
                priority
              />
            </div>
          )}

          {/* The résumé button, shown only if a résumé link is set. */}
          {designer.resumeLink && (
            <div className={styles['btn-container']}>
              <Button href={designer.resumeLink} text='View Resume' newTab />
            </div>
          )}
        </div>

        {/* An empty right-hand column, which keeps the photo on the left
            half of the page on wide screens. */}
        <div className={styles['col-2']}></div>
      </div>

      <div className={styles.content}>
        <h1 className={styles.title}>{pageData.title}</h1>
        {/* The bio is written as HTML paragraphs (<p>…</p>) in
            designerData.tsx, so it's placed on the page as HTML. */}
        <div className={styles.bio} dangerouslySetInnerHTML={{ __html: designer.bio }} />
        <div className={styles.greeting}>{pageData.greeting}</div>
      </div>
    </main>
  )
}
