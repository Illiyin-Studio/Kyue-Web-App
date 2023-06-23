import React from 'react'
import styles from './page.module.scss'

interface IProps {
  searchParams: { [key: string]: string | string[] | undefined }
}

const Page = ({ searchParams }: IProps) => {
  return (
    <div>Sign In Page</div>
  )
}

export default Page