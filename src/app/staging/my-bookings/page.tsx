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
import IconXMark24x24 from '@/assets/images/icons/x-mark-24x24.svg'
import IconSaved from '@/assets/images/icons/icon-saved.svg'
import IconFaq from '@/assets/images/icons/icon-faq.svg'
import IconShield from '@/assets/images/icons/icon-shield.svg'
import CaretRight from '@/assets/images/icons/icon-caret-right.svg'
import IconApplePay from '@/assets/images/icons/icon-apple-pay-20x20.svg'
import IconMoney from '@/assets/images/icons/icon-money-24x24.svg'
import IconDownload from '@/assets/images/icons/icon-download-simple.svg'
import IconTrash from '@/assets/images/icons/icon-trash-20x20.svg'
import IconWarning from '@/assets/images/icons/icon-warning-20x20.svg'

const Page = () => {
  const [activeTab, setActiveTab] = useState('upcoming');

  const handleTabChange = (eventKey : any) => {
    setActiveTab(eventKey);
  };

  

  //for modal pop up 
  const [modalOpen, setModalOpen] = useState({
    modalDate: false,
    modalServices: false,
    modalCancel: false,
    // Add more modal states as needed
  });
  const modalWrapperRef: any = useRef(null);

  //for open and close modal
  const openModal = (modalName :any) => {
    setModalOpen((prevModalOpen) => ({
      ...prevModalOpen,
      [modalName]: true,
    }));

    setTimeout(() => {
      setModalOpen((prevModalOpen) => ({
        ...prevModalOpen,
        [modalName]: true,
      }));
    }, 100);
  };
  
  const closeModal = () => {
    setModalOpen((prevModalOpen) => ({
      ...prevModalOpen,
      modalDate: false,
      modalServices: false,
      modalCancel: false,
      // Add more modal states as needed
    }));
  };
  
  //for close the modal when click outside wrapper
  useEffect(() => {
    const handleOutsideClick = (event: any) => {
      if (!event.target.closest(`.${styles.modalWrapper}`)) {
        closeModal();
      }
    };
    if (modalOpen) {
      document.addEventListener('click', handleOutsideClick);
    }
    return () => {
      document.removeEventListener('click', handleOutsideClick);
    };
  }, [modalOpen]);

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
                </div>
                <Tab.Container id="myBookingsTab" defaultActiveKey={activeTab} onSelect={handleTabChange}>
                  <Row>
                    <Col>
                      <Nav variant="pills" className={`${styles.myBookingsNavHeader} ${"flex-column"}`}>
                        <Nav.Item className={`${styles.myBookingsNavHeaderItem} ${activeTab === "upcoming" ? styles.active : ""}`}>
                          <Nav.Link eventKey="upcoming" className={`${styles.myBookingsNavHeaderItemLink}`}>
                            Upcoming <span className={`${styles.myBookingsNavHeaderCount} ${styles.myBookingsNavHeaderCountUpcoming}`}>(2)</span>
                          </Nav.Link>
                        </Nav.Item>
                        <Nav.Item className={`${styles.myBookingsNavHeaderItem} ${activeTab === "previous" ? styles.active : ""}`}>
                          <Nav.Link eventKey="previous" className={`${styles.myBookingsNavHeaderItemLink}`}>
                            Previous <span className={`${styles.myBookingsNavHeaderCount} ${styles.myBookingsNavHeaderCountUpcoming}`}>(10)</span>
                          </Nav.Link>
                        </Nav.Item>
                      </Nav>
                    </Col>
                  </Row>
                  <Row>
                    <Col>
                      <Tab.Content className={styles.myBookingsTabContent}>
                        <Tab.Pane className={`${styles.myBookingsTabPane} ${activeTab === "upcoming" ? styles.active : ""}`} eventKey="upcoming">
                          <div className={styles.myBookingsGroups}>
                            <div className={styles.myBookingsItem}>
                              <div className={styles.myBookingsItemHeader}>
                                <div className={styles.myBookingsItemHeaderLeft}>
                                  <div className={styles.myBookingsItemHeaderDate}>
                                    <p className={styles.myBookingsItemHeaderDateValue}>Today, 18 Jan 2023 at 10:00</p>                                                                      
                                  </div>
                                  <div className={styles.myBookingsItemHeaderBookingRef}>
                                    <p className={styles.myBookingsItemHeaderBookingRefLabel}>Booking Ref:</p>
                                    <p className={styles.myBookingsItemHeaderBookingRefValue}>#123456789</p>                           
                                  </div>
                                </div>
                                <div className={styles.myBookingsItemHeaderRight}>
                                  <Link href="#" className={`${styles.myBookingsItemHeaderLink} ${styles.myBookingsItemHeaderLinkReschedule}`}>
                                    <IconDateV2 className={`svgr-icon ${styles.myBookingsItemHeaderRightSrc} ${styles.IconDateV2}`} />
                                  </Link>
                                  <Link href="#" className={`${styles.myBookingsItemHeaderLink} ${styles.myBookingsItemHeaderLinkComment}`}>
                                    <IconChat className={`svgr-icon ${styles.myBookingsItemHeaderRightSrc} ${styles.IconChat}`} />
                                  </Link>
                                  <Link href="#" className={`${styles.myBookingsItemHeaderLink} ${styles.myBookingsItemHeaderLinkCancel}`} onClick={(e) =>{e.preventDefault(); openModal('modalCancel');}}>
                                    <IconXMark className={`svgr-icon ${styles.myBookingsItemHeaderRightSrc} ${styles.IconXMark}`} />
                                  </Link>
                                </div>
                              </div>
                              <div className={styles.myBookingsItemDivider}></div>
                              <div className={styles.myBookingsItemContent}>
                                <div className={styles.myBookingsItemContentLeft}>
                                  <div className={styles.checkoutContent}>
                                    <div className={styles.checkoutContentPlace}>
                                      <Image src={salonOne} alt="salon" className={styles.checkoutContentPlaceSrc}/>
                                      <p className={styles.checkoutContentPlaceName}>Nihala Beauty Salon</p>
                                      <span className={styles.checkoutContentStatus}>Confirmed</span>
                                    </div>
                                    <div className={styles.checkoutContentStaffDuration}>
                                      <div className={styles.checkoutContentItem}>
                                        <p className={styles.checkoutContentItemTitle}>Specialist</p>
                                        <p className={styles.checkoutContentItemValue}>Jane</p>
                                      </div>
                                      <div className={styles.checkoutContentItem}>
                                        <p className={styles.checkoutContentItemTitle}>Total Duration</p>
                                        <p className={styles.checkoutContentItemValue}>1h 30m</p>
                                      </div>
                                    </div>
                                  </div>
                                  <div className={styles.checkoutServices}>
                                    <div className={styles.checkoutServicesItem}>
                                      <div className={styles.checkoutServicesItemName}>
                                        <p className={styles.checkoutServicesItemTitle}>Blow Dry</p>
                                        <p className={styles.checkoutServicesItemDuration}>11.00 - 12.00 <span className={styles.divider}></span> 1h</p>
                                      </div>
                                      <div className={styles.checkoutServicesItemPrice}>
                                        <p className={styles.checkoutServicesItemPriceValue}>£45.00</p>
                                        <p className={styles.checkoutServicesItemPriceDiscount}>-£12.00</p>
                                      </div>
                                    </div>
                                    <div className={styles.checkoutServicesItem}>
                                      <div className={styles.checkoutServicesItemName}>
                                        <p className={styles.checkoutServicesItemTitle}>Hair Cut</p>
                                        <p className={styles.checkoutServicesItemDuration}>11.00 - 12.00 <span className={styles.divider}></span> 1h</p>
                                      </div>
                                      <div className={styles.checkoutServicesItemPrice}>
                                        <p className={styles.checkoutServicesItemPriceValue}>£45.00</p>
                                      </div>
                                    </div>
                                    <div className={styles.checkoutServicesItem}>
                                      <div className={styles.checkoutServicesItemName}>
                                        <p className={styles.checkoutServicesItemTitle}>Arm Waxing</p>
                                        <p className={styles.checkoutServicesItemDuration}>11.00 - 12.00 <span className={styles.divider}></span> 1h</p>
                                      </div>
                                      <div className={styles.checkoutServicesItemPrice}>
                                        <p className={styles.checkoutServicesItemPriceValue}>£45.00</p>
                                      </div>
                                    </div>
                                  </div>
                                </div>  
                                <div className={styles.myBookingsItemDivider}></div>
                                <div className={styles.myBookingsItemContentTotal}>
                                  <div className={styles.myBookingsItemContentTotalContent}>
                                    <div className={styles.myBookingsItemContentTotalContentHeader}>
                                      <p className={styles.myBookingsItemContentTotalContentHeaderTitle}>Total</p>
                                      <p className={styles.myBookingsItemContentTotalContentHeaderValue}>£45.00</p>
                                    </div>
                                    <Link href="#" className={`${styles.myBookingsItemContentTotalButton} ${styles.myBookingsItemContentTotalButtonPaid}`}>
                                      <IconApplePay className={`svgr-icon ${styles.myBookingsItemContentTotalButtonIcon} ${styles.IconApplePay}`} />
                                      <p>Paid with Apple Pay</p>
                                    </Link>
                                    <Link href="#" className={`${styles.myBookingsItemContentTotalButton} ${styles.myBookingsItemContentTotalButtonInvoice}`}>
                                      <IconDownload className={`svgr-icon ${styles.myBookingsItemContentTotalButtonIcon} ${styles.IconDownload}`} />                                      
                                      <p>Get PDF Invoice</p>
                                    </Link>
                                  </div>
                                </div>  
                              </div>
                            </div>
                            <div className={styles.myBookingsItem}>
                              <div className={styles.myBookingsItemHeader}>
                                <div className={styles.myBookingsItemHeaderLeft}>
                                  <div className={styles.myBookingsItemHeaderDate}>
                                    <p className={styles.myBookingsItemHeaderDateValue}>Today, 18 Jan 2023 at 10:00</p>                                                                      
                                  </div>
                                  <div className={styles.myBookingsItemHeaderBookingRef}>
                                    <p className={styles.myBookingsItemHeaderBookingRefLabel}>Booking Ref:</p>
                                    <p className={styles.myBookingsItemHeaderBookingRefValue}>#123456789</p>                           
                                  </div>
                                </div>
                                <div className={styles.myBookingsItemHeaderRight}>
                                  <Link href="#" className={`${styles.myBookingsItemHeaderLink} ${styles.myBookingsItemHeaderLinkReschedule}`}>
                                    <IconDateV2 className={`svgr-icon ${styles.myBookingsItemHeaderRightSrc} ${styles.IconDateV2}`} />
                                  </Link>
                                  <Link href="#" className={`${styles.myBookingsItemHeaderLink} ${styles.myBookingsItemHeaderLinkComment}`}>
                                    <IconChat className={`svgr-icon ${styles.myBookingsItemHeaderRightSrc} ${styles.IconChat}`} />
                                  </Link>
                                  <Link href="#" className={`${styles.myBookingsItemHeaderLink} ${styles.myBookingsItemHeaderLinkCancel}`} onClick={(e) =>{e.preventDefault(); openModal('modalCancel');}}>
                                    <IconXMark className={`svgr-icon ${styles.myBookingsItemHeaderRightSrc} ${styles.IconXMark}`} />
                                  </Link>
                                </div>
                              </div>
                              <div className={styles.myBookingsItemDivider}></div>
                              <div className={styles.myBookingsItemContent}>
                                <div className={styles.myBookingsItemContentLeft}>
                                  <div className={styles.checkoutContent}>
                                    <div className={styles.checkoutContentPlace}>
                                      <Image src={salonOne} alt="salon" className={styles.checkoutContentPlaceSrc}/>
                                      <p className={styles.checkoutContentPlaceName}>Nihala Beauty Salon</p>
                                      <span className={styles.checkoutContentStatus}>Confirmed</span>
                                    </div>
                                    <div className={styles.checkoutContentStaffDuration}>
                                      <div className={styles.checkoutContentItem}>
                                        <p className={styles.checkoutContentItemTitle}>Specialist</p>
                                        <p className={styles.checkoutContentItemValue}>Jane</p>
                                      </div>
                                      <div className={styles.checkoutContentItem}>
                                        <p className={styles.checkoutContentItemTitle}>Total Duration</p>
                                        <p className={styles.checkoutContentItemValue}>1h 30m</p>
                                      </div>
                                    </div>
                                  </div>
                                  <div className={styles.checkoutServices}>
                                    <div className={styles.checkoutServicesItem}>
                                      <div className={styles.checkoutServicesItemName}>
                                        <p className={styles.checkoutServicesItemTitle}>Hair Cut</p>
                                        <p className={styles.checkoutServicesItemDuration}>11.00 - 12.00 <span className={styles.divider}></span> 1h</p>
                                      </div>
                                      <div className={styles.checkoutServicesItemPrice}>
                                        <p className={styles.checkoutServicesItemPriceValue}>£45.00</p>
                                      </div>
                                    </div>
                                  </div>
                                </div>  
                                <div className={styles.myBookingsItemDivider}></div>
                                <div className={styles.myBookingsItemContentTotal}>
                                  <div className={styles.myBookingsItemContentTotalContent}>
                                    <div className={styles.myBookingsItemContentTotalContentHeader}>
                                      <p className={styles.myBookingsItemContentTotalContentHeaderTitle}>Total</p>
                                      <p className={styles.myBookingsItemContentTotalContentHeaderValue}>£45.00</p>
                                    </div>
                                    <Link href="#" className={`${styles.myBookingsItemContentTotalButton} ${styles.myBookingsItemContentTotalButtonPaid}`}>
                                      <IconMoney className={`svgr-icon ${styles.myBookingsItemContentTotalButtonIcon} ${styles.IconMoney}`} />
                                      <p>Paid at Venue</p>
                                    </Link>
                                    <Link href="#" className={`${styles.myBookingsItemContentTotalButton} ${styles.myBookingsItemContentTotalButtonInvoice}`}>
                                      <IconDownload className={`svgr-icon ${styles.myBookingsItemContentTotalButtonIcon} ${styles.IconDownload}`} />                                      
                                      <p>Get PDF Invoice</p>
                                    </Link>
                                  </div>
                                </div>  
                              </div>
                            </div>
                          </div>
                        </Tab.Pane>
                        <Tab.Pane className={`${styles.myBookingsTabPane} ${activeTab === "previous" ? styles.active : ""}`} eventKey="previous">
                          <div className={styles.myBookingsGroups}>
                            <div className={styles.myBookingsItem}>
                              <div className={styles.myBookingsItemHeader}>
                                <div className={styles.myBookingsItemHeaderLeft}>
                                  <div className={styles.myBookingsItemHeaderDate}>
                                    <p className={styles.myBookingsItemHeaderDateValue}>Today, 18 Jan 2023 at 10:00</p>                                                                      
                                  </div>
                                  <div className={styles.myBookingsItemHeaderBookingRef}>
                                    <p className={styles.myBookingsItemHeaderBookingRefLabel}>Booking Ref:</p>
                                    <p className={styles.myBookingsItemHeaderBookingRefValue}>#123456789</p>                           
                                  </div>
                                </div>
                                <div className={styles.myBookingsItemHeaderRight}>
                                  <Link href="#" className={`${styles.myBookingsItemHeaderLink} ${styles.myBookingsItemHeaderLinkReport}`}>
                                    <IconWarning className={`svgr-icon ${styles.myBookingsItemHeaderRightSrc} ${styles.IconWarning}`} />
                                  </Link>
                                  <Link href="#" className={`${styles.myBookingsItemHeaderLink} ${styles.myBookingsItemHeaderLinkDelete}`}>
                                    <IconTrash className={`svgr-icon ${styles.myBookingsItemHeaderRightSrc} ${styles.IconTrash}`} />
                                  </Link>
                                </div>
                              </div>
                              <div className={styles.myBookingsItemDivider}></div>
                              <div className={styles.myBookingsItemContent}>
                                <div className={styles.myBookingsItemContentLeft}>
                                  <div className={styles.checkoutContent}>
                                    <div className={styles.checkoutContentPlace}>
                                      <Image src={salonOne} alt="salon" className={styles.checkoutContentPlaceSrc}/>
                                      <p className={styles.checkoutContentPlaceName}>Nihala Beauty Salon</p>
                                      <span className={`${styles.checkoutContentStatus} ${styles.completed}`}>Completed</span>
                                    </div>
                                    <div className={styles.checkoutContentStaffDuration}>
                                      <div className={styles.checkoutContentItem}>
                                        <p className={styles.checkoutContentItemTitle}>Specialist</p>
                                        <p className={styles.checkoutContentItemValue}>Jane</p>
                                      </div>
                                      <div className={styles.checkoutContentItem}>
                                        <p className={styles.checkoutContentItemTitle}>Total Duration</p>
                                        <p className={styles.checkoutContentItemValue}>1h 30m</p>
                                      </div>
                                    </div>
                                  </div>
                                  <div className={styles.checkoutServices}>
                                    <div className={styles.checkoutServicesItem}>
                                      <div className={styles.checkoutServicesItemName}>
                                        <p className={styles.checkoutServicesItemTitle}>Blow Dry</p>
                                        <p className={styles.checkoutServicesItemDuration}>11.00 - 12.00 <span className={styles.divider}></span> 1h</p>
                                      </div>
                                      <div className={styles.checkoutServicesItemPrice}>
                                        <p className={styles.checkoutServicesItemPriceValue}>£45.00</p>
                                        <p className={styles.checkoutServicesItemPriceDiscount}>-£12.00</p>
                                      </div>
                                    </div>
                                    <div className={styles.checkoutServicesItem}>
                                      <div className={styles.checkoutServicesItemName}>
                                        <p className={styles.checkoutServicesItemTitle}>Hair Cut</p>
                                        <p className={styles.checkoutServicesItemDuration}>11.00 - 12.00 <span className={styles.divider}></span> 1h</p>
                                      </div>
                                      <div className={styles.checkoutServicesItemPrice}>
                                        <p className={styles.checkoutServicesItemPriceValue}>£45.00</p>
                                      </div>
                                    </div>
                                    <div className={styles.checkoutServicesItem}>
                                      <div className={styles.checkoutServicesItemName}>
                                        <p className={styles.checkoutServicesItemTitle}>Arm Waxing</p>
                                        <p className={styles.checkoutServicesItemDuration}>11.00 - 12.00 <span className={styles.divider}></span> 1h</p>
                                      </div>
                                      <div className={styles.checkoutServicesItemPrice}>
                                        <p className={styles.checkoutServicesItemPriceValue}>£45.00</p>
                                      </div>
                                    </div>
                                  </div>
                                </div>  
                                <div className={styles.myBookingsItemDivider}></div>
                                <div className={styles.myBookingsItemContentTotal}>
                                  <div className={styles.myBookingsItemContentTotalContent}>
                                    <div className={styles.myBookingsItemContentTotalContentHeader}>
                                      <p className={styles.myBookingsItemContentTotalContentHeaderTitle}>Total</p>
                                      <p className={styles.myBookingsItemContentTotalContentHeaderValue}>£45.00</p>
                                    </div>
                                    <Link href="#" className={`${styles.myBookingsItemContentTotalButton} ${styles.myBookingsItemContentTotalButtonPaid}`}>
                                      <IconApplePay className={`svgr-icon ${styles.myBookingsItemContentTotalButtonIcon} ${styles.IconApplePay}`} />
                                      <p>Paid with Apple Pay</p>
                                    </Link>
                                    <Link href="#" className={`${styles.myBookingsItemContentTotalButton} ${styles.myBookingsItemContentTotalButtonInvoice}`}>
                                      <IconDownload className={`svgr-icon ${styles.myBookingsItemContentTotalButtonIcon} ${styles.IconDownload}`} />                                      
                                      <p>Get PDF Invoice</p>
                                    </Link>
                                  </div>
                                  <div className={styles.myBookingsItemContentTotalFooter}>
                                    <Button href="#" variant="dark" className={styles.myBookingsItemContentTotalFooterBookAgain}>Book Again</Button>
                                    <Button href="#" variant="link" className={styles.myBookingsItemContentTotalFooterReview}>Leave a Review</Button>
                                  </div>                                  
                                </div>  
                              </div>
                            </div>
                            <div className={styles.myBookingsItem}>
                              <div className={styles.myBookingsItemHeader}>
                                <div className={styles.myBookingsItemHeaderLeft}>
                                  <div className={styles.myBookingsItemHeaderDate}>
                                    <p className={styles.myBookingsItemHeaderDateValue}>Today, 18 Jan 2023 at 10:00</p>                                                                      
                                  </div>
                                  <div className={styles.myBookingsItemHeaderBookingRef}>
                                    <p className={styles.myBookingsItemHeaderBookingRefLabel}>Booking Ref:</p>
                                    <p className={styles.myBookingsItemHeaderBookingRefValue}>#123456789</p>                           
                                  </div>
                                </div>
                                <div className={styles.myBookingsItemHeaderRight}>
                                  <Link href="#" className={`${styles.myBookingsItemHeaderLink} ${styles.myBookingsItemHeaderLinkReport}`}>
                                    <IconWarning className={`svgr-icon ${styles.myBookingsItemHeaderRightSrc} ${styles.IconWarning}`} />
                                  </Link>
                                  <Link href="#" className={`${styles.myBookingsItemHeaderLink} ${styles.myBookingsItemHeaderLinkDelete}`}>
                                    <IconTrash className={`svgr-icon ${styles.myBookingsItemHeaderRightSrc} ${styles.IconTrash}`} />
                                  </Link>
                                </div>
                              </div>
                              <div className={styles.myBookingsItemDivider}></div>
                              <div className={styles.myBookingsItemContent}>
                                <div className={styles.myBookingsItemContentLeft}>
                                  <div className={styles.checkoutContent}>
                                    <div className={styles.checkoutContentPlace}>
                                      <Image src={salonOne} alt="salon" className={styles.checkoutContentPlaceSrc}/>
                                      <p className={styles.checkoutContentPlaceName}>Nihala Beauty Salon</p>
                                      <span className={`${styles.checkoutContentStatus} ${styles.canceled}`}>Canceled</span>
                                    </div>
                                    <div className={styles.checkoutContentStaffDuration}>
                                      <div className={styles.checkoutContentItem}>
                                        <p className={styles.checkoutContentItemTitle}>Specialist</p>
                                        <p className={styles.checkoutContentItemValue}>Jane</p>
                                      </div>
                                      <div className={styles.checkoutContentItem}>
                                        <p className={styles.checkoutContentItemTitle}>Total Duration</p>
                                        <p className={styles.checkoutContentItemValue}>1h 30m</p>
                                      </div>
                                    </div>
                                  </div>
                                  <div className={styles.checkoutServices}>
                                    <div className={styles.checkoutServicesItem}>
                                      <div className={styles.checkoutServicesItemName}>
                                        <p className={styles.checkoutServicesItemTitle}>Hair Cut</p>
                                        <p className={styles.checkoutServicesItemDuration}>11.00 - 12.00 <span className={styles.divider}></span> 1h</p>
                                      </div>
                                      <div className={styles.checkoutServicesItemPrice}>
                                        <p className={styles.checkoutServicesItemPriceValue}>£45.00</p>
                                      </div>
                                    </div>
                                  </div>
                                </div>  
                                <div className={styles.myBookingsItemDivider}></div>
                                <div className={styles.myBookingsItemContentTotal}>
                                  <div className={styles.myBookingsItemContentTotalContent}>
                                    <div className={styles.myBookingsItemContentTotalContentHeader}>
                                      <p className={styles.myBookingsItemContentTotalContentHeaderTitle}>Total</p>
                                      <p className={styles.myBookingsItemContentTotalContentHeaderValue}>£45.00</p>
                                    </div>
                                  </div>
                                  <div className={styles.myBookingsItemContentTotalFooter}>
                                    <Button href="#" variant="dark" className={styles.myBookingsItemContentTotalFooterBookAgain}>Book Again</Button>
                                  </div>                                  
                                </div>  
                              </div>
                            </div>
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
      {/* Start Of : Modal Cancel  */}
      <div ref={modalWrapperRef} className={`${styles.modal} ${styles.modalCancel} ${modalOpen.modalCancel && styles.modalOpen} `}>
        <div className={`${styles.modalWrapper} ${styles.modalCancelWrapper}`}>
          <div className={styles.modalHeader}>
            <h4></h4>
            <button className={styles.modalClose} onClick={() =>{closeModal()}}>
              <IconXMark24x24 className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark24x24}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentCancel}`}>
              <h4 className={`${styles.modalContentCancelTitle}`}>Are you sure you want to cancel?</h4>
              <p className={`${styles.modalContentCancelSubtitle}`}>If you want to change the appointment time, you can reschedule your appointment.</p>
              <div className={`${styles.modalContentCancelButtonWrapper}`}>
                <Button href="#" variant="dark" className={`${styles.modalContentCancelButtonReschedule}`}>Reschedule</Button>
                <Button href="#" variant="link" className={`${styles.modalContentCancelButtonCancel}`}>Cancel</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* End Of : Modal Cancel  */}
    </InnerLayout>
  )
}

export default Page