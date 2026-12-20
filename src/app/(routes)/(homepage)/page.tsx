// Homepage: clear positioning, a featured case study and a compact list of
// selected work. Project content is maintained in src/lib/projects.tsx.
import Footer from '@/app/components/Footer/Footer'
import Project from '@/app/components/Project/Project'
import Button from '@/app/components/Button/Button'
import { homepageData } from '@/lib/homepageData'
import { designer } from '@/lib/designerData'
import styles from './homepage.module.scss'

export default function Home() {
  const selected = Object.entries(homepageData.projects).filter(([, project]) => project.visible)
  const featured = selected.find(([, project]) => project.featured)
  const otherProjects = selected.filter(([, project]) => !project.featured)

  return (
    <main className={styles.homepage}>
      {/* A visible heading tells hiring teams what Joey does at a glance. */}
      <div className={styles.content}>
        <section className={styles.hero}>
          <div className={styles['hero-copy']}>
            <p className={styles.eyebrow}>{designer.fullName} <span aria-hidden='true'>·</span> UX/UI designer</p>
            <h1>Making complex experiences feel <em>simple.</em></h1>
            <p className={styles.intro}>{homepageData.introduction}</p>
            <div className={styles.actions}>
              <Button href='#work' text='Explore my work' variant='primary' />
              <Button href='/resume' text='View résumé' />
            </div>
          </div>
          <aside className={styles['focus-panel']} aria-label='Design strengths'>
            <span className={styles['focus-rule']} aria-hidden='true' />
            <h2>Design with the player in mind.</h2>
            <p>Research, information architecture, responsive UI and interactive Figma prototypes.</p>
            <p className={styles['location']}>Los Angeles, CA</p>
          </aside>
        </section>

        <section id='work' className={styles.work} aria-labelledby='work-heading'>
          <div className={styles['section-heading']}>
            <h2 id='work-heading'>Selected work</h2>
            <p>From gaming and community tools to client websites and product journeys.</p>
          </div>
          {featured && <Project slug={featured[0]} project={featured[1]} />}
          <div className={styles.projects}>
            {otherProjects.map(([slug, project]) => (
              <Project project={project} slug={slug} key={slug} />
            ))}
          </div>
        </section>
      </div>
      <Footer />
    </main>
  )
}
