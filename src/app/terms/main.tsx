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
        data-id="49b6d016-805b-4d61-9f9f-5fc5ad037b61"
        data-type="iframe"
      ></div>
    </>
  )
}

export default Page
