'use client'

import React, { useState, useEffect, useRef } from "react"
import InnerLayout from '../components/layout'
import { Button, Container, Row, Col, Tab, Tabs, Nav, Badge } from 'react-bootstrap'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'

import styles from './page.module.scss'
import salonOne from '@/assets/images/illustration/salon-1.png'
import ProfilePicture from '@/assets/images/illustration/booking-staff-1.png'
import IconAccount from '@/assets/images/icons/icon-account.svg'
import IconDate from '@/assets/images/icons/icon-date--white.svg'
import IconDateV2 from '@/assets/images/icons/icon-date-v2-20x20.svg'
import IconChat from '@/assets/images/icons/icon-chat-20x20.svg'
import IconXMark from '@/assets/images/icons/x-mark-20x20.svg'
import IconSaved from '@/assets/images/icons/icon-saved.svg'
import IconFaq from '@/assets/images/icons/icon-faq.svg'
import IconShield from '@/assets/images/icons/icon-shield.svg'
import CaretRight from '@/assets/images/icons/icon-caret-right.svg'
import IconApplePay from '@/assets/images/icons/icon-apple-pay-20x20.svg'
import IconMoney from '@/assets/images/icons/icon-money-24x24.svg'
import IconDownload from '@/assets/images/icons/icon-download-simple.svg'
import IconTrash from '@/assets/images/icons/icon-trash-20x20.svg'
import IconWarning from '@/assets/images/icons/icon-warning-20x20.svg'
import IllustrationEmptyDate from '@/assets/images/icons/icon-date-success.svg'

const Page = () => {
  const [activeTab, setActiveTab] = useState('upcoming');

  const handleTabChange = (eventKey : any) => {
    setActiveTab(eventKey);
  };

  return (
    <InnerLayout isAdmin={true} isServiceProvider={false} isLoggedIn={true} hideFooter={false}>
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
                </div>
                <Tab.Container id="myBookingsTab" defaultActiveKey={activeTab} onSelect={handleTabChange}>
                  <Row>
                    <Col>
                      <Nav variant="pills" className={`${styles.myBookingsNavHeader} ${"flex-column"}`}>
                        <Nav.Item className={`${styles.myBookingsNavHeaderItem} ${activeTab === "upcoming" ? styles.active : ""}`}>
                          <Nav.Link eventKey="upcoming" className={`${styles.myBookingsNavHeaderItemLink}`}>
                            Upcoming <span className={`${styles.myBookingsNavHeaderCount} ${styles.myBookingsNavHeaderCountUpcoming}`}>(0)</span>
                          </Nav.Link>
                        </Nav.Item>
                        <Nav.Item className={`${styles.myBookingsNavHeaderItem} ${activeTab === "previous" ? styles.active : ""}`}>
                          <Nav.Link eventKey="previous" className={`${styles.myBookingsNavHeaderItemLink}`}>
                            Previous <span className={`${styles.myBookingsNavHeaderCount} ${styles.myBookingsNavHeaderCountUpcoming}`}>(0)</span>
                          </Nav.Link>
                        </Nav.Item>
                      </Nav>
                    </Col>
                  </Row>
                  <Row className={styles.myBookingsTabContentRow}>
                    <Col className={styles.myBookingsTabContentCol}>
                      <Tab.Content className={styles.myBookingsTabContent}>
                        <Tab.Pane className={`${styles.myBookingsTabPane} ${activeTab === "upcoming" ? styles.active : ""}`} eventKey="upcoming">
                          <div className={styles.EmptyWrapper}>
                            <IllustrationEmptyDate className={`svgr-icon ${styles.EmptyWrapperSrc} ${styles.IllustrationEmptyDate}`} />
                            <div className={styles.emptyWrapperContent}>
                              <h4 className={styles.emptyWrapperContentTitle}>You don’t have any upcoming bookings</h4>
                              <p className={styles.emptyWrapperContentSubtitle}>Have fun making some! Any booking you make will show up here</p>
                            </div>
                            <Button href="#" variant="dark" className={styles.emptyWrapperButton}>Search Service</Button>
                          </div>  
                        </Tab.Pane>
                        <Tab.Pane className={`${styles.myBookingsTabPane} ${activeTab === "previous" ? styles.active : ""}`} eventKey="previous">   
                          <div className={styles.EmptyWrapper}>
                            <IllustrationEmptyDate className={`svgr-icon ${styles.EmptyWrapperSrc} ${styles.IllustrationEmptyDate}`} />
                            <div className={styles.emptyWrapperContent}>
                              <h4 className={styles.emptyWrapperContentTitle}>You don’t have any previous bookings</h4>
                              <p className={styles.emptyWrapperContentSubtitle}>Have fun making some! Any booking you make will show up here</p>
                            </div>
                            <Button href="#" variant="dark" className={styles.emptyWrapperButton}>Search Service</Button>
                          </div>             
                        </Tab.Pane>
                      </Tab.Content>
                    </Col>
                  </Row>
                </Tab.Container>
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