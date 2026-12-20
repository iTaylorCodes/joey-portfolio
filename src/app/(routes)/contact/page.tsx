// ─────────────────────────────────────────────────────────────────────────────
// Contact page (www.designerjoeytaylor.com/contact)
//
// Shows a title, a short blurb, and Joey's email address and LinkedIn link.
//
// Where the content comes from:
//   - Title and blurb: src/lib/contactPageData.tsx
//   - Email address and LinkedIn link: `contact` in src/lib/designerData.tsx
// ─────────────────────────────────────────────────────────────────────────────

import { contactPageData } from '@/lib/contactPageData'
import { designer } from '@/lib/designerData'
import styles from './contactPage.module.scss'

// The browser tab title for this page: "Contact | Joey Taylor".
export const metadata = { title: 'Contact' }

export default function ContactPage() {
  const pageData = contactPageData

  return (
    <main className={styles['contact-page']}>
      <div className={styles.header}>
        <h1 className={styles.title}>{pageData.title}</h1>
        <p className={styles.blurb}>{pageData.blurb}</p>
      </div>

      <div className={styles['contact-methods']}>
        {/* Email. "mailto:" opens the visitor's email app. */}
        <div className={styles['contact-method']}>
          <h2 className={styles.method}>Email</h2>
          <a href={`mailto:${designer.contact.Email}`} className={styles.value}>
            {designer.contact.Email}
          </a>
        </div>

        {/* LinkedIn, shown only if a LinkedIn link is set. Opens in a new tab. */}
        {designer.contact.LinkedIn && (
          <div className={styles['contact-method']}>
            <h2 className={styles.method}>LinkedIn</h2>
            <a
              href={designer.contact.LinkedIn}
              target='_blank'
              rel='noopener noreferrer'
              className={styles.value}
            >
              {designer.contact.LinkedIn}
            </a>
          </div>
        )}
      </div>
    </main>
  )
}
