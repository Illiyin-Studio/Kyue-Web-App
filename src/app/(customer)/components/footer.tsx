'use client'
import React from 'react'
import { Button, Container, Row, Col } from 'react-bootstrap'
import Image from 'next/image'
import Link from 'next/link'
import { useSession } from 'next-auth/react';

import styles from './footer.module.scss'
import '@/assets/outfit/stylesheet.css';  // Import the external stylesheet

import logoKyue from '@/assets/images/logo-kyue-title.png'
import GooglePlay from '@/assets/images/buttons/google-play-button.svg'
import AppStore from '@/assets/images/buttons/app-store-button.svg'
import SocmedFB from '@/assets/images/icons/icon-fb.svg'
import SocmedIG from '@/assets/images/icons/icon-ig.svg'
import SocmedLinkedin from '@/assets/images/icons/icon-linkedin.svg'
import SocmedTwitter from '@/assets/images/icons/icon-twitter.svg'
import Script from 'next/script'

const Footer = () => {
  const { data: session, status } = useSession();
  return (
    <footer className={styles.footer}>
      <Container className={styles.footerContainer}>
        <Row className={styles.footerRow}>
          <Col xs={12} className={styles.footerMainCol}>
            <div className={styles.footerContent}>
              {session?.user.role === 'provider' ? (
                <Link href='/provider' className={styles.footerImageWrapper}>
                  <Image src={logoKyue} priority={false} placeholder='empty' alt='Kyue Logo' className={styles.footerImageLogo} />
                </Link>
              ) : (
                <Link href='/' className={styles.footerImageWrapper}>
                  <Image src={logoKyue} priority={false} placeholder='empty' alt='Kyue Logo' className={styles.footerImageLogo} />
                </Link>
              )}
              <div className={styles.footerSocialMedia}>
                <Link href='#' className={styles.socmedItem}>
                  <SocmedFB className={`svgr-icon ${styles.socmedItemSrc} ${styles.SocmedFB}`} />
                </Link>
                <Link href='#' className={styles.socmedItem}>
                  <SocmedLinkedin className={`svgr-icon ${styles.socmedItemSrc} ${styles.SocmedLinkedin}`} />
                </Link>
                <Link href='#' className={styles.socmedItem}>
                  <SocmedIG className={`svgr-icon ${styles.socmedItemSrc} ${styles.SocmedIG}`} />
                </Link>
                <Link href='#' className={styles.socmedItem}>
                  <SocmedTwitter className={`svgr-icon ${styles.socmedItemSrc} ${styles.SocmedTwitter}`} />
                </Link>
              </div>
            </div>
          </Col>
        </Row>
        <Row className={styles.footerRow}>
          <div className={styles.footerBottom}>
            <p>© 2024 Kyue. All Rights Reserved</p>
            <div className={styles.footerBottomLink}>
              <Link href='/terms-of-service'>Terms of Service</Link>
              <Link href='/terms-of-use'>Terms of Use</Link>
              <Link href='/privacy-policy'>Privacy Policy</Link>
            </div>
          </div>
        </Row>
      </Container>
    </footer>
  )
}

export default Footer
