// ─────────────────────────────────────────────────────────────────────────────
// Navbar
//
// The bar at the top of every page: Joey's name and "UX/UI designer" on the
// left (which also link back to the homepage), and the menu links on the right.
//
// On narrow screens the links fold away behind a "Menu" button. Tapping it
// opens a dropdown, and the button changes to "Close". The dropdown also closes
// when a link is tapped, when the page changes, or when the Escape key is pressed.
//
// The menu links themselves (their labels and addresses) are in
// src/lib/navigationData.tsx.
// ─────────────────────────────────────────────────────────────────────────────

// 'use client' tells Next.js this part runs in the visitor's browser, because it
// reacts to taps and key presses.
'use client'

import { designer } from '@/lib/designerData'
import { navigationData } from '@/lib/navigationData'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import styles from './Navbar.module.scss'

export default function Navbar() {
  // The address of the page being viewed (for example '/about'), used to
  // highlight the matching menu link.
  const pathname = usePathname()
  // Whether the phone dropdown is open. It starts closed.
  const [open, setOpen] = useState(false)
  // A handle on the Menu button, so focus can be put back on it (see below).
  const toggleRef = useRef<HTMLButtonElement>(null)

  // Close the dropdown whenever the page changes.
  useEffect(() => setOpen(false), [pathname])

  // Close the dropdown when Escape is pressed, and put keyboard focus back on
  // the Menu button so keyboard users don't lose their place.
  useEffect(() => {
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', escape)
    return () => window.removeEventListener('keydown', escape)
  }, [open])

  return (
    <header className={styles.header}>
      <nav className={styles.navbar} aria-label='Primary navigation'>
        <Link href='/' className={styles.brand} onClick={() => setOpen(false)}>
          <span className={styles['designer-name']}>{designer.fullName}</span>
          <span className={styles.role}>UX/UI designer</span>
        </Link>
        {/* The Menu / Close button, shown on narrow screens only.
            aria-expanded tells screen readers whether the dropdown is open. */}
        <button ref={toggleRef} className={styles.toggle} type='button' aria-expanded={open} aria-controls='portfolio-nav' onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <ul id='portfolio-nav' className={`${styles.links} ${open ? styles.open : ''}`}>
          {Object.entries(navigationData).map(([label, href]) => {
            // The link for the page being viewed is underlined in teal. "Work"
            // also counts as active on every case-study page (/project/...).
            const active = pathname === href || (href === '/' && pathname.startsWith('/project/'))
            return (
              <li key={href}>
                <Link href={href} className={active ? styles.active : ''} aria-current={active ? 'page' : undefined} onClick={() => setOpen(false)}>{label}</Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}
