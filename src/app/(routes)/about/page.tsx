// ─────────────────────────────────────────────────────────────────────────────
// About page (www.designerjoeytaylor.com/about)
//
// Joey's photo on one side; on the other, the title, the bio, two buttons and
// the "What I bring" list. On phones they stack, photo first.
//
// Where the content comes from:
//   - Photo and bio: src/lib/designerData.tsx
//   - Title ("Hello, I'm Joey."): src/lib/aboutPageData.tsx
//   - The "What I bring" list is written directly in this file, below.
// ─────────────────────────────────────────────────────────────────────────────
import Button from '@/app/components/Button/Button'
import { aboutPageData } from '@/lib/aboutPageData'
import { designer } from '@/lib/designerData'
import Image from 'next/image'
import styles from './aboutPage.module.scss'

// The browser tab title for this page: "About | Joey Taylor".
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
          {/* The bio is written as HTML paragraphs (<p>…</p>) in designerData.tsx,
              so it's placed on the page as HTML. */}
          <div className={styles.bio} dangerouslySetInnerHTML={{ __html: designer.bio }} />
          <div className={styles.actions}>
            <Button href='/resume' text='View résumé' variant='primary' />
            <Button href='/contact' text='Get in touch' />
          </div>
          {/* "What I bring": to change the list, edit the words in quotes below.
              Each one becomes a tag. */}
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
