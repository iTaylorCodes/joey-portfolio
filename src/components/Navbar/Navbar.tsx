'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Design', href: '/design' },
  { name: 'Teaching', href: '/teaching' },
]

export default function Navbar() {
  return (
    <nav className='navbar'>
      <ul className='nav-item-list'>
        {navigation.map((item) => (
          <li
            className={`nav-item ${
              usePathname() === item.href ? 'active' : ''
            }`}
            key={item.name}
          >
            <Link href={item.href} className='nav-link'>
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
