'use client'

import React, { useEffect, useState } from 'react'
import { Button, Container, Row, Col, Form, InputGroup } from 'react-bootstrap'
import Image from 'next/image'
import kyueLogo from '@/assets/images/logo-kyue-small.png'
import IconEye from '@/assets/images/icons/icon-eye.svg'
import IconEyeSlash from '@/assets/images/icons/icon-eye-slash.svg'

import styles from './page.module.scss'
import { SubmitHandler, useForm } from 'react-hook-form'
import { useRouter } from 'next/navigation'
import { setCookie } from 'cookies-next'

type Inputs = {
  password: string,
}

interface Props {
  password: string
}

const StagingAuth = (props: Props) => {
  const router = useRouter()

  const [showPassword, setShowPassword] = useState<boolean>(false)

  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const { register, handleSubmit, formState: { errors } } = useForm<Inputs>()

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    setError('')
    setLoading(true)

    if (!data.password.length) return

    if (data.password !== props.password) {
      setLoading(false)
      return setError('Wrong password.')
    }

    const oneDay = 24 * 60 * 60
    setCookie('staging-access', 'true', { maxAge: oneDay })

    setLoading(false)

    router.refresh()
  }

  return (
    <section className={styles.main}>
      <div className={styles.SignInLogo}>
        <Image className="" src={kyueLogo} priority={false} placeholder='empty' alt='' width={129} height={56} />
      </div>
      <div className={styles.SignIn}>
        <Container className={styles.SignInContainer}>
          <form onSubmit={handleSubmit(onSubmit)} className={styles.formWrapper}>
            <h4>Protected Page</h4>
            <div className={styles.formBody}>
              <div className={styles.formGroup}>
                <label>Password</label>
                <div className={styles.passwordField}>
                  <input
                    {...register('password')}
                    required
                    type={showPassword ? 'text' : 'password'}
                    className={errors.password && styles.error}
                    placeholder="Enter Password"
                    autoComplete="off"
                  />
                  <div onClick={() => setShowPassword(!showPassword)} className={styles.passwordToggleIcon}>
                    {showPassword ? (
                      <IconEyeSlash className={`svgr-icon`} />
                    ) : (
                      <IconEye className={`svgr-icon`} />
                    )}
                  </div>
                </div>
              </div>

              {error && (
                <div className={styles.formError}>{error}</div>
              )}
            </div>
            <div className={styles.formFooter}>
              <Button disabled={loading} variant="dark" className='' type='submit'>{!loading ? 'Submit' : 'Please wait...'}</Button>
            </div>
          </form>
        </Container>
      </div>
    </section>
  )
}

export default StagingAuth
