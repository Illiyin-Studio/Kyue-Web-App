'use client'
import React from 'react'
import { useState, useRef } from 'react'
import styles from './page.module.scss'
import { Button, Container, Row, Col, Form } from 'react-bootstrap'
import InnerLayout from '../components/layout'
import FormCheckInput from 'react-bootstrap/FormCheckInput'
import Link from 'next/link'
import Image from 'next/image'
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

import kyueLogo from '@/assets/images/logo-kyue-small.png'
import IconHair from '@/assets/images/icons/icon-services-hair.svg'
import IconNails from '@/assets/images/icons/icon-services-nails.svg'
import IconWax from '@/assets/images/icons/icon-services-waxing.svg'
import IconBeauty from '@/assets/images/icons/icon-services-beauty.svg'
import IconBarber from '@/assets/images/icons/icon-services-barbershop.svg'
import IconEyebrows from '@/assets/images/icons/icon-services-eyebrows.svg'
import IconGym from '@/assets/images/icons/icon-services-gym.svg'
import CheckCircle from '@/assets/images/illustration/icon-checkmark-circle.svg'
import CheckCircleCustom from '@/assets/images/illustration/icon-checkmark-circle-custom.svg'


type wizardStep = 'form' | 'otp' | 'interest' | 'complete'

const RegisterPage = () => {
  const [currentStep, setCurrentStep] = useState<wizardStep>('form')
  const [startDate, setStartDate] = useState<Date>();

  const handleNextStep = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (currentStep === 'form') {
      return setCurrentStep('otp')
    }
    if (currentStep === 'otp') {
      return setCurrentStep('interest')
    }
    if (currentStep === 'interest') {
      return setCurrentStep('complete')
    }
    return
  }
  const handleSkipStep = (event: React.MouseEvent) => {
    event.preventDefault();
    if (currentStep === 'interest') {
      return setCurrentStep('complete')
    }
    return
  }

  return (
    <>
      <InnerLayout isAdmin={true} isServiceProvider={false} isLoggedIn={false} hideFooter={true} hideHeader={true}>
        <section className={styles.main}>
          <div className={styles.SignInLogo}>
            <Image className="" src={kyueLogo} priority={false} placeholder='empty' alt='' width={129} height={56} />
          </div>
          <Container className={styles.signUp}>
            <section className={styles.signUpContainer}>
              <form onSubmit={handleNextStep}>
                {(currentStep === 'form') && (
                  <div className={styles.formWrapper}>
                    <h4>Create your Account</h4>
                    <div className={styles.formBody}>
                      <div className={styles.formGroup}>
                        <label htmlFor="formUserName">Full Name</label>
                        <input type="text" name="userName" id="formUserName" placeholder='Your full name' />
                      </div>
                      <div className={styles.formGroup}>
                        <label htmlFor="formUserEmail">Email Address</label>
                        <input type="email" name="userEmail" id="formUserEmail" placeholder='Email address' />
                      </div>
                      <div className={styles.formGroup}>
                        <label htmlFor="formUserPhone">Phone Number</label>
                        <input type="number" name="userPhone" id="formUserPhone" placeholder='Phone Number' />

                      </div>
                      <div className={styles.formGroup}>
                        <label htmlFor="formUserPassword">Password</label>
                        <input type="password" name="userPassword" id="formUserPassword" placeholder='Your Password' />
                      </div>
                      <div className={styles.formGroup}>
                        <label htmlFor="formUserPassword">Date of Birth</label>
                        <DatePicker selected={startDate} onChange={(date: Date) => setStartDate(date)} name={'userPasswordBirth'} id={'formUserPassword'} placeholderText='Date of birth' />
                      </div>
                    </div>
                    <div className={styles.formFooter}>
                      <Button variant="dark" className='' type='submit'>Continue</Button>
                      <p className={styles.formFooterCta}>Already have an account? <Link href={'/staging/signin'}>Login</Link></p>
                    </div>
                  </div>
                )}
                {(currentStep === 'otp') && (
                  <div className={styles.formWrapper}>
                    <div className={styles.formHeader}>
                      <h4>Enter OTP Code</h4>
                      <p className={styles.formHeaderText}>We Already have sent you verification code l to john****@gmail.com, please check it!</p>
                    </div>
                    <div className={styles.formBody}>
                      <div className={styles.formOtp}>
                        <input type="text" name="userOTP" id="formuserOTP" maxLength={1} />
                        <input type="text" name="userOTP" id="formuserOTP" maxLength={1} />
                        <input type="text" name="userOTP" id="formuserOTP" maxLength={1} />
                        <input type="text" name="userOTP" id="formuserOTP" maxLength={1} />
                      </div>
                    </div>
                    <div className={styles.formFooter}>
                      <Button variant="dark" className='' type='submit'>Sign Up</Button>
                    </div>
                  </div>
                )}
                {(currentStep == 'interest') && (
                  <div className={styles.formWrapper}>
                    <h4>Choose your interest category of service</h4>
                    <div className={styles.formBody}>
                      <div className={styles.formBodyLinear}></div>
                      <div className={styles.formInterest}>
                        <label htmlFor='userInterestHair' className={styles.formInterestItem}>
                          <div className={styles.formInterestContent}>
                            <IconHair priority={false} placeholder='empty' alt='' width={32} height={32} />
                            <p>Hair</p>
                          </div>
                          <FormCheckInput type="checkbox" name="userInteresthair" id="userInterestHair" />
                        </label>
                        <label htmlFor='userInterestNails' className={styles.formInterestItem}>
                          <div className={styles.formInterestContent}>
                            <IconNails priority={false} placeholder='empty' alt='' width={32} height={32} />
                            <p>Nails</p>
                          </div>
                          <FormCheckInput type="checkbox" name="userInterestNails" id="userInterestNails" />
                        </label>
                        <label htmlFor='userInterestWax' className={styles.formInterestItem}>
                          <div className={styles.formInterestContent}>
                            <IconWax priority={false} placeholder='empty' alt='' width={32} height={32} />
                            <p>Waxing</p>
                          </div>
                          <FormCheckInput type="checkbox" name="userInterestWax" id="userInterestWax" />
                        </label>
                        <label htmlFor='userInterestBeauty' className={styles.formInterestItem}>
                          <div className={styles.formInterestContent}>
                            <IconBeauty priority={false} placeholder='empty' alt='' width={32} height={32} />
                            <p>Beauty</p>
                          </div>
                          <FormCheckInput type="checkbox" name="userInterestBeauty" id="userInterestBeauty" />
                        </label>
                        <label htmlFor='userInterestBarber' className={styles.formInterestItem}>
                          <div className={styles.formInterestContent}>
                            <IconBarber priority={false} placeholder='empty' alt='' width={32} height={32} />
                            <p>Barbershop</p>
                          </div>
                          <FormCheckInput type="checkbox" name="userInterestBarber" id="userInterestBarber" />
                        </label>
                        <label htmlFor='userInterestEyebrows' className={styles.formInterestItem}>
                          <div className={styles.formInterestContent}>
                            <IconEyebrows priority={false} placeholder='empty' alt='' width={32} height={32} />
                            <p>eyebrows</p>
                          </div>
                          <FormCheckInput type="checkbox" name="userInterestEyebrows" id="userInterestEyebrows" />
                        </label>
                        <label htmlFor='userInterestGym' className={styles.formInterestItem}>
                          <div className={styles.formInterestContent}>
                            <IconGym priority={false} placeholder='empty' alt='' width={32} height={32} />
                            <p>Gym</p>
                          </div>
                          <FormCheckInput type="checkbox" name="userInterestGym" id="userInterestGym" />
                        </label>
                      </div>
                    </div>
                    <div className={styles.formFooter}>
                      <Button variant="dark" className='' type='submit'>Save & Continue</Button>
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
                        <h4>Welcome, John Doe!</h4>
                        <p className={styles.successTextDetail}>Your account is now setup and ready for you to make your first booking.</p>
                      </div>
                    </div>
                    <Button variant="dark" className='' type='button' href={'/staging/login'}>Go to Homepage</Button>
                  </div>
                )}
              </form>
            </section>
          </Container>
        </section>
      </InnerLayout >
    </>
  )
}

export default RegisterPage
