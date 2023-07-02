import React, { Component } from 'react'
import Header from './components/header'
import HeaderLoggedIn from './components/headerLoggedIn'
import HeaderAdminBeforeLogin from './components/headerAdminBeforeLogin'
import Footer from './components/footer'

interface IProps {
  children: React.ReactNode
}

const Layout = ({ children }: IProps) => {
  return (
    <>
      <HeaderAdminBeforeLogin />
        <main>
          {children}
        </main>
      {/* <Footer /> */}
    </>
  )
}

export default Layout