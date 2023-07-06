'use client'
import React from 'react'
import { Button, Container, Row, Col } from 'react-bootstrap'
import Image from 'next/image'
import Link from 'next/link'

import styles from './header.module.scss'
import logoKyue from '@/assets/images/logo-kyue-small.png'
import iconDate from '@/assets/images/icons/icon-date.svg'
import iconSaved from '@/assets/images/icons/icon-saved.svg'
import iconMessage from '@/assets/images/icons/icon-message.svg'
import iconAccount from '@/assets/images/icons/icon-account.svg'

interface HeaderProps {
  isAdmin?: boolean
  isLoggedIn?: boolean
}

const Header = ({ isAdmin, isLoggedIn }: HeaderProps) => {
  return (
    <header className={`${styles.header} ${isAdmin && styles.headerAdmin}`}>
      <Container className={styles.headerContainer}>
        <Row className={styles.headerRow}>
          <Col xs={6} className={styles.headerImageCol}>
            <Link href="/staging" className={styles.headerImageWrapper}>
              <Image src={logoKyue} priority={true} placeholder='empty' alt='Kyue Logo' width={110.67} height={48} />
            </Link>
            <span className={styles.divider}></span>
            <Button href="#" variant="outline-warning" className={`${styles.btnListBusiness} ${styles.buttonWarning}`}>List Your Business</Button>
          </Col>
          {isLoggedIn ? (
            <>
              {isAdmin ? (
                <>
                  {/* TODO: This for loggedin admin. Add nav menu here. */}
                </>
              ) : (
                <Col xs={6} className={styles.headerMenuCol}>
                  <div className={styles.headerMenuWrapper}>
                    <Link href="/#" className={styles.headerMenuItem}>
                      <Image src={iconDate} placeholder='empty' alt='' width={24} height={24} />
                      <span>My Bookings</span>
                    </Link>
                    <Link href="/#" className={styles.headerMenuItem}>
                      <Image src={iconSaved} placeholder='empty' alt='' width={24} height={24} />
                      <span>Saved</span>
                    </Link>
                    <Link href="/#" className={styles.headerMenuItem}>
                      <Image src={iconMessage} placeholder='empty' alt='' width={24} height={24} />
                      <span>Messages</span>
                    </Link>
                    <Link href="/#" className={styles.headerMenuItem}>
                      <Image src={iconAccount} placeholder='empty' alt='' width={24} height={24} />
                      <span>Account</span>
                    </Link>
                  </div>
                </Col>
              )}
            </>
          ) : (
            <Col xs={6} className={styles.headerButtonCol}>
              <div className={styles.headerButtonWrapper}>
                {isAdmin ? (
                  <>
                    <Button href="#" variant="link" className={styles.buttonLink}>Sign In</Button>
                    <Button href="#" variant="dark" className={styles.buttonDark}>Sign Up</Button>
                  </>
                ) : (
                  <>
                    <Button href="#" variant="link" className={styles.buttonLink}>Login</Button>
                    <Button href="#" variant="dark" className={styles.buttonDark}>Create Account</Button>
                  </>
                )}
              </div>
            </Col>
          )}
        </Row>
      </Container>
    </header>
  )
}

export default Header