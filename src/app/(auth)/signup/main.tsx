'use client'
import React, { useState } from 'react'
import styles from './page.module.scss'
import { SubmitHandler, useForm } from 'react-hook-form'
import { Button, Container } from 'react-bootstrap'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import moment from 'moment'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'

import { callAPI } from '@/lib/axiosHelper'
import kyueLogo from '@/assets/images/logo-kyue-small.png'

type Inputs = {
  fullname: string,
  email: string,
  phone: string,
  password: string,
}

const Page = () => {
  const router = useRouter()

  // Our custom form data
  const [birth, setBirth] = useState<Date>()

  // Our form states
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>('')

  // Our react hook form
  const { register, handleSubmit, watch, formState: { errors } } = useForm<Inputs>()

  // Our form submit handler
  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    // Birth date field validation
    if (!birth) return setError('Date of Birth is required')

    // Reset the error message
    setError('')

    // Prepare our payload
    const payload = {
      ...data,
      birth: birth && moment(birth).format('YYYY-MM-DD')
    }

    // Enable our loading indicator
    setLoading(true)

    // Let's hit the API
    const { status, data: result, ok, error } = await callAPI('/customer/store', 'POST', payload)

    // You just need the 'ok' indicator to detect is it success or not
    if (ok) {
      // TODO: Get the token from the API result and redirect to verify page
      // router.push(`/verify/${data.token}`)
    } else {
      setError(error || 'Unknown error')
    }

    // Disable our loading indicator
    setLoading(false)
  }

  return (
    <>
      <section className={styles.main}>
        <div className={styles.SignInLogo}>
          <Image className="" src={kyueLogo} priority={false} placeholder='empty' alt='' width={129} height={56} />
        </div>
        <Container className={styles.signUp}>
          <section className={styles.signUpContainer}>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className={styles.formWrapper}>
                <h4>Create your Account</h4>
                <div className={styles.formBody}>
                  <div className={styles.formGroup}>
                    <label>Full Name</label>
                    <input
                      {...register('fullname')}
                      required
                      type="text"
                      className={errors.fullname && styles.error}
                      placeholder="Your full name"
                      autoComplete="off"
                    />
                  </div>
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
                  <div className={styles.formGroup}>
                    <label>Phone Number</label>
                    <input
                      {...register('phone')}
                      required
                      type="number"
                      className={errors.phone && styles.error}
                      placeholder='Phone Number'
                      autoComplete="off"
                    />

                  </div>
                  <div className={styles.formGroup}>
                    <label>Password</label>
                    <input
                      {...register('password')}
                      required
                      type="password"
                      className={errors.password && styles.error}
                      placeholder='Your Password'
                      autoComplete="off"
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label>Date of Birth</label>
                    <DatePicker selected={birth} onChange={(date: Date) => setBirth(date)} placeholderText='Date of birth' />
                  </div>

                  {error && (
                    <div className={styles.formError}>{error}</div>
                  )}
                </div>
                <div className={styles.formFooter}>
                  <Button disabled={loading} type="submit" variant="dark">{!loading ? 'Continue' : 'Please wait...'}</Button>
                  <p className={styles.formFooterCta}>Already have an account? <Link href={'/signin'}>Login</Link></p>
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
