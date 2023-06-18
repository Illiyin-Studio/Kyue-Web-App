import { SkeletonTheme } from 'react-loading-skeleton'
import React from 'react'

interface IProps {
  children: React.ReactNode
}

const Skeleton = ({ children }: IProps) => {
  return (
    <SkeletonTheme baseColor="#E0E3EB" highlightColor="#F3F5F8">
      {children}
    </SkeletonTheme>
  )
}

export default Skeleton