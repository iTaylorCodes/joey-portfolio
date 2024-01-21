import '@/styles/app.scss'

import Navbar from '@/app/components/Navbar/Navbar'
import { navigationData } from '@/lib/navigationData'
import { designer } from '@/lib/designerData'
import { Lato } from 'next/font/google'

const lato = Lato({
  subsets: ['latin'],
  weight: ['100', '300', '400', '700', '900'],
})

export const metadata = {
  title: designer.fullName,
  description: `Portfolio for UI/UX Designer, ${designer.fullName}.`,
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const navData = navigationData

  return (
    <html lang='en'>
      <body className={lato.className}>
        <Navbar navData={navData} designer={designer} />
        {children}
      </body>
    </html>
  )
}
