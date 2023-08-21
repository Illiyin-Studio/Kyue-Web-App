'use client'
import React from 'react'
import { useState, useRef } from 'react'
import styles from './page.module.scss'
import { Button, Container, Row, Col, Form } from 'react-bootstrap'
import FormCheckInput from 'react-bootstrap/FormCheckInput'
import Image from 'next/image'

import kyueLogo from '@/assets/images/logo-kyue-small.png'
import IconHair from '@/assets/images/icons/icon-services-hair.svg'
import IconNails from '@/assets/images/icons/icon-services-nails.svg'
import IconWax from '@/assets/images/icons/icon-services-waxing.svg'
import IconBeauty from '@/assets/images/icons/icon-services-beauty.svg'
import IconBarber from '@/assets/images/icons/icon-services-barbershop.svg'
import IconEyebrows from '@/assets/images/icons/icon-services-eyebrows.svg'
import IconGym from '@/assets/images/icons/icon-services-gym.svg'
import CheckCircleCustom from '@/assets/images/illustration/icon-checkmark-circle-custom.svg'

const Page = () => {
  const [isSuccess, setIsSuccess] = useState<boolean>(false)

  return (
    <>
      <section className={styles.main}>
        <div className={styles.SignInLogo}>
          <Image className="" src={kyueLogo} priority={false} placeholder='empty' alt='' width={129} height={56} />
        </div>
        <Container className={styles.signUp}>
          <section className={styles.signUpContainer}>
            <form>
              {!isSuccess && (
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
              {isSuccess && (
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
                  <Button variant="dark" className='' type='button' href={'/staging/signin'}>Go to Homepage</Button>
                </div>
              )}
            </form>
          </section>
        </Container>
      </section>
    </>
  )
}

export default Page
