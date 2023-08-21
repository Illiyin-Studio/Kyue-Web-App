'use client'
import React, { useState } from 'react'
import styles from './page.module.scss'
import { Button, Container, Row, Col, Form } from 'react-bootstrap'
import Link from 'next/link'
import Image from 'next/image'

import kyueLogo from '@/assets/images/logo-kyue-small.png'
import CheckCircle from '@/assets/images/illustration/icon-checkmark-circle.svg'
import CheckCircleCustom from '@/assets/images/illustration/icon-checkmark-circle-custom.svg'
import IconEye from '@/assets/images/icons/Eye.svg'


type wizardStep = 'sendEmail' | 'checkEmail' | 'setNewPass' | 'complete'

const Page = () => {

  // For password
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const [confirmPassword, setConfirmPassword] = useState('');
  const [showConfirmPassword, setConfirmShowPassword] = useState(false);

  const toggleShowConfirmPassword = () => {
    setConfirmShowPassword(!showConfirmPassword);
  };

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
                      <label>Create New Password</label>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder='Your Password'
                      />
                      <a onClick={toggleShowPassword}>
                        <IconEye className={styles.formIconEye} priority={false} placeholder='empty' alt='' width={32} height={32} />
                      </a>
                    </div>
                    <div className={styles.formGroup}>
                      <label>Confirm New Password</label>
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder='Confirm Your Password'
                      />
                      <a onClick={toggleShowConfirmPassword}>
                        <IconEye className={styles.formIconEye} priority={false} placeholder='empty' alt='' width={32} height={32} />
                      </a>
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
                  <div className={styles.successRoundedBackground}>
                    <div className={styles.successRounded}></div>
                    <CheckCircleCustom priority={false} alt='' width={100} height={100} />
                  </div>
                  <div className={styles.successText}>
                    <h4>Password Reset</h4>
                    <p className={styles.successTextDetail}>Your password has been successfully reset. Click below to login magically.</p>
                  </div>
                </div>
                <Button variant="dark" className='' type='button' href={'/staging/signin'}>Go to Sign In</Button>
              </div>
            )}
          </form>
        </section>
      </Container>
    </section>
  )
}

export default Page
