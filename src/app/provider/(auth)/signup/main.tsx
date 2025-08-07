'use client'

import React, { useState } from 'react'
import styles from './page.module.scss'
import { SubmitHandler, useForm } from 'react-hook-form'
import { Button, Container } from 'react-bootstrap'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'

import { callAPI } from '@/lib/axiosHelper'
import kyueLogo from '@/assets/images/logo-kyue-small.png'

type Inputs = {
  email: string,
  password: string,
}

const Page = () => {
  const router = useRouter()

  // Our form states
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>('')

  // Our react hook form
  const { register, handleSubmit, watch, formState: { errors } } = useForm<Inputs>()

  // Our form submit handler
  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    // Reset the error message
    setError('')

    // Prepare our payload
    const payload = {
      ...data
    }

    // Enable our loading indicator
    setLoading(true)

    // Let's hit the API
    const { status, data: result, ok, error } = await callAPI('/partner/email-verification/request', 'POST', payload)

    // You just need the 'ok' indicator to detect is it success or not
    if (ok && result?.token) {
      router.push(`/provider/verify/${result.token}`)
    } else {
      // Disable our loading indicator
      setLoading(false)

      // Set our error state
      setError(error || 'Unknown error')
    }
  }

  return (
    <>
      <section className={styles.main}>
        <div className={styles.SignInLogo}>
          <a href='/'>
            <Image className="" src={kyueLogo} priority={false} placeholder='empty' alt='' width={129} height={56} />
          </a>
        </div>
        <Container className={styles.signUp}>
          <section className={styles.signUpContainer}>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className={styles.formWrapper}>
                <h4>Create your Account</h4>
                <div className={styles.formBody}>
                  <div className={styles.formGroup}>
                    <label>Email Address</label>
                    <input
                      {...register('email')}
                      required
                      type="email"
                      className={errors.email && styles.error}
                      placeholder='Email address'
                      autoComplete="off"
                    />
                  </div>

                  {error && (
                    <div className={styles.formError}>{error}</div>
                  )}
                </div>
                <div className={styles.formFooter}>
                  <Button disabled={loading} type="submit" variant="dark">{!loading ? 'Sign Up' : 'Please wait...'}</Button>
                  <p className={styles.formFooterCta}>Already have an account? <Link href={'/provider/signin'}>Login</Link></p>
                </div>
              </div>
            </form>
          </section>
        </Container>
      </section >
    </>
  )
}

export default Page
