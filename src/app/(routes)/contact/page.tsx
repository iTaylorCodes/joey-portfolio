import { contactPageData } from '@/lib/contactPageData'
import { designer } from '@/lib/designerData'
import styles from './contactPage.module.scss'

export default function ContactPage() {
  const pageData = contactPageData

  return (
    <main className={styles['contact-page']}>
      <div className={styles.header}>
        <h1 className={styles.title}>{pageData.title}</h1>
        <p className={styles.blurb}>{pageData.blurb}</p>
      </div>
      <div className={styles['contact-methods']}>
        <div className={styles['contact-method']}>
          <label className={styles.method}>Email</label>
          <a href={`mailto:${designer.contact.Email}`} className={styles.value}>
            {designer.contact.Email}
          </a>
        </div>
        {designer.contact.LinkedIn && (
          <div className={styles['contact-method']}>
            <label className={styles.method}>LinkedIn</label>
            <a
              href={designer.contact.LinkedIn}
              target='_blank'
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
