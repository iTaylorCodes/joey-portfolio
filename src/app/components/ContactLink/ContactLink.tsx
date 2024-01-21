import Image, { StaticImageData } from 'next/image'
import styles from './ContactLink.module.scss'

interface PropTypes {
  image: StaticImageData
  method: string
  href: string
}

const ContactLink = ({ image, method, href }: PropTypes) => {
  return (
    <a
      href={method === 'Email' ? `mailto:${href}` : href}
      target='_blank'
      className={styles['contact-link']}
    >
      <div className={styles['image-container']}>
        <Image src={image} alt={`${method} Logo`} className={styles.image} />
      </div>
      <div className={styles['method-name']}>{method}</div>
    </a>
  )
}

export default ContactLink
