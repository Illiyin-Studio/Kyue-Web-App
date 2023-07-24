'use client'

import React, { useState } from "react"
import InnerLayout from '../../components/layout'
import { Button, Container, Row, Col, Form, InputGroup } from 'react-bootstrap'
import Image from 'next/image'
import Link from 'next/link'
import kyueLogo from '@/assets/images/logo-kyue-small.png'


import styles from './page.module.scss'

const LoginPage = () => {


  return (
    <InnerLayout isAdmin={true} isServiceProvider={false} isLoggedIn={false} hideFooter={true} hideHeader={true}>
      <section className={styles.main}>
        <div className={styles.SignInLogo}>
          <Image className="" src={kyueLogo} priority={false} placeholder='empty' alt='' width={129} height={56} />
        </div>
        <div className={styles.SignIn}>
          <Container className={styles.SignInContainer}>
            <form action="#" className={styles.formWrapper}>
              <h4>Login to your Account</h4>
              <div className={styles.formBody}>
                <div className={styles.formGroup}>
                  <label htmlFor="formUserEmail">Email Address</label>
                  <input type="email" name="userEmail" id="formUserEmail" placeholder='Your Email Address' />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="formUserPass">Password</label>
                  <input type="password" name="userPass" id="formUserPass" placeholder='Your Password' />
                </div>
                <Link href={'#'} className={styles.formForgotPass}>Forgot Password?</Link>
              </div>
              <div className={styles.formFooter}>
                <Button variant="dark" className='' type='submit'>Login</Button>
                <p className={styles.formFooterCta}>Don’t have an account? <Link href={'/staging/register'}>Create Now</Link></p>
              </div>
            </form>
          </Container>
        </div>
      </section>
    </InnerLayout>
  )
}

export default LoginPage