// ─────────────────────────────────────────────────────────────────────────────
// Footer
//
// The "Let's Connect!" strip at the bottom of the homepage, with an icon link
// for each way to contact Joey.
//
// The email address and LinkedIn address come from `contact` in
// src/lib/designerData.tsx. To add another way to get in touch (Dribbble,
// Instagram and so on):
//   1. Add it to `contact` in src/lib/designerData.tsx, for example
//      Dribbble: 'https://dribbble.com/joey'
//   2. Put its icon (a small square PNG, about 100 × 100 px) in
//      src/lib/assets/icons/.
//   3. Import the icon below and add it to `contactIcons` with the same name.
// A contact without an icon here is simply left out of the footer, so the
// page never breaks.
// ─────────────────────────────────────────────────────────────────────────────

import ContactLink from '@/app/components/ContactLink/ContactLink'
import gmailIcon from '@/lib/assets/icons/gmail-logo.png'
import linkedinIcon from '@/lib/assets/icons/linkedin-logo.png'
import { designer } from '@/lib/designerData'
import { StaticImageData } from 'next/image'
import styles from './Footer.module.scss'

// Which icon goes with which contact method. The names on the left must match
// the names in `contact` in src/lib/designerData.tsx exactly.
const contactIcons: { [method: string]: StaticImageData } = {
  Email: gmailIcon,
  LinkedIn: linkedinIcon,
}

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <h2>Let&apos;s Connect!</h2>
      <div className={styles.icons}>
        {Object.entries(designer.contact)
          // Skip any contact method that has no icon yet (see step 3 above).
          .filter(([method]) => contactIcons[method])
          .map(([method, address]) => (
            <ContactLink
              image={contactIcons[method]}
              method={method}
              href={address}
              key={method}
            />
          ))}
      </div>
    </footer>
  )
}

export default Footer
