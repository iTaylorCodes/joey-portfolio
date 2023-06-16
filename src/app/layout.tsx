import '@/styles/app.scss'
import { Roboto } from 'next/font/google'
import { MenuType } from '@/types/menu'
import Navbar from '@/components/Navbar/Navbar'

const inter = Roboto({
  subsets: ['latin'],
  weight: ['100', '300', '400', '500', '700'],
})

export const metadata = {
  title: 'Joey Taylor',
  description: 'Portfolio for Joey Taylor, UI/UX Designer.',
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const data: any = await getNavData()
  const navData: MenuType = data.data.attributes

  return (
    <html lang='en'>
      <body className={inter.className}>
        <Navbar nav={navData} />
        {children}
      </body>
    </html>
  )
}

const getNavData = async () => {
  const apiUrl = process.env.API_PATH
  const mainNavID = process.env.MAIN_NAV_ID

  const res = await fetch(`${apiUrl}/menus/${mainNavID}?nested&populate=*`)
  if (!res.ok) {
    throw new Error('Failed to fetch data')
  }

  return res.json()
}
