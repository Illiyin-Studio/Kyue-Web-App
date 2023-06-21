'use client'
import React from 'react'
import { Button, Container, Row, Col } from 'react-bootstrap'
import Image from 'next/image'
import Link from 'next/link'

import styles from './footer.module.scss'

import logoKyue from '@/assets/images/logo-kyue-title.png'
import googlePlay from '@/assets/images/buttons/google-play-button.svg'
import appStore from '@/assets/images/buttons/app-store-button.svg'
import socmedFB from '@/assets/images/icons/icon-fb.svg'
import socmedIG from '@/assets/images/icons/icon-ig.svg'
import socmedLinkedin from '@/assets/images/icons/icon-linkedin.svg'
import socmedTwitter from '@/assets/images/icons/icon-twitter.svg'

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <Container className={styles.footerContainer}>
        <Row className={styles.footerRow}>
          <Col xs={12} className={styles.footerMainCol}>
            <Link href="/staging" className={styles.footerImageWrapper}>
              <Image src={logoKyue} priority={false} placeholder='empty' alt='Kyue Logo' width={166} height={72}/>              
            </Link>
            <div className={styles.footerDownloadApp}>
              <p className={styles.DownloadAppTitle}>Get the app on :</p>
              <div className={styles.DownloadAppWrapper}>
                <Link href="/staging" className={styles.DownloadAppItem}>
                  <Image src={appStore} alt='Apps Store' width={170} height={50}/>              
                </Link>
                <Link href="/staging" className={styles.DownloadAppItem}>
                  <Image src={googlePlay} alt='Google Play' width={170} height={50}/>              
                </Link>
              </div>
            </div>
            <div className={styles.footerSocialMedia}>
                <Link href="#" className={styles.socmedItem}>
                  <Image src={socmedFB} alt='' width={40} height={40}/>              
                </Link>
                <Link href="#" className={styles.socmedItem}>
                  <Image src={socmedLinkedin} alt='' width={40} height={40}/>              
                </Link>
                <Link href="#" className={styles.socmedItem}>
                  <Image src={socmedIG} alt='' width={40} height={40}/>              
                </Link>
                <Link href="#" className={styles.socmedItem}>
                  <Image src={socmedTwitter} alt='' width={40} height={40}/>              
                </Link>
            </div>
          </Col>
          <Col xs={12} className={styles.footerFootCol}>
            <p className={styles.footerCopyright}>Copyright © 2023 Kyue. All Rights Reserved</p>
            <div className={styles.footerFootLink}>
              <Link href="#" className={styles.footLinkItem}>Privacy Policy</Link>
              <Link href="#" className={styles.footLinkItem}>Terms and Conditions</Link>
            </div>            
          </Col>
        </Row>
      </Container>
    </footer>
  )
}

export default Footer