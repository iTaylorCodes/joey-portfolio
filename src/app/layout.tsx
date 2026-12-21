// ─────────────────────────────────────────────────────────────────────────────
// Site layout
//
// The frame around every page: it loads the site-wide styles and the fonts,
// puts the Navbar at the top, and sets the details browsers and other
// websites read about the site (the tab title, the search-engine description,
// and the preview card that appears when someone shares a link on LinkedIn,
// iMessage, Slack and so on).
//
// Each page's own content goes where {children} is below.
// ─────────────────────────────────────────────────────────────────────────────

// The heading font, EB Garamond (regular and italic). It's stored with the
// site, so it doesn't need to be downloaded from Google when the site is built.
import '@fontsource/eb-garamond/400.css'
import '@fontsource/eb-garamond/400-italic.css'
// Lato is installed locally so builds do not depend on a Google Fonts request.
import '@fontsource/lato/400.css'
import '@fontsource/lato/700.css'
import '@/styles/app.scss'

import Navbar from '@/app/components/Navbar/Navbar'
import { designer } from '@/lib/designerData'
import { homepageData } from '@/lib/homepageData'
import type { Metadata } from 'next'

// The site's own address. Link previews need full addresses for images.
const siteUrl = 'https://www.designerjoeytaylor.com'
const description = `Joey Taylor is a Los Angeles UX/UI designer focused on approachable digital experiences, gaming communities and complex information design.`

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    // The browser tab title on the homepage.
    default: `${designer.fullName} | UX/UI Designer`,
    // On other pages, the page's own title goes where %s is,
    // for example "About | Joey Taylor".
    template: `%s | ${designer.fullName}`,
  },
  description,
  // The link preview card shown when someone shares the site.
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: designer.fullName,
    title: `${designer.fullName} | UX/UI Designer`,
    description,
    // The picture in the preview card. It's set in src/lib/homepageData.tsx.
    images: [
      {
        url: homepageData.shareImage.src,
        width: homepageData.shareImage.width,
        height: homepageData.shareImage.height,
        alt: homepageData.shareImageAlt,
      },
    ],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // lang='en' tells browsers and screen readers the site is in English.
    <html lang='en'>
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  )
}

