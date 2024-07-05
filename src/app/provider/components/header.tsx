'use client'
import React, { useState, useEffect } from 'react'
import { Button, Container, Row, Col } from 'react-bootstrap'
import Image from 'next/image'
import Link from 'next/link'

import styles from './header.module.scss'
import logoKyue from '@/assets/images/logo-kyue-small.png'
import IconDate from '@/assets/images/icons/icon-date.svg'
import IconSaved from '@/assets/images/icons/icon-saved.svg'
import IconMessage from '@/assets/images/icons/icon-message.svg'
import IconAccount from '@/assets/images/icons/icon-account.svg'
import { useSession } from 'next-auth/react'

interface HeaderProps {
  isAdmin?: boolean
  isLoggedIn?: boolean
}

const Header = ({ isAdmin, isLoggedIn }: HeaderProps) => {
  const { data: session, status: sessionStatus } = useSession()

  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };

    // Attach the scroll event listener when the component mounts
    window.addEventListener('scroll', handleScroll)

    // Clean up the event listener when the component unmounts
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, []) // Empty dependency array ensures that the effect runs only once during component mount


  return (
    <header className={`${styles.header} ${isAdmin && styles.headerAdmin} ${scrolled && styles.scrolled}`}>
      <Container className={styles.headerContainer}>
        <Row className={styles.headerRow}>
          <Col xs={6} className={styles.headerImageCol}>
            <Link href='/provider' className={styles.headerImageWrapper}>
              <Image src={logoKyue} priority={true} placeholder='empty' alt='Kyue Logo' width={110.67} height={48} />
            </Link>
            {sessionStatus === 'authenticated' ? '' : (
              <>
                <span className={styles.divider}></span>
                <Button href='/provider' variant='outline-danger' className={`${styles.btnListBusiness} ${styles.buttonWarning}`}>
                  List Your Business
                </Button>
              </>
            )}
          </Col>
          {(session && session.user.role === 'user' && sessionStatus === 'authenticated') ? (
            <>
              {/* ADMIN */}
              {isAdmin ? (
                <Col xs={6} className={styles.headerMenuCol}>
                  <div className={styles.headerMenuWrapper}>
                    <Link href='/account/bookings' className={`${styles.headerMenuItem} ${styles.headerMenuItemAdmin}`}>
                      <IconDate className={`svgr-icon ${styles.socmedItemSrc} ${styles.IconDate}`} />
                      <span>My Bookings</span>
                    </Link>
                    <Link href='/account/saved' className={`${styles.headerMenuItem} ${styles.headerMenuItemAdmin}`}>
                      <IconSaved className={`svgr-icon ${styles.socmedItemSrc} ${styles.IconSaved}`} />
                      <span>Saved</span>
                    </Link>
                    {/* <Link href="/account/messages" className={`${styles.headerMenuItem} ${styles.headerMenuItemAdmin}`}>
                      <IconMessage className={`svgr-icon ${styles.socmedItemSrc} ${styles.IconMessage}`} />
                      <span>Messages</span>
                    </Link> */}
                    <Link href='/account' className={`${styles.headerMenuItem} ${styles.headerMenuItemAdmin}`}>
                      <IconAccount className={`svgr-icon ${styles.socmedItemSrc} ${styles.IconAccount}`} />
                      <span>Account</span>
                    </Link>
                  </div>
                </Col>
              ) : (
                <Col xs={6} className={styles.headerMenuCol}>
                  <div className={styles.headerMenuWrapper}>
                    <Link href='/account/bookings' className={styles.headerMenuItem}>
                      <IconDate className={`svgr-icon ${styles.socmedItemSrc} ${styles.IconDate}`} />
                      <span>My Bookings</span>
                    </Link>
                    <Link href='//account/saved' className={styles.headerMenuItem}>
                      <IconSaved className={`svgr-icon ${styles.socmedItemSrc} ${styles.IconSaved}`} />
                      <span>Saved</span>
                    </Link>
                    {/* <Link href="/account/messages" className={styles.headerMenuItem}>
                      <IconMessage className={`svgr-icon ${styles.socmedItemSrc} ${styles.IconMessage}`} />
                      <span>Messages</span>
                    </Link> */}
                    <Link href='/account' className={styles.headerMenuItem}>
                      <IconAccount className={`svgr-icon ${styles.socmedItemSrc} ${styles.IconAccount}`} />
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
                    <Button href='/provider/signin' variant='link' className={styles.buttonLink}>
                      Sign In
                    </Button>
                    <Button href='/provider/signup' variant='dark' className={styles.buttonDark}>
                      Sign Up
                    </Button>
                  </>
                ) : (
                  <>
                    <Button href='/provider/signin' variant='link' className={styles.buttonLink}>
                      Login
                    </Button>
                    <Button href='/provider/signup' variant='dark' className={styles.buttonDark}>
                      Create Account
                    </Button>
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
