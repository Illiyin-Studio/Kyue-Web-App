'use client'

import { useResizeDetector } from 'react-resize-detector'
import { useEffect } from 'react'

const ResizeDetector = ({ redirect }: { redirect?: string }) => {
  const { width, ref } = useResizeDetector()

  useEffect(() => {
    if (width && width <= 992) {
      if (redirect) document.location.href = redirect
    }
  }, [width, redirect])

  return (
    <div ref={ref} style={{ width: '100%', height: 0, opacity: '0', position: 'absolute', top: 0, left: 0, zIndex: -9999 }}></div>
  )
}


export default ResizeDetector