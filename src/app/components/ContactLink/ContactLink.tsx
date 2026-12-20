// ─────────────────────────────────────────────────────────────────────────────
// Contact link
//
// One icon-and-label link in the homepage footer, such as the Gmail icon
// next to "Email". The Footer component builds one of these for each way to
// contact Joey.
// ─────────────────────────────────────────────────────────────────────────────

import Image, { StaticImageData } from 'next/image'
import styles from './ContactLink.module.scss'

interface PropTypes {
  // The icon to show, imported from src/lib/assets/icons/.
  image: StaticImageData
  // The label shown next to the icon, for example 'Email' or 'LinkedIn'.
  method: string
  // An email address (for 'Email') or a web address (for everything else).
  href: string
}

const ContactLink = ({ image, method, href }: PropTypes) => {
  const isEmail = method === 'Email'

  return (
    <a
      // "mailto:" in front of an email address opens the visitor's email app.
      href={isEmail ? `mailto:${href}` : href}
      // Websites open in a new tab. Email doesn't need one: it opens the
      // email app instead, and a new tab would just be left blank.
      target={isEmail ? undefined : '_blank'}
      rel={isEmail ? undefined : 'noopener noreferrer'}
      className={styles['contact-link']}
    >
      <div className={styles['image-container']}>
        {/* alt='' because the label right next to the icon already says what it is. */}
        <Image src={image} alt='' className={styles.image} />
      </div>
      <div className={styles['method-name']}>{method}</div>
    </a>
  )
}

export default ContactLink
