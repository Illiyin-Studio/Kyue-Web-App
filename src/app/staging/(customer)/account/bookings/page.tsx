'use client'

import React, { useState, useEffect, useRef } from "react"
import { useSearchParams } from "next/navigation"
import InnerLayout from '@/app/staging/(customer)/components/layout'
import { Button, Container, Row, Col, Tab, Tabs, Nav, Badge, Modal } from 'react-bootstrap'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

import styles from './page.module.scss'
import salonOne from '@/assets/images/illustration/salon-1.png'
import salonFive from '@/assets/images/illustration/salon-5.png'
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
import IconStar from '@/assets/images/icons/icon-star.svg'
import IconStar32 from '@/assets/images/icons/icon-star-32.svg'
import IconPlus from '@/assets/images/icons/icon-plus.svg'
import IconXDelete from '@/assets/images/icons/icon-x-mark.svg'
import IllustrationEmptyDate from '@/assets/images/icons/icon-date-success.svg'

const Page = () => {
  //handle 'empty' query string
  const searchParams = useSearchParams()
  const [isEmpty, setIsEmpty] = useState(!!(searchParams && (searchParams.get('empty') || '') == 'true'));

  //Datepicker
  const [startDate, setStartDate] = useState<Date>();

  //Active NavTab
  const [activeTab, setActiveTab] = useState('upcoming');
  const handleTabChange = (eventKey: any) => {
    setActiveTab(eventKey);
  };

  //text area count char
  const [text, setText] = useState('');
  const [count, setCount] = useState(0);
  const handleChange = (event: any) => {
    const { value } = event.target;
    setText(value);
    setCount(value.length);
  };

  //for modal pop up 
  const [ModalRescheduled, setModalRescheduled] = useState(false);
  const handleModalRescheduledClose = () => setModalRescheduled(false);
  const handleModalRescheduledShow = () => setModalRescheduled(true);

  const [ModalCancel, setModalCancel] = useState(false);
  const handleModalCancelClose = () => setModalCancel(false);
  const handleModalCancelShow = () => setModalCancel(true);

  const [ModalReview, setModalReview] = useState(false);
  const handleModalReviewClose = () => setModalReview(false);
  const handleModalReviewShow = () => setModalReview(true);


  //For Review Star
  const [hoverStar, setHoverStar] = useState<number | null>(null);
  const [activeStar, setActiveStar] = useState<number | null>(null);

  const handleStarHover = (starNumber: number | null) => {
    if (starNumber !== null) {
      setHoverStar(starNumber); // Set the activeStar state when hovering
    } else {
      setHoverStar(null); // Clear the activeStar state when leaving
    }
  };

  const handleStarClick = (starNumber: number) => {
    setActiveStar(starNumber);
  };

  //Function Upload Image / Videos Preview
  const [files, setFiles] = useState<File[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles: File[] = Array.from(e.target.files);
      setFiles(selectedFiles);
    }
  };

  const handleRemoveFile = (fileIndex: number) => {
    const updatedFiles = [...files];
    updatedFiles.splice(fileIndex, 1);
    setFiles(updatedFiles);
  };


  //Active NavTab
  const [reviewState, setReviewState] = useState(false);
  const handleReviewShow = function () {
    setReviewState(true);
  };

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
                    <Link href='/staging/account/settings' className={styles.sidebarLoginItem}>
                      <IconAccount className={`svgr-icon ${styles.sidebarLoginItemSrc} ${styles.IconAccount}`} />
                      <p className={styles.sidebarLoginItemName}>Account Settings</p>
                      <CaretRight className={`svgr-icon ${styles.sidebarLoginItemSrc} ${styles.CaretRight}`} />
                    </Link>
                    <Link href='/staging/account/bookings' className={`${styles.sidebarLoginItem} ${styles.active}`}>
                      <IconDate className={`svgr-icon ${styles.sidebarLoginItemSrc} ${styles.IconDate}`} />
                      <p className={styles.sidebarLoginItemName}>My Bookings</p>
                      <CaretRight className={`svgr-icon ${styles.sidebarLoginItemSrc} ${styles.CaretRight}`} />
                    </Link>
                    <Link href='/staging/account/saved' className={styles.sidebarLoginItem}>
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
                          {!isEmpty && (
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
                                    <Link href="#" className={`${styles.myBookingsItemHeaderLink} ${styles.myBookingsItemHeaderLinkReschedule}`} onClick={(e) => { e.preventDefault(); handleModalRescheduledShow(); }}>
                                      <IconDateV2 className={`svgr-icon ${styles.myBookingsItemHeaderRightSrc} ${styles.IconDateV2}`} />
                                    </Link>
                                    <Link href="#" className={`${styles.myBookingsItemHeaderLink} ${styles.myBookingsItemHeaderLinkComment}`}>
                                      <IconChat className={`svgr-icon ${styles.myBookingsItemHeaderRightSrc} ${styles.IconChat}`} />
                                    </Link>
                                    <Link href="#" className={`${styles.myBookingsItemHeaderLink} ${styles.myBookingsItemHeaderLinkCancel}`} onClick={(e) => { e.preventDefault(); handleModalCancelShow(); }}>
                                      <IconXMark className={`svgr-icon ${styles.myBookingsItemHeaderRightSrc} ${styles.IconXMark}`} />
                                    </Link>
                                  </div>
                                </div>
                                <div className={styles.myBookingsItemDivider}></div>
                                <div className={styles.myBookingsItemContent}>
                                  <div className={styles.myBookingsItemContentLeft}>
                                    <div className={styles.checkoutContent}>
                                      <div className={styles.checkoutContentPlace}>
                                        <Image src={salonOne} alt="salon" className={styles.checkoutContentPlaceSrc} />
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
                                    <Link href="#" className={`${styles.myBookingsItemHeaderLink} ${styles.myBookingsItemHeaderLinkReschedule}`} onClick={(e) => { e.preventDefault(); handleModalRescheduledShow(); }}>
                                      <IconDateV2 className={`svgr-icon ${styles.myBookingsItemHeaderRightSrc} ${styles.IconDateV2}`} />
                                    </Link>
                                    <Link href="#" className={`${styles.myBookingsItemHeaderLink} ${styles.myBookingsItemHeaderLinkComment}`}>
                                      <IconChat className={`svgr-icon ${styles.myBookingsItemHeaderRightSrc} ${styles.IconChat}`} />
                                    </Link>
                                    <Link href="#" className={`${styles.myBookingsItemHeaderLink} ${styles.myBookingsItemHeaderLinkCancel}`} onClick={(e) => { e.preventDefault(); handleModalCancelShow(); }}>
                                      <IconXMark className={`svgr-icon ${styles.myBookingsItemHeaderRightSrc} ${styles.IconXMark}`} />
                                    </Link>
                                  </div>
                                </div>
                                <div className={styles.myBookingsItemDivider}></div>
                                <div className={styles.myBookingsItemContent}>
                                  <div className={styles.myBookingsItemContentLeft}>
                                    <div className={styles.checkoutContent}>
                                      <div className={styles.checkoutContentPlace}>
                                        <Image src={salonOne} alt="salon" className={styles.checkoutContentPlaceSrc} />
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
                          )}

                          {isEmpty && (
                            <div className={styles.EmptyWrapper}>
                              <IllustrationEmptyDate className={`svgr-icon ${styles.EmptyWrapperSrc} ${styles.IllustrationEmptyDate}`} />
                              <div className={styles.emptyWrapperContent}>
                                <h4 className={styles.emptyWrapperContentTitle}>You don’t have any upcoming bookings</h4>
                                <p className={styles.emptyWrapperContentSubtitle}>Have fun making some! Any booking you make will show up here</p>
                              </div>
                              <Button href="#" variant="dark" className={styles.emptyWrapperButton}>Search Service</Button>
                            </div>
                          )}
                        </Tab.Pane>
                        <Tab.Pane className={`${styles.myBookingsTabPane} ${activeTab === "previous" ? styles.active : ""}`} eventKey="previous">
                          {!isEmpty && (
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
                                        <Image src={salonOne} alt="salon" className={styles.checkoutContentPlaceSrc} />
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
                                      <Button href="#" variant="link" className={styles.myBookingsItemContentTotalFooterReview} onClick={(e) => { e.preventDefault(); handleModalReviewShow(); }}>Leave a Review</Button>
                                    </div>
                                  </div>
                                </div>
                                <div className={`${styles.myBookingsItemReview} ${reviewState === true ? "" : "d-none"}`}>
                                  <p className={styles.myBookingsItemReviewTitle}>Your Review</p>
                                  <div className={styles.myBookingsItemReviewContent}>
                                    <div className={styles.myBookingsItemReviewContentHeader}>
                                      <div className={styles.myBookingsItemReviewContentHeaderImage}>
                                        <Image className={styles.myBookingsItemReviewContentHeaderImageSrc} src={ProfilePicture} priority={true} placeholder='empty' alt='Salon One' />
                                      </div>
                                      <div className={styles.myBookingsItemReviewContentHeaderProfileWrapper}>
                                        <p className={styles.myBookingsItemReviewContentHeaderProfileName}>Janneth Alexandra</p>
                                        <div className={styles.myBookingsItemReviewContentHeaderProfileRating}>
                                          <div className={styles.bookingRating}>
                                            <IconStar className={`svgr-icon ${styles.myBookingsItemReviewContentHeaderProfileRatingSrc} ${styles.IconStar}`} />
                                            <IconStar className={`svgr-icon ${styles.myBookingsItemReviewContentHeaderProfileRatingSrc} ${styles.IconStar}`} />
                                            <IconStar className={`svgr-icon ${styles.myBookingsItemReviewContentHeaderProfileRatingSrc} ${styles.IconStar}`} />
                                            <IconStar className={`svgr-icon ${styles.myBookingsItemReviewContentHeaderProfileRatingSrc} ${styles.IconStar}`} />
                                            <IconStar className={`svgr-icon ${styles.myBookingsItemReviewContentHeaderProfileRatingSrc} ${styles.IconStar} ${styles.disabled}`} />
                                          </div>
                                          <div className={styles.divider}></div>
                                          <p className={styles.ratingDates}>Dec 27, 2023</p>
                                        </div>
                                      </div>
                                    </div>
                                    <div className={styles.divider}></div>
                                    <div className={styles.myBookingsItemReviewContentBody}>
                                      I really love with this service
                                    </div>
                                    <div className={styles.myBookingsItemReviewContentFilesWrapper}>
                                      <div className={styles.myBookingsItemReviewContentFilesGroup}>
                                        <div className={styles.myBookingsItemReviewContentFilesItem}>
                                          <Image className={styles.myBookingsItemReviewContentFilesItemSrc} src={salonFive} priority={true} placeholder='empty' alt='Salon One' width={80} height={80} />
                                        </div>
                                      </div>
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
                                        <Image src={salonOne} alt="salon" className={styles.checkoutContentPlaceSrc} />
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
                          )}

                          {isEmpty && (
                            <div className={styles.EmptyWrapper}>
                              <IllustrationEmptyDate className={`svgr-icon ${styles.EmptyWrapperSrc} ${styles.IllustrationEmptyDate}`} />
                              <div className={styles.emptyWrapperContent}>
                                <h4 className={styles.emptyWrapperContentTitle}>You don’t have any previous bookings</h4>
                                <p className={styles.emptyWrapperContentSubtitle}>Have fun making some! Any booking you make will show up here</p>
                              </div>
                              <Button href="#" variant="dark" className={styles.emptyWrapperButton}>Search Service</Button>
                            </div>
                          )}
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
      <Modal show={ModalCancel} onHide={handleModalCancelClose} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.modalCancel}`}
        contentClassName={`${styles.modalCancelContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.modalCancelWrapper}`}>
          <div className={styles.modalHeader}>
            <h4></h4>
            <button className={styles.modalClose} onClick={() => { handleModalCancelClose() }}>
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
      </Modal>
      {/* End Of : Modal Cancel  */}
      {/* Start Of : Modal Review  */}
      <Modal show={ModalReview} onHide={handleModalReviewClose} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.modalReview}`}
        contentClassName={`${styles.modalReviewContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.modalReviewWrapper}`}>
          <div className={styles.modalHeader}>
            <h4>Leave a Review</h4>
            <button className={styles.modalClose} onClick={() => { handleModalReviewClose() }}>
              <IconXMark24x24 className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark24x24}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentReview}`}>
              <div className={styles.modalContentReviewContent}>
                <Image src={salonOne} alt="salon" className={styles.checkoutContentPlaceSrc} />
                <div className={styles.modalContentReviewContentPlace}>
                  <p className={styles.modalContentReviewContentPlaceName}>Nihala Beauty Salon</p>
                  <p className={styles.modalContentReviewContentPlaceAddress}>16 Newgate Street, United Kingdom</p>
                </div>
              </div>
              <div className={styles.modalContentReviewRating}>
                {[1, 2, 3, 4, 5].map((starNumber) => (
                  <div
                    className={`${styles.modalContentReviewRatingItem} 
                                ${hoverStar !== null && starNumber <= (hoverStar as number) && styles.activeHovered} 
                                ${activeStar !== null && starNumber <= (activeStar as number) && styles.activeChecked}`}
                    key={starNumber}
                  >
                    <input
                      type="checkbox"
                      id={`ReviewStar${starNumber}`}
                      name="ReviewRatingStar"
                      value={`ReviewStar${starNumber}`}
                      className={styles.modalContentReviewRatingItemCheck}
                    />
                    <label
                      htmlFor={`ReviewStar${starNumber}`}
                      className={`${styles.modalContentReviewRatingItemCheckLabel}`}
                      onMouseEnter={() => handleStarHover(starNumber)}
                      onMouseLeave={() => handleStarHover(null)}
                      onClick={() => handleStarClick(starNumber)}
                    >
                      <IconStar32 className={`svgr-icon ${styles.modalContentReviewRatingSrc} ${styles.IconStar32}`} />
                    </label>
                  </div>
                ))}
              </div>
              <div className={styles.modalContentDivider}>
              </div>
              <div className={styles.modalContentReviewComment}>
                <p className={styles.modalContentReviewCommentTitle}>Leave a comment</p>
                <div className={styles.modalContentReviewCommentInput}>
                  <textarea className={styles.modalContentReviewCommentInputTextarea} value={text} onChange={handleChange} maxLength={250} />
                  <p className={styles.modalContentReviewCommentInputCount}>{count}/250</p>
                </div>
              </div>
              <div className={styles.modalContentReviewUpload}>
                <p className={styles.modalContentReviewUploadTitle}>Upload a photo or video</p>
                <div className={styles.modalContentReviewUploadWrapper}>
                  <div className={styles.modalContentReviewUploadGroup}>
                    <div className={styles.modalContentReviewUploadItem}>
                      <input type="file" id="fileInput" multiple accept="image/*, video/*" onChange={handleFileChange} className={styles.fileInput} />
                      <label htmlFor="fileInput" className={styles.fileInputLabel}>
                        <IconPlus className={`svgr-icon ${styles.fileInputLabelSrc} ${styles.IconPlus}`} />
                      </label>
                    </div>

                    {files.map((file, index) => (
                      <div key={index} className={styles.modalContentReviewUploadItem}>
                        <div className={styles.filePreview}>
                          {file.type.startsWith('image') ? (
                            <img src={URL.createObjectURL(file)} alt={`Preview ${index}`} />
                          ) : (
                            <video controls>
                              <source src={URL.createObjectURL(file)} type={file.type} />
                              Your browser does not support the video tag.
                            </video>
                          )}
                        </div>
                        <button className={styles.filePreviewDelete} onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleRemoveFile(index); }}>
                          <IconXDelete className={`svgr-icon ${styles.filePreviewDeleteSrc} ${styles.IconXDelete}`} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <Button href="#" variant="dark" className={`${styles.modalContentReviewButton}`} onClick={(e) => { e.preventDefault(); handleReviewShow(); handleModalReviewClose(); }}>Leave a Review</Button>
            </div>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Review  */}
      {/* Start Of : Modal Rescheduled  */}
      <Modal show={ModalRescheduled} onHide={handleModalRescheduledClose} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.modalRescheduled}`}
        contentClassName={`${styles.modalRescheduledContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.modalRescheduledWrapper}`}>
          <div className={styles.modalHeader}>
            <h4>Reschedule Booking</h4>
            <button className={styles.modalClose} onClick={() => { handleModalRescheduledClose() }}>
              <IconXMark24x24 className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark24x24}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentRescheduled}`}>
              <div className={`${styles.modalContentRescheduledWrapper}`}>
                <div className={styles.rescheduleContent}>
                  <div className={styles.rescheduleContentPlace}>
                    <Image src={salonOne} alt="salon" className={styles.rescheduleContentPlaceSrc} />
                    <p className={styles.rescheduleContentPlaceName}>Nihala Beauty Salon</p>
                  </div>
                  <div className={styles.rescheduleContentStaffDuration}>
                    <div className={styles.rescheduleContentItem}>
                      <p className={styles.rescheduleContentItemTitle}>Specialist</p>
                      <p className={styles.rescheduleContentItemValue}>Jane</p>
                    </div>
                    <div className={styles.rescheduleContentItem}>
                      <p className={styles.rescheduleContentItemTitle}>Total Duration</p>
                      <p className={styles.rescheduleContentItemValue}>1h 30m</p>
                    </div>
                  </div>
                  <div className={styles.divider}></div>
                  <div className={styles.rescheduleServicesItem}>
                    <div className={styles.rescheduleServicesItemName}>
                      <p className={styles.rescheduleServicesItemTitle}>Hair Cut</p>
                      <p className={styles.rescheduleServicesItemDuration}>11.00 - 12.00 <span className={styles.divider}></span> 1h</p>
                    </div>
                    <div className={styles.rescheduleServicesItemPrice}>
                      <p className={styles.rescheduleServicesItemPriceValue}>£45.00</p>
                    </div>
                  </div>
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="formUserPassword" className={styles.formGroupLabel}>Select Date and Time</label>
                  <div className={styles.formGroupDatepicker}>
                    <DatePicker className={styles.formGroupDatepickerInput} selected={startDate} onChange={(date: Date) => setStartDate(date)} dateFormat="d MMMM yyyy" name={'userPasswordBirth'} id={'formUserPassword'} placeholderText='Rescheduled Date' />
                  </div>
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="RescheduledComment" className={styles.formGroupLabel}>Leave a comment <span>(Optional)</span></label>
                  <div className={styles.formGroupTextarea}>
                    <textarea id="RescheduledComment" className={styles.formGroupTextareaInput} value={text} onChange={handleChange} maxLength={250} />
                    <p className={styles.formGroupTextareaCount}>{count}/250</p>
                  </div>
                </div>
              </div>
              <Button href="#" variant="dark" className={`${styles.rescheduleSubmit}`}>Save Changes</Button>
            </div>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Rescheduled  */}
    </InnerLayout>
  )
}

export default Page