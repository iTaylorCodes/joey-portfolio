'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import { MenuType } from '@/types/menu'
import Link from 'next/link'

export default async function Navbar({ nav }: { nav: MenuType }) {
  const path = usePathname()

  useEffect(() => {
    const navbar = document.getElementById('navbar')
    const body = document.body

    const addStickyClass = () => {
      if (navbar) {
        let sticky = navbar.offsetTop
        if (window.scrollY > sticky) {
          body.classList.add('nav-sticky')
        } else {
          body.classList.remove('nav-sticky')
        }
      }
    }

    window.addEventListener('scroll', addStickyClass)
    return () => {
      window.removeEventListener('scroll', addStickyClass)
    }
  }, [])

  return (
    <nav id='navbar'>
      <div className='nav-item-list'>
        {nav.items.data.map(({ attributes: item }) => (
          <Link
            href={item.url}
            className={`nav-item ${path === item.url ? 'active' : ''}`}
            target={item.target ?? '_self'}
            key={item.title}
          >
            {item.title}
          </Link>
        ))}
      </div>
    </nav>
  )
}
