'use client'
import React, { useState } from 'react'
import styles from './page.module.scss'
import { Button, Container, Row, Col, Form } from 'react-bootstrap'
import Link from 'next/link'
import Image from 'next/image'

import kyueLogo from '@/assets/images/logo-kyue-small.png'
import CheckCircle from '@/assets/images/illustration/icon-checkmark-circle.svg'
import CheckCircleCustom from '@/assets/images/illustration/icon-checkmark-circle-custom.svg'
import { SubmitHandler, useForm } from 'react-hook-form'
import { callAPI } from '@/lib/axiosHelper'

type wizardStep = 'setNewPass' | 'complete'
interface Props {
  data: {
    type_account: string,
    email: string,
    code: string,
  }
}
type Inputs = {
  newPassword: string,
  confirmPassword: string,
}

const Page = ({ data: { type_account, email, code } }: Props) => {
  const [currentStep, setCurrentStep] = useState<wizardStep>('setNewPass')
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>('')

  const { register, handleSubmit, watch, formState: { errors } } = useForm<Inputs>()

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    setError('')

    if (data.newPassword !== data.confirmPassword) return setError('New Password & Confirm Password Not the Same!')

    const payload = {
      email: email,
      code: code,
      new_password: data.newPassword
    }

    setLoading(true)

    const { status, data: result, ok, error } = await callAPI(`/${type_account}/forgot-password/submit`, 'POST', payload)

    setLoading(false)

    if (ok) {
      setCurrentStep('complete')
    } else {
      setError(error || 'Unknown error')
    }
  }

  return (
    <section className={styles.main}>
      <div className={styles.SignInLogo}>
        <Image className="" src={kyueLogo} priority={false} placeholder='empty' alt='' width={129} height={56} />
      </div>
      <Container className={styles.forgotPass}>
        <section className={styles.forgotPassContainer}>
          <form onSubmit={handleSubmit(onSubmit)}>
            {(currentStep === 'setNewPass') && (
              <div className={styles.form}>
                <div className={styles.formHeader}>
                  <h4>Set New Password</h4>
                  <p className={styles.formHeaderInfo}>Your new password must be different from previous used passwords.</p>
                </div>
                <div className={styles.formWrapper}>
                  <div className={styles.formBody}>
                    <div className={styles.formGroup}>
                      <label>Create New Password</label>
                      <input
                        {...register('newPassword')}
                        required
                        type="password"
                        className={errors.newPassword && styles.error}
                        placeholder="Your Password"
                        autoComplete="off"
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label>Confirm New Password</label>
                      <input
                        {...register('confirmPassword')}
                        required
                        type="password"
                        className={errors.confirmPassword && styles.error}
                        placeholder="Your Password"
                        autoComplete="off"
                      />
                    </div>
                    {error && (
                      <div className={styles.formError}>{error}</div>
                    )}
                  </div>
                  <div className={styles.formFooter}>
                    <Button disabled={loading} variant="dark" className='' type='submit'>{!loading ? 'Update Password' : 'Please wait...'}</Button>
                  </div>
                </div>
              </div>
            )}
            {(currentStep === 'complete') && (
              <div className={styles.successWrap}>
                <div className={styles.successInner}>
                  <div className={styles.successRoundedBackground}>
                    <div className={styles.successRounded}></div>
                    <CheckCircleCustom priority={false} alt='' width={100} height={100} />
                  </div>
                  <div className={styles.successText}>
                    <h4>Password Reset</h4>
                    <p className={styles.successTextDetail}>Your password has been successfully reset. Click below to login magically.</p>
                  </div>
                </div>
                <Button variant="dark" className='' type='button' href={type_account === 'partner' ? '/provider/signin' : '/signin'}>Go to Sign In</Button>
              </div>
            )}
          </form>
        </section>
      </Container>
    </section>
  )
}

export default Page
