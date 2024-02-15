'use client'
import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

interface Props {
  geocodingAPIKey: string
}

const Page = ({ geocodingAPIKey }: Props) => {
  const router = useRouter()
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>('')

  useEffect(() => {
    const script = document.createElement("script")
    script.src = "https://app.termly.io/embed-policy.min.js"
    script.async = true
    document.body.appendChild(script)
  }, [])

  return (
    <>
      <div
        // name="termly-embed"
        data-id="c4f401c7-3147-43c8-a77f-fdccd21eeace"
        data-type="iframe"
      ></div>
    </>
  )
}

export default Page
