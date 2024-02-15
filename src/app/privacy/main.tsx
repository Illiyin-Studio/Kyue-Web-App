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
        data-id="2bf46aab-1921-42cc-9003-72e0ca89e911"
        data-type="iframe"
      ></div>
    </>
  )
}

export default Page
