import { Metadata } from 'next'
import { Outfit } from 'next/font/google'
import ResizeDetector from './components/resizeDetector'
import '@/styles/globals.scss'

export const metadata: Metadata = {
  title: 'Kyue - The Complete Booking Solution',
  description: 'Your complete booking solution to find and book appointments for beauty, wellness & fitness services.',
  viewport: 'user-scalable=no'
}

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang='en' className={outfit.className}>
      <body className={outfit.className}>
        {children}

        <ResizeDetector redirect={process.env.MOBILE_APP_LINK} />
      </body>
    </html>
  )
}
