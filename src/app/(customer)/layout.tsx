// 'use client'

import React, { useEffect } from 'react'
import { getSession } from 'next-auth/react'
import Header from './components/header'
import Footer from './components/footer'
import { getServerSession } from 'next-auth'

interface IProps {
  children: React.ReactNode
}

const getUserSession = async () => {
  try {
    return await getServerSession()
  } catch (error) {
    return null
  }
}

const Layout = async ({ children }: IProps) => {
  const session = await getUserSession()

  return (
    <>
      <Header authenticated={!!session} />
      <main>
        {children}
      </main>
      <Footer />
    </>
  )
}

export default Layout