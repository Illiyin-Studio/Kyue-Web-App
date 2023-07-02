'use client'
import React from 'react'
import { Button, Container, Row, Col } from 'react-bootstrap'
import Image from 'next/image'
import Link from 'next/link'

import styles from './header.module.scss'
import logoKyue from '@/assets/images/logo-kyue-small.png'

const Header = () => {
  return (
    <header className={`${styles.header} ${styles.headerAdmin}`}>
      <Container className={styles.headerContainer}>
        <Row className={styles.headerRow}>
          <Col xs={6} className={styles.headerImageCol}>
            <Link href="/staging" className={styles.headerImageWrapper}>
              <Image src={logoKyue} priority={true} placeholder='empty' alt='Kyue Logo' width={110.67} height={48}/>              
            </Link>
          </Col>
          <Col xs={6} className={styles.headerButtonCol}>
            <div className={styles.headerButtonWrapper}>
              <Button variant="link" className={styles.buttonLink}>Sign In</Button>
              <Button variant="dark" className={styles.buttonDark}>Sign Up</Button>
            </div>
          </Col>
        </Row>
      </Container>
    </header>
  )
}

export default Header