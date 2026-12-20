// Responsive primary navigation. The compact menu uses a plain accessible
// button, rather than flipping the entire page out of view.
'use client'

import { designer } from '@/lib/designerData'
import { navigationData } from '@/lib/navigationData'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import styles from './Navbar.module.scss'

export default function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  useEffect(() => setOpen(false), [pathname])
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
        <button ref={toggleRef} className={styles.toggle} type='button' aria-expanded={open} aria-controls='portfolio-nav' onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <ul id='portfolio-nav' className={`${styles.links} ${open ? styles.open : ''}`}>
          {Object.entries(navigationData).map(([label, href]) => {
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
