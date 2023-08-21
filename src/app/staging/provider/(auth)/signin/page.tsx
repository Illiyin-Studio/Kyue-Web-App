'use client'

import React, { useState } from "react"
import { Button, Container, Row, Col, Form, InputGroup } from 'react-bootstrap'
import Image from 'next/image'
import Link from 'next/link'
import kyueLogo from '@/assets/images/logo-kyue-small.png'
import IconEye from '@/assets/images/icons/Eye.svg'

import styles from './page.module.scss'

const Page = () => {

  // Change Password

  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <section className={styles.main}>
      <div className={styles.SignInLogo}>
        <Image className="" src={kyueLogo} priority={false} placeholder='empty' alt='' width={129} height={56} />
      </div>
      <div className={styles.SignIn}>
        <Container className={styles.SignInContainer}>
          <form action="/staging/provider" className={styles.formWrapper}>
            <h4>Login to your Account</h4>
            <div className={styles.formBody}>
              <div className={styles.formGroup}>
                <label htmlFor="formUserEmail">Email Address</label>
                <input type="email" name="userEmail" id="formUserEmail" placeholder='Your Email Address' />
              </div>
              <div className={styles.formGroup}>
                <label>Password:</label>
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
              <Link href={'#'} className={styles.formForgotPass}>Forgot Password?</Link>
            </div>
            <div className={styles.formFooter}>
              <Button variant="dark" className='' type='submit'>Login</Button>
              <p className={styles.formFooterCta}>Don’t have an account? <Link href={'/staging/provider/signup'}>Create Now</Link></p>
            </div>
          </form>
        </Container>
      </div>
    </section>
  )
}

export default Page