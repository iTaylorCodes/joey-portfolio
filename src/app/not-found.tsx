// ─────────────────────────────────────────────────────────────────────────────
// "Page not found" page
//
// Shown when someone visits an address that doesn't exist on the site, for
// example a mistyped link. When the site is built, this becomes 404.html, which
// GitHub Pages shows for any missing page.
// ─────────────────────────────────────────────────────────────────────────────

import Button from '@/app/components/Button/Button'

// The browser tab title for this page: "Page not found | Joey Taylor".
export const metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <main>
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
          gap: '32px',
          padding: '120px 16px',
          textAlign: 'center',
        }}
      >
        <h1>Page not found</h1>
        <p style={{ fontSize: '20px', lineHeight: '30px' }}>
          Sorry, there&apos;s nothing at this address.
        </p>
        <Button href='/' text='See my projects' />
      </div>
    </main>
  )
}
