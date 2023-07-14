'use client'
import React from 'react'
import { Button, Container, Row, Col } from 'react-bootstrap'
import Image from 'next/image'
import Link from 'next/link'

import styles from './footer.module.scss'

import logoKyue from '@/assets/images/logo-kyue-title.png'
import GooglePlay from '@/assets/images/buttons/google-play-button.svg'
import AppStore from '@/assets/images/buttons/app-store-button.svg'
import SocmedFB from '@/assets/images/icons/icon-fb.svg'
import SocmedIG from '@/assets/images/icons/icon-ig.svg'
import SocmedLinkedin from '@/assets/images/icons/icon-linkedin.svg'
import SocmedTwitter from '@/assets/images/icons/icon-twitter.svg'

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <Container className={styles.footerContainer}>
        <Row className={styles.footerRow}>
          <Col xs={12} className={styles.footerMainCol}>
            <div className={styles.footerContent}>
              <Link href="/staging" className={styles.footerImageWrapper}>
                <Image src={logoKyue} priority={false} placeholder='empty' alt='Kyue Logo' width={166} height={72} />
              </Link>
              <div className={styles.footerSocialMedia}>
                <Link href="#" className={styles.socmedItem}>
                  <GooglePlay />
                </Link>
                <Link href="#" className={styles.socmedItem}>
                  <AppStore />
                </Link>
                <Link href="#" className={styles.socmedItem}>
                  <SocmedFB />
                </Link>
                <Link href="#" className={styles.socmedItem}>
                  <SocmedIG />
                </Link>
              </div>
            </div>
            <div className={styles.footerDownloadApp}>
              <p className={styles.DownloadAppTitle}>Get the app on :</p>
              <div className={styles.DownloadAppWrapper}>
                <Link href="/staging" className={styles.DownloadAppItem}>
                  <SocmedLinkedin />
                </Link>
                <Link href="/staging" className={styles.DownloadAppItem}>
                  <SocmedTwitter />
                </Link>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}

export default Footer