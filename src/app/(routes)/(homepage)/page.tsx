// ─────────────────────────────────────────────────────────────────────────────
// Homepage (www.designerjoeytaylor.com/)
//
// From top to bottom:
//   1. The introduction: a headline, the intro paragraph and two buttons, with
//      a short "Design with the player in mind" panel beside it.
//   2. "Selected work": the featured project's big card, then a card for every
//      other visible project.
//   3. The "Let's Connect!" footer.
//
// Where the content comes from:
//   - The intro paragraph: src/lib/homepageData.tsx
//   - Joey's name: src/lib/designerData.tsx
//   - The projects: src/lib/projects.tsx
//   - The headline, the side panel and the "Selected work" heading and blurb
//     are written directly in this file, below.
//
// Folders in brackets, like (routes) and (homepage), only group files. They
// don't appear in the web address, so this file is the page at "/".
// ─────────────────────────────────────────────────────────────────────────────
import Image from 'next/image'
import homepageCharacter from '@/lib/assets/images/graphic1.png'
import Footer from '@/app/components/Footer/Footer'
import Project from '@/app/components/Project/Project'
import Button from '@/app/components/Button/Button'
import { homepageData } from '@/lib/homepageData'
import { designer } from '@/lib/designerData'
import styles from './homepage.module.scss'

export default function Home() {
  // Sort the projects for "Selected work": skip hidden ones (visible: false),
  // pick out the one marked featured: true, and keep the rest in their order.
  const selected = Object.entries(homepageData.projects).filter(([, project]) => project.visible)
  const featured = selected.find(([, project]) => project.featured)
  const otherProjects = selected.filter(([, project]) => !project.featured)

  return (
    <main className={styles.homepage}>
      {/* 1. The introduction. The headline below is the page's main heading,
          so hiring teams (and search engines) see what Joey does at a glance. */}
      <div className={styles.content}>
        <section className={styles.hero}>
          <div className={styles['hero-copy']}>
            <p className={styles.eyebrow}>{designer.fullName} <span aria-hidden='true'>·</span> UX/UI designer</p>
            {/* <em> makes "simple." italic in the berry accent color. */}
            <h1>Making complex experiences feel <em>simple.</em></h1>
            <p className={styles.intro}>{homepageData.introduction}</p>
            <div className={styles.actions}>
              {/* '#work' scrolls down to the "Selected work" section below. */}
              <Button href='#work' text='Explore my work' variant='primary' />
              <Button href='/resume' text='View résumé' />
            </div>
          </div>
          <Image
            className={styles['hero-character']}
            src={homepageCharacter}
            alt=''
            priority
          />
          {/* The side panel. On phones it moves below the introduction. */}
          <aside className={styles['focus-panel']} aria-label='Design strengths'>
            <span className={styles['focus-rule']} aria-hidden='true' />
            <h2>Design with the player in mind.</h2>
            <p>Research, information architecture, responsive UI and interactive Figma prototypes.</p>
            <p className={styles['location']}>Los Angeles, CA</p>
          </aside>
        </section>

        {/* 2. "Selected work". id='work' is where the "Explore my work" button
            and the "Back to all work" links land. */}
        <section id='work' className={styles.work} aria-labelledby='work-heading'>
          <div className={styles['section-heading']}>
            <h2 id='work-heading'>Selected work</h2>
            <p>From gaming and community tools to client websites and product journeys.</p>
          </div>
          {/* The featured project's big card, then the other projects' cards. */}
          {featured && <Project slug={featured[0]} project={featured[1]} />}
          <div className={styles.projects}>
            {otherProjects.map(([slug, project]) => (
              <Project project={project} slug={slug} key={slug} />
            ))}
          </div>
        </section>
      </div>
      {/* 3. The footer, with Joey's email and LinkedIn links. */}
      <Footer />
    </main>
  )
}
