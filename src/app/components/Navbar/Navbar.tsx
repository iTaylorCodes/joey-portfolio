'use client'
import { NavData } from '@/lib/navigationData'
import { User } from '@/types/user'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import styles from './Navbar.module.scss'

interface PropTypes {
  navData: NavData
  designer: User
}

const Navbar = ({ navData, designer }: PropTypes) => {
  const pathname = usePathname()

  return (
    <nav className={styles.navbar}>
      <h2 className={styles['designer-name']}>{designer.fullName}</h2>
      <ul className={styles['nav-links']}>
        {Object.keys(navData).map((key, index) => (
          <li className={styles['nav-link-item']} key={index}>
            <Link
              href={navData[key]}
              className={`${styles['nav-link']} ${
                pathname == navData[key] ? styles.active : ''
              }`}
            >
              {key}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navbar
