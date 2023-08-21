'use client'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import styles from './page.module.scss'
import { Button, Container, Row, Col, Form } from 'react-bootstrap'
import Image from 'next/image'
import moment from 'moment'

import kyueLogo from '@/assets/images/logo-kyue-small.png'
import { useRouter } from 'next/navigation'
import { callAPI } from '@/lib/axiosHelper'

interface Props {
  data: {
    email: string
  }
}

const Page = ({ data: { email } }: Props) => {
  const router = useRouter()

  // Our input box refs
  const input1Ref = useRef<HTMLInputElement>(null)
  const input2Ref = useRef<HTMLInputElement>(null)
  const input3Ref = useRef<HTMLInputElement>(null)
  const input4Ref = useRef<HTMLInputElement>(null)

  useEffect(() => {
    input1Ref.current?.focus()
  }, [])

  // Our form states
  const [resendCodeLoading, setResendCodeLoading] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>('')

  // Our custom timer
  const [resendCodeCountdown, setResendCodeCountdown] = useState<number>(0)
  const intervalIDRef = React.useRef<NodeJS.Timer | null>(null)
  
  const stopTimer = useCallback(() => {
    intervalIDRef.current && clearInterval(intervalIDRef.current)
    intervalIDRef.current = null
  }, [])

  const startTimer = useCallback(() => {
    let waitingTime = 60 // in seconds
    
    stopTimer()
    setResendCodeCountdown(waitingTime)
    
    intervalIDRef.current = setInterval(() => {
      let time = waitingTime--
      setResendCodeCountdown(time)
      
      if (time <= 0) stopTimer()
    }, 1000)
  }, [])

  // TODO: Set and load the countdown on localstorage
  useEffect(() => {
    if (resendCodeCountdown > 0) localStorage.setItem('resendCodeCountdown', resendCodeCountdown?.toString())
    else localStorage.removeItem('resendCodeCountdown')
  }, [resendCodeCountdown])


  // Our form submit handler
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    // Reset the error message
    setError('')

    // Our otp code validation
    if (!input1Ref.current?.value || !input2Ref.current?.value || !input3Ref.current?.value || !input4Ref.current?.value) return setError('Please fill out all fields')

    // Prepare our payload
    const payload = {
      email,
      code: input1Ref.current?.value + input2Ref.current?.value + input3Ref.current?.value + input4Ref.current?.value
    }

    // Enable our loading indicator
    setLoading(true)

    // Let's hit the API
    const { status, data: result, ok, error } = await callAPI('/customer/email-verification/verify', 'POST', payload)

    // You just need the 'ok' indicator to detect is it success or not
    if (ok) {
      // TODO: signing in the user and redirect to setup page
      // router.push('/setup')
    } else {
      setError(error || 'Unknown error')
    }

    // Disable our loading indicator
    setLoading(false)
  }

  // Our resend code function handler
  const onResendCode = async () => {
    return startTimer()
    // Prepare our payload
    const payload = {
      email
    }

    // Enable our loading indicator
    setResendCodeLoading(true)

    // Let's hit the API
    const { status, data: result, ok, error } = await callAPI('/customer/email-verification/resend', 'POST', payload)

    // You just need the 'ok' indicator to detect is it success or not
    if (ok) {

    } else {
      setError(error || 'Unknown error')
    }

    // Disable our loading indicator
    setResendCodeLoading(false)
  }

  return (
    <>
      <section className={styles.main}>
        <div className={styles.SignInLogo}>
          <Image className="" src={kyueLogo} priority={false} placeholder='empty' alt='' width={129} height={56} />
        </div>
        <Container className={styles.signUp}>
          <section className={styles.signUpContainer}>
            <form onSubmit={onSubmit}>
              <div className={styles.formWrapper}>
                <div className={styles.formHeader}>
                  <h4>Enter OTP Code</h4>
                  <p className={styles.formHeaderText}>We Already have sent you verification code to {email}, please check it!</p>
                </div>
                <div className={styles.formBody}>
                  <div className={styles.formOtp}>
                    <input ref={input1Ref} onChange={(e) => e.target.value ? input2Ref.current?.focus() : input1Ref.current?.focus()} type="text" name="otp-1" maxLength={1} />
                    <input ref={input2Ref} onChange={(e) => e.target.value ? input3Ref.current?.focus() : input1Ref.current?.focus()} type="text" name="otp-2" maxLength={1} />
                    <input ref={input3Ref} onChange={(e) => e.target.value ? input4Ref.current?.focus() : input2Ref.current?.focus()} type="text" name="otp-3" maxLength={1} />
                    <input ref={input4Ref} onChange={(e) => e.target.value ? input4Ref.current?.blur() : input3Ref.current?.focus()} type="text" name="otp-4" maxLength={1} />
                  </div>
                </div>
                <div className={styles.formFooter}>
                  <Button disabled={loading} type="submit" variant="dark">{!loading ? 'Continue' : 'Please wait...'}</Button>
                  {/* TODO: Add resend code button here */}
                  <Button
                    onClick={onResendCode}
                    disabled={loading} type="button" variant="link">{
                      resendCodeCountdown > 0 ? (() => {
                        const minutes = moment.duration(resendCodeCountdown, 'seconds').minutes()
                        const seconds = moment.duration(resendCodeCountdown, 'seconds').seconds()
                        return `Wait ${minutes > 0 ? `${minutes} minute${minutes > 1 ? 's' : ''}` : ''} ${seconds > 0 ? `${seconds} second${seconds > 1 ? 's' : ''}` : ''} before requesting a new code`
                      })() : (!loading ? 'Resend Code' : 'Please wait...')
                    }</Button>
                </div>
              </div>
            </form>
          </section>
        </Container>
      </section>
    </>
  )
}

export default Page
