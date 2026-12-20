// ─────────────────────────────────────────────────────────────────────────────
// Button
//
// The rounded, outlined buttons used across the site, such as "View Case
// Study", "View Resume" and "Try Prototype".
//
// Every one of these buttons takes the visitor somewhere, so it's built as a
// link (<a>) that is styled to look like a button. That matters for people who
// use a keyboard or a screen reader: a real link is announced and behaves as a
// link, and it gets one stop when pressing Tab instead of two.
//
// How to use it in a page:
//   <Button href='/about' text='About me' />
//   <Button href='https://example.com' text='Open' newTab />
//   <Button href='...' text='Try Prototype' variant='primary' />
// ─────────────────────────────────────────────────────────────────────────────

import styles from './Button.module.scss'

interface PropTypes {
  // Where the button goes: a page on this site ('/about') or a full web address.
  href: string
  // The words shown on the button.
  text: string
  // true opens the link in a new browser tab. Use it for other websites
  // (Figma, Google Docs, LinkedIn) so visitors don't lose the portfolio.
  newTab?: boolean
  // 'outline' (the default) is the cream button with a black border.
  // 'primary' is the filled magenta button, used for "Try Prototype".
  variant?: 'outline' | 'primary'
}

const Button = ({ href, text, newTab = false, variant = 'outline' }: PropTypes) => {
  return (
    <a
      href={href}
      className={`${styles.btn} ${styles[variant]}`}
      // These two settings are the safe, standard way to open a new tab.
      target={newTab ? '_blank' : undefined}
      rel={newTab ? 'noopener noreferrer' : undefined}
    >
      {text}
    </a>
  )
}

export default Button
