import React, { Component } from 'react'
import Header from './components/header'
import HeaderLoggedIn from './components/headerLoggedIn'
import Footer from './components/footer'

interface IProps {
  children: React.ReactNode
}

const Layout = ({ children }: IProps) => {
  return (
    <>
      <HeaderLoggedIn />
        <main>
          {children}
        </main>
      <Footer />
    </>
  )
}

export default Layout