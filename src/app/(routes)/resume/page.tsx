// Readable online résumé with a printer-friendly layout and downloadable PDF.
import Button from '@/app/components/Button/Button'
import { designer } from '@/lib/designerData'
import { resume } from '@/lib/resumeData'
import styles from './resume.module.scss'

export const metadata = { title: 'Résumé' }

export default function ResumePage() {
  return (
    <main className={styles.page}>
      <div className={styles.wrap}>
        <div className={styles.toolbar}>
          <Button href='/Joey-Taylor-UX-UI-Resume.pdf' text='Download résumé PDF' variant='primary' newTab />
          <Button href='/#work' text='View portfolio' />
        </div>
        <article className={styles.paper} aria-label='Joey Taylor résumé'>
          <header className={styles.header}>
            <h1>{designer.fullName}</h1>
            <p className={styles.title}>UX/UI Designer</p>
            <div className={styles.contact}>
              <span>Los Angeles, CA</span>
              <a href={`mailto:${designer.contact.Email}`}>{designer.contact.Email}</a>
              <a href='https://www.designerjoeytaylor.com'>designerjoeytaylor.com</a>
            </div>
          </header>
          <p className={styles.summary}>{resume.summary}</p>
          <section className={styles.section}>
            <h2>Selected design projects</h2>
            {resume.projects.map((project) => (
              <div className={styles.entry} key={project.name}>
                <h3>{project.name} <span>· {project.context}</span></h3>
                <ul>{project.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
              </div>
            ))}
          </section>
          <section className={styles.section}>
            <h2>Professional experience</h2>
            {resume.experience.map((job) => (
              <div className={styles.entry} key={job.name}>
                <h3>{job.name} <span>· {job.title} · {job.dates}</span></h3>
                <p>{job.description}</p>
              </div>
            ))}
          </section>
          <section className={styles.section}>
            <h2>Education</h2>
            <div className={styles.entry}>
              <h3>{resume.education.name} <span>· {resume.education.credential} · {resume.education.date}</span></h3>
              <p>{resume.education.description}</p>
            </div>
          </section>
          <section className={styles.section}>
            <h2>Skills</h2>
            <p>{resume.skills.join(' · ')}</p>
          </section>
        </article>
      </div>
    </main>
  )
}
