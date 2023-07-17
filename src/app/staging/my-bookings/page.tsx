'use client'

import React, { useState, useEffect, useRef } from "react"
import InnerLayout from '../components/layout'
import { Button, Container, Row, Col, Tab, Tabs, Nav } from 'react-bootstrap'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'

import styles from './page.module.scss'
import ProfilePicture from '@/assets/images/illustration/booking-staff-1.png'
import IconAccount from '@/assets/images/icons/icon-account.svg'
import IconDate from '@/assets/images/icons/icon-date--white.svg'
import IconSaved from '@/assets/images/icons/icon-saved.svg'
import IconFaq from '@/assets/images/icons/icon-faq.svg'
import IconShield from '@/assets/images/icons/icon-shield.svg'
import CaretRight from '@/assets/images/icons/icon-caret-right.svg'

const Page = () => {
  return (
    <InnerLayout isAdmin={true} isLoggedIn={true} hideFooter={false}>
      {/* -- Start Of : Section Main  -- */}
      <section className={styles.main}>
        <Container className={styles.mainContainer}>
          <Row className={styles.mainRow}>
            <Col xs={12} className={`${styles.mainContentCol} ${styles.mainContentColDashboard}`}>
              {/* -- Start Of : Section Sidebar Login  -- */}
              <div className={styles.sidebarLogin}>
                <div className={styles.sidebarLoginProfile}>
                  <div className={styles.sidebarLoginProfileImage}>
                    <Image src={ProfilePicture} priority={true} placeholder='empty' alt='Salon One' width={100} height={100} />
                  </div>
                  <div className={styles.sidebarLoginProfileContent}>
                    <p className={styles.sidebarLoginProfileName}>Janneth Alexandra</p>
                    <p className={styles.sidebarLoginProfileEmail}>janneth@gmail.com</p>
                  </div>
                </div>
                <div className={styles.sidebarLoginWrapper}>
                  <div className={styles.sidebarLoginGroup}>
                    <p className={styles.sidebarLoginGroupTitle}>Your Account</p>
                    <Link href='#' className={styles.sidebarLoginItem}>
                      <IconAccount className={`svgr-icon ${styles.sidebarLoginItemSrc} ${styles.IconAccount}`} />
                      <p className={styles.sidebarLoginItemName}>Account Settings</p>
                      <CaretRight className={`svgr-icon ${styles.sidebarLoginItemSrc} ${styles.CaretRight}`} />
                    </Link>
                    <Link href='#' className={`${styles.sidebarLoginItem} ${styles.active}`}>
                      <IconDate className={`svgr-icon ${styles.sidebarLoginItemSrc} ${styles.IconDate}`} />
                      <p className={styles.sidebarLoginItemName}>My Bookings</p>
                      <CaretRight className={`svgr-icon ${styles.sidebarLoginItemSrc} ${styles.CaretRight}`} />
                    </Link>
                    <Link href='#' className={styles.sidebarLoginItem}>
                      <IconSaved className={`svgr-icon ${styles.sidebarLoginItemSrc} ${styles.IconSaved}`} />
                      <p className={styles.sidebarLoginItemName}>Saved</p>
                      <CaretRight className={`svgr-icon ${styles.sidebarLoginItemSrc} ${styles.CaretRight}`} />
                    </Link>
                  </div>               
                  <div className={styles.sidebarLoginGroup}>
                    <p className={styles.sidebarLoginGroupTitle}>General</p>
                    <Link href='#' className={styles.sidebarLoginItem}>
                      <IconFaq className={`svgr-icon ${styles.sidebarLoginItemSrc} ${styles.IconFaq}`} />
                      <p className={styles.sidebarLoginItemName}>FAQ</p>
                      <CaretRight className={`svgr-icon ${styles.sidebarLoginItemSrc} ${styles.CaretRight}`} />
                    </Link>
                    <Link href='#' className={styles.sidebarLoginItem}>
                      <IconShield className={`svgr-icon ${styles.sidebarLoginItemSrc} ${styles.IconShield}`} />
                      <p className={styles.sidebarLoginItemName}>Terms of Service</p>
                      <CaretRight className={`svgr-icon ${styles.sidebarLoginItemSrc} ${styles.CaretRight}`} />
                    </Link>
                    <Link href='#' className={styles.sidebarLoginItem}>
                      <IconShield className={`svgr-icon ${styles.sidebarLoginItemSrc} ${styles.IconShield}`} />
                      <p className={styles.sidebarLoginItemName}>Privacy Policy</p>
                      <CaretRight className={`svgr-icon ${styles.sidebarLoginItemSrc} ${styles.CaretRight}`} />
                    </Link>
                  </div>      
                </div>
              </div>
              {/* -- End Of : Section Sidebar Login  -- */}

              {/* -- Start Of : Section My Bookings  -- */}
              <div className={styles.myBookings}>
                <div className={styles.myBookingsHeader}>
                  <h1 className={styles.myBookingsTitle}>My Bookings</h1>
                  <div className={styles.myBookingsTabs}>
                  </div>
                </div>
              </div>
              {/* -- End Of : Section My Bookings  -- */}
            </Col>
          </Row>
        </Container>
      </section>
      {/* -- End Of : Section Main  -- */}
    </InnerLayout>
  )
}

export default Page