'use client'
import React, { useState } from 'react'
import styles from './page.module.scss'
import { Button, Container, Row, Col, Form } from 'react-bootstrap'
import Link from 'next/link'
import Image from 'next/image'

import kyueLogo from '@/assets/images/logo-kyue-small.png'
import CheckCircle from '@/assets/images/illustration/icon-checkmark-circle.svg'
import CheckCircleCustom from '@/assets/images/illustration/icon-checkmark-circle-custom.svg'


type wizardStep = 'sendEmail' | 'checkEmail' | 'setNewPass' | 'complete'

const ForgotPasswordPage = () => {
  const [currentStep, setCurrentStep] = useState<wizardStep>('sendEmail')

  const handleNextStep = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (currentStep === 'sendEmail') {
      return setCurrentStep('checkEmail')
    }
    if (currentStep === 'checkEmail') {
      return setCurrentStep('setNewPass')
    }
    if (currentStep === 'setNewPass') {
      return setCurrentStep('complete')
    }
    return
  }

  return (
    <section className={styles.main}>
      <div className={styles.SignInLogo}>
        <Image className="" src={kyueLogo} priority={false} placeholder='empty' alt='' width={129} height={56} />
      </div>
      <Container className={styles.forgotPass}>
        <section className={styles.forgotPassContainer}>
          <form action="" onSubmit={handleNextStep}>
            {(currentStep === 'sendEmail') && (
              <div className={styles.form}>
                <div className={styles.formHeader}>
                  <h4>Forgot Password</h4>
                  <p className={styles.formHeaderInfo}>Enter your email and we will send you a link to reset your password.</p>
                </div>
                <div className={styles.formWrapper}>
                  <div className={styles.formBody}>
                    <div className={styles.formGroup}>
                      <label htmlFor="formUserEmail">Email Address</label>
                      <input type="email" name="userEmail" id="formUserEmail" placeholder='Your Email Address' />
                    </div>
                  </div>
                  <div className={styles.formFooter}>
                    <Button variant="dark" className='' type='submit'>Send Email</Button>
                    <p className={styles.formFooterCta}><Link href={'/staging/signin'}>Book To Sign In</Link></p>
                  </div>
                </div>
              </div>
            )}
            {(currentStep === 'checkEmail') && (
              <div className={styles.form}>
                <div className={styles.formHeader}>
                  <h4>Check Your Email</h4>
                  <div>
                    <p className={styles.formHeaderInfo}>We send a password reset link to</p>
                    <p className={styles.formHeaderUserEmail}>johndoe@gmail.com</p>
                  </div>
                </div>
                <div className={styles.formWrapper}>
                  <div className={styles.formFooter}>
                    <Button variant="dark" className='' type='submit'>Open Email App</Button>
                    <p className={styles.formFooterCta}>Didn’t receive the email? <Link href={'#'}>Resend It</Link></p>
                  </div>
                </div>
              </div>
            )}
            {(currentStep === 'setNewPass') && (
              <div className={styles.form}>
                <div className={styles.formHeader}>
                  <h4>Set New Password</h4>
                  <p className={styles.formHeaderInfo}>Your new password must be different from previous used passwords.</p>
                </div>
                <div className={styles.formWrapper}>
                  <div className={styles.formBody}>
                    <div className={styles.formGroup}>
                      <label htmlFor="SetNewPassword">Create New Password</label>
                      <input type="password" name="userNewPassword" id="SetNewPassword" placeholder='Your Password' />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="ConfirmNewPassword">Confirm New Password</label>
                      <input type="password" name="userConfirmPassword" id="ConfirmNewPassword" placeholder='Your Password' />
                    </div>
                  </div>
                  <div className={styles.formFooter}>
                    <Button variant="dark" className='' type='submit'>Update Password</Button>
                  </div>
                </div>
              </div>
            )}
            {(currentStep === 'complete') && (
              <div className={styles.successWrap}>
                <div className={styles.successInner}>
                  <div className={styles.successRounded}>
                    <CheckCircleCustom priority={false} alt='' width={100} height={100} />
                    {/* <CheckCircle priority={false} alt='' width={100} height={100} /> */}
                  </div>
                  <div className={styles.successText}>
                    <h4>Password Reset</h4>
                    <p className={styles.successTextDetail}>Your password has been successfully reset. Click below to login magically.</p>
                  </div>
                </div>
                <Button variant="dark" className='' type='button' href={'/staging/login'}>Go to Sign In</Button>
              </div>
            )}
          </form>
        </section>
      </Container>
    </section>
  )
}

export default ForgotPasswordPage
