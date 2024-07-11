'use client'
import React, { useState, useEffect } from 'react'
import TermlyScriptWrapper from '../components/termly'
import InnerLayout from '@/app/(customer)/components/layout'
import InnerLayoutProvider from '@/app/provider/components/layout'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { callAPI } from '@/lib/axiosHelper'
import styles from './page.module.scss'
import '@/assets/outfit/stylesheet.css'  // Import the external stylesheet

interface Props {
  data: {
    title: string
    content: string
  }
}

const Page = ({ data: { title, content } }: Props) => {
  const router = useRouter()
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false)
  const { data: session, status } = useSession()
  useEffect(() => {
    if (status === 'authenticated') setIsLoggedIn(true)
  }, [session])

  return (
    <>
      {session?.user.role === 'provider' ? (
        <InnerLayoutProvider isAdmin={false} isLoggedIn={isLoggedIn}>
          <div className={`container ${styles.container}`}>
            <h2 className={styles.title}>{title}</h2>
            <div dangerouslySetInnerHTML={{ __html: content }} />
          </div>
        </InnerLayoutProvider>
      ) : (
        <InnerLayout isAdmin={false} isLoggedIn={isLoggedIn}>
          <div className={`container ${styles.container}`}>
            <h2 className={styles.title}>{title}</h2>
            <div dangerouslySetInnerHTML={{ __html: content }} />
          </div>
        </InnerLayout>
      )}
    </>
  )
}

export default Page
