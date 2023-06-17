import React from 'react'

interface IProps {
  searchParams: { [key: string]: string | string[] | undefined }
}

const Page = ({ searchParams }: IProps) => {
  return (
    <div>Sign In Page</div>
  )
}

export default Page