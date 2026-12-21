// ─────────────────────────────────────────────────────────────────────────────
// Résumé page (www.designerjoeytaylor.com/resume)
//
// The web version of Joey's résumé, plus a button to download the PDF version.
//
// Where the content comes from:
//   - The résumé text: src/lib/resumeData.ts
//   - Name and email: src/lib/designerData.tsx
//   - "UX/UI Designer", "Los Angeles, CA" and the website link are written
//     directly in this file, below.
//   - The PDF: public/Joey-Taylor-UX-UI-Resume.pdf. It's a separate file that
//     doesn't update itself. See the note at the top of resumeData.ts.
//
// When printed, the page's styles (resume.module.scss) hide the menu and
// buttons so only the résumé itself prints.
// ─────────────────────────────────────────────────────────────────────────────
import Button from '@/app/components/Button/Button'
import { designer } from '@/lib/designerData'
import { resume } from '@/lib/resumeData'
import styles from './resume.module.scss'

// The browser tab title for this page: "Résumé | Joey Taylor".
export const metadata = { title: 'Résumé' }

export default function ResumePage() {
  return (
    <main className={styles.page}>
      <div className={styles.wrap}>
        {/* The buttons above the résumé. Files in public/ are served from the
            site's root, so public/Joey-Taylor-UX-UI-Resume.pdf is at
            /Joey-Taylor-UX-UI-Resume.pdf. */}
        <div className={styles.toolbar}>
          <Button href='/Joey-Taylor-UX-UI-Resume.pdf' text='Download résumé PDF' variant='primary' newTab />
          <Button href='/#work' text='View portfolio' />
        </div>
        {/* The résumé itself, laid out like a sheet of paper. */}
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
