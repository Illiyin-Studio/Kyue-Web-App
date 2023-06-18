import React from 'react'

interface IProps {
  authenticated?: boolean
}

const Header = ({ authenticated }: IProps) => {
  return (
    <div>Header</div>
  )
}

export default Header