'use client'
import { designer } from '@/lib/designerData'
import { navigationData, navigationDataSimplified } from '@/lib/navigationData'
import { Sling as Hamburger } from 'hamburger-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import styles from './Navbar.module.scss'

const Navbar = () => {
  const [isOpen, setOpen] = useState(false)
  const pathname = usePathname()

  const navData = navigationData
  const sideNavData = navigationDataSimplified

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('side-nav-open')
    } else {
      document.body.classList.remove('side-nav-open')
    }
  }, [isOpen])

  return (
    <nav className={styles.navbar}>
      <h2 className={styles['designer-name']}>
        <a href='/'>{designer.fullName}</a>
      </h2>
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
      <div className={styles['side-nav-btn']}>
        <Hamburger toggled={isOpen} size={20} toggle={setOpen} />
      </div>
      <div
        className={styles['side-nav']}
        style={{
          visibility: isOpen ? 'visible' : 'hidden',
        }}
      >
        <ul className={styles['side-nav-links']}>
          {Object.keys(sideNavData).map((key, index) => (
            <li
              className={styles['nav-link-item']}
              onClick={() => setTimeout(() => setOpen(false), 100)}
              key={index}
            >
              <Link
                href={sideNavData[key]}
                className={`${styles['nav-link']} ${
                  pathname == sideNavData[key] ? styles.active : ''
                }`}
              >
                {key}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
