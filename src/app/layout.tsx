import { Metadata } from 'next'
import { Outfit } from 'next/font/google'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { getCookie, setCookie } from 'cookies-next'
import Provider from '@/app/context/clientProvider'
import ResizeDetector from '@/app/components/resizeDetector'
import { cookies } from 'next/headers'
import '@/styles/globals.scss'
import StagingAuth from './components/stagingAuth/main'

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

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getServerSession(authOptions)
  const isProduction = process.env.NODE_ENV === 'production'
  const isStaging = process.env.STAGING_MODE === 'true'
  const hasStagingAccess = getCookie('staging-access', { cookies }) === 'true'

  return (
    <html lang='en' className={outfit.className}>
      <body className={`${outfit.className}`}>
        <Provider session={session}>
          {isStaging ? (!hasStagingAccess ? (
            <StagingAuth password={process.env.STAGING_PASSWORD || ''} />
          ) : (
            children
          )) : (
            children
          )}
        </Provider>

        {isProduction && (
          <ResizeDetector redirect={process.env.MOBILE_APP_LINK} />
        )}
      </body>
    </html>
  )
}
