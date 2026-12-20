// ─────────────────────────────────────────────────────────────────────────────
// Navbar
//
// The bar at the top of every page: Joey's name on the left, and the menu
// links on the right.
//
// On wider screens the links are shown in a row. On phones they're hidden
// behind a "hamburger" button (three lines); tapping it flips a full-screen
// menu into view.
//
// The menu links themselves (their words and where they go) are in
// src/lib/navigationData.tsx.
// ─────────────────────────────────────────────────────────────────────────────

// 'use client' tells Next.js this part runs in the visitor's browser, because
// it reacts to taps (opening and closing the phone menu).
'use client'

import { designer } from '@/lib/designerData'
import { navigationData, navigationDataSimplified } from '@/lib/navigationData'
import { Sling as Hamburger } from 'hamburger-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import styles from './Navbar.module.scss'

const Navbar = () => {
  // Whether the phone menu is open. It starts closed.
  const [isOpen, setIsOpen] = useState(false)
  // The address of the page being viewed (for example '/about'), used to
  // highlight the matching menu link.
  const pathname = usePathname()

  // Close the phone menu shortly after a link is tapped, once the new page
  // has started loading.
  const closeMenu = () => setTimeout(() => setIsOpen(false), 100)

  // While the phone menu is open, add the class 'side-nav-open' to the page.
  // src/styles/app.scss uses it to stop the page behind from scrolling and to
  // flip it out of view.
  useEffect(() => {
    document.body.classList.toggle('side-nav-open', isOpen)
  }, [isOpen])

  return (
    <nav className={styles.navbar}>
      {/* Joey's name, which also links back to the homepage. */}
      <h2 className={styles['designer-name']}>
        <Link href='/' onClick={closeMenu}>
          {designer.fullName}
        </Link>
      </h2>

      {/* The row of links shown on wider screens. */}
      <ul className={styles['nav-links']}>
        {Object.entries(navigationData).map(([label, href]) => (
          <li className={styles['nav-link-item']} key={href}>
            <Link
              href={href}
              className={`${styles['nav-link']} ${pathname === href ? styles.active : ''}`}
              // Tells screen readers which link is the page being viewed.
              aria-current={pathname === href ? 'page' : undefined}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>

      {/* The hamburger button, shown on phones only. */}
      <div className={styles['side-nav-btn']}>
        <Hamburger
          toggled={isOpen}
          toggle={setIsOpen}
          size={20}
          // The name screen readers announce for this button.
          label={isOpen ? 'Close menu' : 'Open menu'}
        />
      </div>

      {/* The full-screen phone menu. It's always on the page, but flipped out
          of view until the hamburger button is tapped. */}
      <div
        className={`${styles['side-nav']} ${isOpen ? styles.open : styles.closed}`}
        // While it's closed, hide it from screen readers too.
        aria-hidden={!isOpen}
      >
        <ul className={styles['side-nav-links']}>
          {Object.entries(navigationDataSimplified).map(([label, href]) => (
            <li className={styles['nav-link-item']} key={href}>
              <Link
                href={href}
                onClick={closeMenu}
                className={`${styles['nav-link']} ${pathname === href ? styles.active : ''}`}
                aria-current={pathname === href ? 'page' : undefined}
                // While the menu is closed, the Tab key skips these links.
                tabIndex={isOpen ? undefined : -1}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
