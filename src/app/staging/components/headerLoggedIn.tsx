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

const Header = () => {
  return (
    <header className={styles.header}>
      <Container className={styles.headerContainer}>
        <Row className={styles.headerRow}>
          <Col xs={6} className={styles.headerImageCol}>
            <Link href="/staging" className={styles.headerImageWrapper}>
              <Image src={logoKyue} priority={true} placeholder='empty' alt='Kyue Logo' width={110.67} height={48}/>              
            </Link>
          </Col>
          <Col xs={6} className={styles.headerMenuCol}>
            <div className={styles.headerMenuWrapper}>
              <Link href="/#" className={styles.headerMenuItem}>
                <Image src={iconDate} placeholder='empty' alt='' width={24} height={24}/>              
                <span>My Bookings</span>
              </Link>
              <Link href="/#" className={styles.headerMenuItem}>
                <Image src={iconSaved} placeholder='empty' alt='' width={24} height={24}/>              
                <span>Saved</span>
              </Link>
              <Link href="/#" className={styles.headerMenuItem}>
                <Image src={iconMessage} placeholder='empty' alt='' width={24} height={24}/>              
                <span>Messages</span>
              </Link>
              <Link href="/#" className={styles.headerMenuItem}>
                <Image src={iconAccount} placeholder='empty' alt='' width={24} height={24}/>              
                <span>Account</span>
              </Link>
            </div>
          </Col>
        </Row>
      </Container>
    </header>
  )
}

export default Header