import ContactLink from '@/app/components/ContactLink/ContactLink'
import gmailIcon from '@/lib/assets/icons/gmail-logo.png'
import linkedinIcon from '@/lib/assets/icons/linkedin-logo.png'
import { designer } from '@/lib/designerData'
import { StaticImageData } from 'next/image'
import styles from './Footer.module.scss'

const Footer = () => {
  const contactMethods: {
    [key: string]: StaticImageData
  } = {
    Email: gmailIcon,
    LinkedIn: linkedinIcon,
  }

  return (
    <div className={styles.footer}>
      <h2>Let&apos;s Connect!</h2>
      <div className={styles.icons}>
        {Object.keys(designer.contact).map((method, index) => (
          <ContactLink
            image={contactMethods[method]}
            method={method}
            href={designer.contact[method]}
            key={index}
          />
        ))}
      </div>
    </div>
  )
}

export default Footer
