// About Joey: concise professional story, relevant skills and résumé access.
import Button from '@/app/components/Button/Button'
import { aboutPageData } from '@/lib/aboutPageData'
import { designer } from '@/lib/designerData'
import Image from 'next/image'
import styles from './aboutPage.module.scss'

export const metadata = { title: 'About' }

export default function AboutPage() {
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <div className={styles.portrait}>
          {designer.image && <Image src={designer.image} alt={`Photo of ${designer.fullName}`} priority />}
        </div>
        <article className={styles.description}>
          <p className={styles.kicker}>About · UX/UI design</p>
          <h1>{aboutPageData.title}</h1>
          <div className={styles.bio} dangerouslySetInnerHTML={{ __html: designer.bio }} />
          <div className={styles.actions}>
            <Button href='/resume' text='View résumé' variant='primary' />
            <Button href='/contact' text='Get in touch' />
          </div>
          <div className={styles.skills}>
            <h2>What I bring</h2>
            <ul>
              {['User research', 'Information architecture', 'Interaction design', 'Responsive interfaces', 'Figma prototyping', 'Usability testing'].map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </div>
        </article>
      </div>
    </main>
  )
}
