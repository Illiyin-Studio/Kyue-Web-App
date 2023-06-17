import React from 'react'

interface IProps {
  children: React.ReactNode
}

const Layout = ({ children }: IProps) => {
  return (
    <section>
      {/* Include shared UI here e.g. a header or footer */}
      <nav></nav>

      {children}
    </section>
  )
}

export default Layout