import React, { Component } from 'react'
import Header from './header'
import Footer from './footer'

interface IProps {
  children: React.ReactNode
  isAdmin?: boolean
  isLoggedIn?: boolean
  hideFooter?: boolean
  hideHeader?: boolean
}

const InnerLayout = ({ children, isAdmin, isLoggedIn, hideFooter, hideHeader }: IProps) => {
  return (
    <>
      {!hideHeader && <Header isAdmin={isAdmin} isLoggedIn={isLoggedIn} />}
      <main>
        {children}
      </main>
      {!hideFooter && <Footer />}
    </>
  )
}

export default InnerLayout