'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import Link from 'next/link'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Design', href: '/design' },
  { name: 'Teaching', href: '/teaching' },
]

export default function Navbar() {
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
        {navigation.map((item) => (
          <Link
            href={item.href}
            className={`nav-item ${
              usePathname() === item.href ? 'active' : ''
            }`}
            key={item.name}
          >
            {item.name}
          </Link>
        ))}
      </div>
    </nav>
  )
}
