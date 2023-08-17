'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useSelectedLayoutSegment } from 'next/navigation'
import { Col, Container, Row } from 'react-bootstrap'

import styles from './layout.module.scss'

import InnerLayout from '@/app/staging/(customer)/components/layout'
import IconAccount from '@/assets/images/icons/icon-account.svg'
import IconDate from '@/assets/images/icons/icon-date--white.svg'
import IconSaved from '@/assets/images/icons/icon-saved.svg'
import IconFaq from '@/assets/images/icons/icon-faq.svg'
import IconShield from '@/assets/images/icons/icon-shield.svg'
import IconCaretRight from '@/assets/images/icons/icon-caret-right.svg'
import ProfilePicture from '@/assets/images/illustration/booking-staff-1.png'

interface IProps {
  children: React.ReactNode
}

const Layout = ({ children }: IProps) => {
  const menu: {
    [key: string]: {
      link: string
      label: string
      icon: React.ReactNode
    }
  } = {
    '(settings)': {
      link: '/staging/account',
      label: 'Account Settings',
      icon: <IconAccount className={`svgr-icon ${styles.sidebarItemSrc} ${styles.IconAccount}`} />
    },
    bookings: {
      link: '/staging/account/bookings',
      label: 'My Bookings',
      icon: <IconDate className={`svgr-icon ${styles.sidebarItemSrc} ${styles.IconDate}`} />
    },
    saved: {
      link: '/staging/account/saved',
      label: 'Saved',
      icon: <IconSaved className={`svgr-icon ${styles.sidebarItemSrc} ${styles.IconSaved}`} />
    },
  }

  const segment = useSelectedLayoutSegment() || Object.keys(menu)[0]

  const noLayout = ['messages'].includes(segment)

  return noLayout ? children : (
    <InnerLayout isAdmin={true} isLoggedIn={true} hideFooter={false}>
      <section className={styles.main}>
        <Container className={styles.mainContainer}>
          <Row className={styles.mainRow}>
            <Col xs={12} className={`${styles.mainContentCol} ${styles.mainContentColDashboard}`}>
              {/* -- Start Of : Sidebar  -- */}
              <div className={styles.sidebar}>
                <div className={styles.sidebarProfile}>
                  <div className={styles.sidebarProfileImage}>
                    <Image src={ProfilePicture} priority={true} placeholder='empty' alt='Salon One' width={100} height={100} />
                  </div>
                  <div className={styles.sidebarProfileContent}>
                    <p className={styles.sidebarProfileName}>Janneth Alexandra</p>
                    <p className={styles.sidebarProfileEmail}>janneth@gmail.com</p>
                  </div>
                </div>
                <div className={styles.sidebarWrapper}>
                  <div className={styles.sidebarGroup}>
                    <p className={styles.sidebarGroupTitle}>Your Account</p>
                    {Object.keys(menu).map(key => {
                      const isActive = segment === key
                      const { link, label, icon } = menu[key]

                      return (
                        <Link key={`sidebar-menu-${key}`} href={link} className={`${styles.sidebarItem} ${isActive && styles.active}`}>
                          {icon}
                          <p className={styles.sidebarItemName}>{label}</p>
                          <IconCaretRight className={`svgr-icon ${styles.sidebarItemSrc} ${styles.CaretRight}`} />
                        </Link>
                      )
                    })}
                  </div>
                  <div className={styles.sidebarGroup}>
                    <p className={styles.sidebarGroupTitle}>General</p>
                    <Link href='/staging/faq' className={styles.sidebarItem}>
                      <IconFaq className={`svgr-icon ${styles.sidebarItemSrc} ${styles.IconFaq}`} />
                      <p className={styles.sidebarItemName}>FAQ</p>
                      <IconCaretRight className={`svgr-icon ${styles.sidebarItemSrc} ${styles.CaretRight}`} />
                    </Link>
                    <Link href='/staging/terms-of-service' className={styles.sidebarItem}>
                      <IconShield className={`svgr-icon ${styles.sidebarItemSrc} ${styles.IconShield}`} />
                      <p className={styles.sidebarItemName}>Terms of Service</p>
                      <IconCaretRight className={`svgr-icon ${styles.sidebarItemSrc} ${styles.CaretRight}`} />
                    </Link>
                    <Link href='/staging/privacy-policy' className={styles.sidebarItem}>
                      <IconShield className={`svgr-icon ${styles.sidebarItemSrc} ${styles.IconShield}`} />
                      <p className={styles.sidebarItemName}>Privacy Policy</p>
                      <IconCaretRight className={`svgr-icon ${styles.sidebarItemSrc} ${styles.CaretRight}`} />
                    </Link>
                  </div>
                </div>
              </div>
              {/* -- End Of : Sidebar  -- */}

              {/* -- Start Of : Main Content  -- */}
              {children}
              {/* -- End Of : Main Content  -- */}
            </Col>
          </Row>
        </Container>
      </section>
    </InnerLayout>
  )
}

export default Layout