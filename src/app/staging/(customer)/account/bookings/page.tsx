'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'next/navigation';
import InnerLayout from '@/app/staging/(customer)/components/layout';
import { Button, Container, Row, Col, Tab, Tabs, Nav, Badge, Modal } from 'react-bootstrap';
import Image, { StaticImageData } from 'next/image';
import Link from 'next/link';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

import { Calendar } from 'react-date-range';
import 'react-date-range/dist/styles.css'; // main style file
import 'react-date-range/dist/theme/default.css'; // theme css file

import styles from './page.module.scss';
import salonOne from '@/assets/images/illustration/salon-1.png';
import salonFive from '@/assets/images/illustration/salon-5.png';
import ProfilePicture from '@/assets/images/illustration/booking-staff-1.png';
import IconAccount from '@/assets/images/icons/icon-account.svg';
import IconDate from '@/assets/images/icons/icon-date--white.svg';
import IconDateV2 from '@/assets/images/icons/icon-date-v2-20x20.svg';
import IconChat from '@/assets/images/icons/icon-chat-20x20.svg';
import IconXMark from '@/assets/images/icons/x-mark-20x20.svg';
import IconXMark24x24 from '@/assets/images/icons/x-mark-24x24.svg';
import IconSaved from '@/assets/images/icons/icon-saved.svg';
import IconFaq from '@/assets/images/icons/icon-faq.svg';
import IconShield from '@/assets/images/icons/icon-shield.svg';
import CaretRight from '@/assets/images/icons/icon-caret-right.svg';
import IconApplePay from '@/assets/images/icons/icon-apple-pay-20x20.svg';
import IconMoney from '@/assets/images/icons/icon-money-24x24.svg';
import IconDownload from '@/assets/images/icons/icon-download-simple.svg';
import IconTrash from '@/assets/images/icons/icon-trash-20x20.svg';
import IconWarning from '@/assets/images/icons/icon-warning-20x20.svg';
import IconStar from '@/assets/images/icons/icon-star.svg';
import IconStar32 from '@/assets/images/icons/icon-star-32.svg';
import IconPlus from '@/assets/images/icons/icon-plus.svg';
import IconXDelete from '@/assets/images/icons/icon-x-mark.svg';
import IllustrationEmptyDate from '@/assets/images/icons/icon-date-success.svg';
import IconMorning from '@/assets/images/icons/icon-morning.svg';
import IconAfternoon from '@/assets/images/icons/icon-afternoon.svg';
import IconEvening from '@/assets/images/icons/icon-evening.svg';

const Page = () => {
  //handle 'empty' query string
  const searchParams = useSearchParams();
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

  // For date & time picker
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState('');
  const handleDateChange = (item: Date) => {
    setSelectedDate(item);
  };

  const handleTimeChange = (event: React.MouseEvent<HTMLInputElement, MouseEvent>) => {
    const selectedTime = event.currentTarget.value.slice(-5);
    setSelectedTime(selectedTime);
  };
  const formatDate = (date: Date): string => {
    const options: Intl.DateTimeFormatOptions = {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    };
    const formattedDate = date.toLocaleDateString(undefined, options);
    const [month, day, year] = formattedDate.split(' ');
    return `${day} ${month} ${year}`;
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

  const [ModalDate, setModalDate] = useState(false);
  const handleModalDateClose = () => setModalDate(false);
  const handleModalDateShow = () => setModalDate(true);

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
    <>
      <div className={styles.myBookings}>
        <div className={styles.myBookingsHeader}>
          <h1 className={styles.myBookingsTitle}>My Bookings</h1>
        </div>
        <Tab.Container id='myBookingsTab' defaultActiveKey={activeTab} onSelect={handleTabChange}>
          <Row>
            <Col>
              <Nav variant='pills' className={`${styles.myBookingsNavHeader} ${'flex-column'}`}>
                <Nav.Item className={`${styles.myBookingsNavHeaderItem} ${activeTab === 'upcoming' ? styles.active : ''}`}>
                  <Nav.Link eventKey='upcoming' className={`${styles.myBookingsNavHeaderItemLink}`}>
                    Upcoming <span className={`${styles.myBookingsNavHeaderCount} ${styles.myBookingsNavHeaderCountUpcoming}`}>(2)</span>
                  </Nav.Link>
                </Nav.Item>
                <Nav.Item className={`${styles.myBookingsNavHeaderItem} ${activeTab === 'previous' ? styles.active : ''}`}>
                  <Nav.Link eventKey='previous' className={`${styles.myBookingsNavHeaderItemLink}`}>
                    Previous <span className={`${styles.myBookingsNavHeaderCount} ${styles.myBookingsNavHeaderCountUpcoming}`}>(10)</span>
                  </Nav.Link>
                </Nav.Item>
              </Nav>
            </Col>
          </Row>
          <Row>
            <Col>
              <Tab.Content className={styles.myBookingsTabContent}>
                <Tab.Pane className={`${styles.myBookingsTabPane} ${activeTab === 'upcoming' ? styles.active : ''}`} eventKey='upcoming'>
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
                            <Link
                              href='#'
                              className={`${styles.myBookingsItemHeaderLink} ${styles.myBookingsItemHeaderLinkReschedule}`}
                              onClick={(e) => {
                                e.preventDefault();
                                handleModalRescheduledShow();
                              }}>
                              <IconDateV2 className={`svgr-icon ${styles.myBookingsItemHeaderRightSrc} ${styles.IconDateV2}`} />
                            </Link>
                            <Link href='#' className={`${styles.myBookingsItemHeaderLink} ${styles.myBookingsItemHeaderLinkComment}`}>
                              <IconChat className={`svgr-icon ${styles.myBookingsItemHeaderRightSrc} ${styles.IconChat}`} />
                            </Link>
                            <Link
                              href='#'
                              className={`${styles.myBookingsItemHeaderLink} ${styles.myBookingsItemHeaderLinkCancel}`}
                              onClick={(e) => {
                                e.preventDefault();
                                handleModalCancelShow();
                              }}>
                              <IconXMark className={`svgr-icon ${styles.myBookingsItemHeaderRightSrc} ${styles.IconXMark}`} />
                            </Link>
                          </div>
                        </div>
                        <div className={styles.myBookingsItemDivider}></div>
                        <div className={styles.myBookingsItemContent}>
                          <div className={styles.myBookingsItemContentLeft}>
                            <div className={styles.checkoutContent}>
                              <div className={styles.checkoutContentPlace}>
                                <Image src={salonOne} alt='salon' className={styles.checkoutContentPlaceSrc} />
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
                                  <p className={styles.checkoutServicesItemDuration}>
                                    11.00 - 12.00 <span className={styles.divider}></span> 1h
                                  </p>
                                </div>
                                <div className={styles.checkoutServicesItemPrice}>
                                  <p className={styles.checkoutServicesItemPriceValue}>£45.00</p>
                                  <p className={styles.checkoutServicesItemPriceDiscount}>-£12.00</p>
                                </div>
                              </div>
                              <div className={styles.checkoutServicesItem}>
                                <div className={styles.checkoutServicesItemName}>
                                  <p className={styles.checkoutServicesItemTitle}>Hair Cut</p>
                                  <p className={styles.checkoutServicesItemDuration}>
                                    11.00 - 12.00 <span className={styles.divider}></span> 1h
                                  </p>
                                </div>
                                <div className={styles.checkoutServicesItemPrice}>
                                  <p className={styles.checkoutServicesItemPriceValue}>£45.00</p>
                                </div>
                              </div>
                              <div className={styles.checkoutServicesItem}>
                                <div className={styles.checkoutServicesItemName}>
                                  <p className={styles.checkoutServicesItemTitle}>Arm Waxing</p>
                                  <p className={styles.checkoutServicesItemDuration}>
                                    11.00 - 12.00 <span className={styles.divider}></span> 1h
                                  </p>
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
                              <Link href='#' className={`${styles.myBookingsItemContentTotalButton} ${styles.myBookingsItemContentTotalButtonPaid}`}>
                                <IconApplePay className={`svgr-icon ${styles.myBookingsItemContentTotalButtonIcon} ${styles.IconApplePay}`} />
                                <p>Paid with Apple Pay</p>
                              </Link>
                              <Link href='#' className={`${styles.myBookingsItemContentTotalButton} ${styles.myBookingsItemContentTotalButtonInvoice}`}>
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
                            <Link
                              href='#'
                              className={`${styles.myBookingsItemHeaderLink} ${styles.myBookingsItemHeaderLinkReschedule}`}
                              onClick={(e) => {
                                e.preventDefault();
                                handleModalRescheduledShow();
                              }}>
                              <IconDateV2 className={`svgr-icon ${styles.myBookingsItemHeaderRightSrc} ${styles.IconDateV2}`} />
                            </Link>
                            <Link href='#' className={`${styles.myBookingsItemHeaderLink} ${styles.myBookingsItemHeaderLinkComment}`}>
                              <IconChat className={`svgr-icon ${styles.myBookingsItemHeaderRightSrc} ${styles.IconChat}`} />
                            </Link>
                            <Link
                              href='#'
                              className={`${styles.myBookingsItemHeaderLink} ${styles.myBookingsItemHeaderLinkCancel}`}
                              onClick={(e) => {
                                e.preventDefault();
                                handleModalCancelShow();
                              }}>
                              <IconXMark className={`svgr-icon ${styles.myBookingsItemHeaderRightSrc} ${styles.IconXMark}`} />
                            </Link>
                          </div>
                        </div>
                        <div className={styles.myBookingsItemDivider}></div>
                        <div className={styles.myBookingsItemContent}>
                          <div className={styles.myBookingsItemContentLeft}>
                            <div className={styles.checkoutContent}>
                              <div className={styles.checkoutContentPlace}>
                                <Image src={salonOne} alt='salon' className={styles.checkoutContentPlaceSrc} />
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
                                  <p className={styles.checkoutServicesItemDuration}>
                                    11.00 - 12.00 <span className={styles.divider}></span> 1h
                                  </p>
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
                              <Link href='#' className={`${styles.myBookingsItemContentTotalButton} ${styles.myBookingsItemContentTotalButtonPaid}`}>
                                <IconMoney className={`svgr-icon ${styles.myBookingsItemContentTotalButtonIcon} ${styles.IconMoney}`} />
                                <p>Paid at Venue</p>
                              </Link>
                              <Link href='#' className={`${styles.myBookingsItemContentTotalButton} ${styles.myBookingsItemContentTotalButtonInvoice}`}>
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
                      <Button href='/staging/search' variant='dark' className={styles.emptyWrapperButton}>
                        Search Service
                      </Button>
                    </div>
                  )}
                </Tab.Pane>
                <Tab.Pane className={`${styles.myBookingsTabPane} ${activeTab === 'previous' ? styles.active : ''}`} eventKey='previous'>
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
                            <Link href='#' className={`${styles.myBookingsItemHeaderLink} ${styles.myBookingsItemHeaderLinkReport}`}>
                              <IconWarning className={`svgr-icon ${styles.myBookingsItemHeaderRightSrc} ${styles.IconWarning}`} />
                            </Link>
                            <Link href='#' className={`${styles.myBookingsItemHeaderLink} ${styles.myBookingsItemHeaderLinkDelete}`}>
                              <IconTrash className={`svgr-icon ${styles.myBookingsItemHeaderRightSrc} ${styles.IconTrash}`} />
                            </Link>
                          </div>
                        </div>
                        <div className={styles.myBookingsItemDivider}></div>
                        <div className={styles.myBookingsItemContent}>
                          <div className={styles.myBookingsItemContentLeft}>
                            <div className={styles.checkoutContent}>
                              <div className={styles.checkoutContentPlace}>
                                <Image src={salonOne} alt='salon' className={styles.checkoutContentPlaceSrc} />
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
                                  <p className={styles.checkoutServicesItemDuration}>
                                    11.00 - 12.00 <span className={styles.divider}></span> 1h
                                  </p>
                                </div>
                                <div className={styles.checkoutServicesItemPrice}>
                                  <p className={styles.checkoutServicesItemPriceValue}>£45.00</p>
                                  <p className={styles.checkoutServicesItemPriceDiscount}>-£12.00</p>
                                </div>
                              </div>
                              <div className={styles.checkoutServicesItem}>
                                <div className={styles.checkoutServicesItemName}>
                                  <p className={styles.checkoutServicesItemTitle}>Hair Cut</p>
                                  <p className={styles.checkoutServicesItemDuration}>
                                    11.00 - 12.00 <span className={styles.divider}></span> 1h
                                  </p>
                                </div>
                                <div className={styles.checkoutServicesItemPrice}>
                                  <p className={styles.checkoutServicesItemPriceValue}>£45.00</p>
                                </div>
                              </div>
                              <div className={styles.checkoutServicesItem}>
                                <div className={styles.checkoutServicesItemName}>
                                  <p className={styles.checkoutServicesItemTitle}>Arm Waxing</p>
                                  <p className={styles.checkoutServicesItemDuration}>
                                    11.00 - 12.00 <span className={styles.divider}></span> 1h
                                  </p>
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
                              <Link href='#' className={`${styles.myBookingsItemContentTotalButton} ${styles.myBookingsItemContentTotalButtonPaid}`}>
                                <IconApplePay className={`svgr-icon ${styles.myBookingsItemContentTotalButtonIcon} ${styles.IconApplePay}`} />
                                <p>Paid with Apple Pay</p>
                              </Link>
                              <Link href='#' className={`${styles.myBookingsItemContentTotalButton} ${styles.myBookingsItemContentTotalButtonInvoice}`}>
                                <IconDownload className={`svgr-icon ${styles.myBookingsItemContentTotalButtonIcon} ${styles.IconDownload}`} />
                                <p>Get PDF Invoice</p>
                              </Link>
                            </div>
                            <div className={styles.myBookingsItemContentTotalFooter}>
                              <Button href='#' variant='dark' className={styles.myBookingsItemContentTotalFooterBookAgain}>
                                Book Again
                              </Button>
                              <Button
                                href='#'
                                variant='link'
                                className={styles.myBookingsItemContentTotalFooterReview}
                                onClick={(e) => {
                                  e.preventDefault();
                                  handleModalReviewShow();
                                }}>
                                Leave a Review
                              </Button>
                            </div>
                          </div>
                        </div>
                        <div className={`${styles.myBookingsItemReview} ${reviewState === true ? '' : 'd-none'}`}>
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
                            <div className={styles.myBookingsItemReviewContentBody}>I really love with this service</div>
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
                            <Link href='#' className={`${styles.myBookingsItemHeaderLink} ${styles.myBookingsItemHeaderLinkReport}`}>
                              <IconWarning className={`svgr-icon ${styles.myBookingsItemHeaderRightSrc} ${styles.IconWarning}`} />
                            </Link>
                            <Link href='#' className={`${styles.myBookingsItemHeaderLink} ${styles.myBookingsItemHeaderLinkDelete}`}>
                              <IconTrash className={`svgr-icon ${styles.myBookingsItemHeaderRightSrc} ${styles.IconTrash}`} />
                            </Link>
                          </div>
                        </div>
                        <div className={styles.myBookingsItemDivider}></div>
                        <div className={styles.myBookingsItemContent}>
                          <div className={styles.myBookingsItemContentLeft}>
                            <div className={styles.checkoutContent}>
                              <div className={styles.checkoutContentPlace}>
                                <Image src={salonOne} alt='salon' className={styles.checkoutContentPlaceSrc} />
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
                                  <p className={styles.checkoutServicesItemDuration}>
                                    11.00 - 12.00 <span className={styles.divider}></span> 1h
                                  </p>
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
                              <Button href='#' variant='dark' className={styles.myBookingsItemContentTotalFooterBookAgain}>
                                Book Again
                              </Button>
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
                      <Button href='/staging/search' variant='dark' className={styles.emptyWrapperButton}>
                        Search Service
                      </Button>
                    </div>
                  )}
                </Tab.Pane>
              </Tab.Content>
            </Col>
          </Row>
        </Tab.Container>
      </div>

      {/* Start Of : Modal Cancel  */}
      <Modal show={ModalCancel} onHide={handleModalCancelClose} animation={true} centered={true} dialogClassName={`${styles.modalBootstrap} ${styles.modalCancel}`} contentClassName={`${styles.modalCancelContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.modalCancelWrapper}`}>
          <div className={styles.modalHeader}>
            <h4></h4>
            <button
              className={styles.modalClose}
              onClick={() => {
                handleModalCancelClose();
              }}>
              <IconXMark24x24 className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark24x24}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentCancel}`}>
              <h4 className={`${styles.modalContentCancelTitle}`}>Are you sure you want to cancel?</h4>
              <p className={`${styles.modalContentCancelSubtitle}`}>If you want to change the appointment time, you can reschedule your appointment.</p>
              <div className={`${styles.modalContentCancelButtonWrapper}`}>
                <Button href='#' variant='dark' className={`${styles.modalContentCancelButtonReschedule}`}>
                  Reschedule
                </Button>
                <Button href='#' variant='link' className={`${styles.modalContentCancelButtonCancel}`}>
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Cancel  */}
      {/* Start Of : Modal Review  */}
      <Modal show={ModalReview} onHide={handleModalReviewClose} animation={true} centered={true} dialogClassName={`${styles.modalBootstrap} ${styles.modalReview}`} contentClassName={`${styles.modalReviewContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.modalReviewWrapper}`}>
          <div className={styles.modalHeader}>
            <h4>Leave a Review</h4>
            <button
              className={styles.modalClose}
              onClick={() => {
                handleModalReviewClose();
              }}>
              <IconXMark24x24 className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark24x24}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentReview}`}>
              <div className={styles.modalContentReviewContent}>
                <Image src={salonOne} alt='salon' className={styles.checkoutContentPlaceSrc} />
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
                    key={starNumber}>
                    <input type='checkbox' id={`ReviewStar${starNumber}`} name='ReviewRatingStar' value={`ReviewStar${starNumber}`} className={styles.modalContentReviewRatingItemCheck} />
                    <label
                      htmlFor={`ReviewStar${starNumber}`}
                      className={`${styles.modalContentReviewRatingItemCheckLabel}`}
                      onMouseEnter={() => handleStarHover(starNumber)}
                      onMouseLeave={() => handleStarHover(null)}
                      onClick={() => handleStarClick(starNumber)}>
                      <IconStar32 className={`svgr-icon ${styles.modalContentReviewRatingSrc} ${styles.IconStar32}`} />
                    </label>
                  </div>
                ))}
              </div>
              <div className={styles.modalContentDivider}></div>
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
                      <input type='file' id='fileInput' multiple accept='image/*, video/*' onChange={handleFileChange} className={styles.fileInput} />
                      <label htmlFor='fileInput' className={styles.fileInputLabel}>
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
                        <button
                          className={styles.filePreviewDelete}
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            handleRemoveFile(index);
                          }}>
                          <IconXDelete className={`svgr-icon ${styles.filePreviewDeleteSrc} ${styles.IconXDelete}`} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <Button
                href='#'
                variant='dark'
                className={`${styles.modalContentReviewButton}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleReviewShow();
                  handleModalReviewClose();
                }}>
                Leave a Review
              </Button>
            </div>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Review  */}
      {/* Start Of : Modal Rescheduled  */}
      <Modal show={ModalRescheduled} onHide={handleModalRescheduledClose} animation={true} centered={true} dialogClassName={`${styles.modalBootstrap} ${styles.modalRescheduled}`} contentClassName={`${styles.modalRescheduledContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.modalRescheduledWrapper}`}>
          <div className={styles.modalHeader}>
            <h4>Reschedule Booking</h4>
            <button
              className={styles.modalClose}
              onClick={() => {
                handleModalRescheduledClose();
              }}>
              <IconXMark24x24 className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark24x24}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentRescheduled}`}>
              <div className={`${styles.modalContentRescheduledWrapper}`}>
                <div className={styles.rescheduleContent}>
                  <div className={styles.rescheduleContentPlace}>
                    <Image src={salonOne} alt='salon' className={styles.rescheduleContentPlaceSrc} />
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
                      <p className={styles.rescheduleServicesItemDuration}>
                        11.00 - 12.00 <span className={styles.divider}></span> 1h
                      </p>
                    </div>
                    <div className={styles.rescheduleServicesItemPrice}>
                      <p className={styles.rescheduleServicesItemPriceValue}>£45.00</p>
                    </div>
                  </div>
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor='formUserPassword' className={styles.formGroupLabel}>
                    Select Date and Time
                  </label>
                  <div className={styles.formGroupDatepicker}>
                    {/* <DatePicker className={styles.formGroupDatepickerInput} selected={startDate} onChange={(date: Date) => setStartDate(date)} dateFormat="d MMMM yyyy" name={'userPasswordBirth'} id={'formUserPassword'} showTimeSelect timeFormat="HH:mm" timeIntervals={15} placeholderText='Rescheduled Date' /> */}
                    <Link
                      href='#'
                      className={styles.bookingDateInput}
                      onClick={(e) => {
                        e.preventDefault();
                        handleModalDateShow();
                      }}>
                      <div className={styles.bookingDateInputContent}>
                        <svg xmlns='http://www.w3.org/2000/svg' width={20} height={20} viewBox='0 0 20 20' fill='none'>
                          <path
                            d='M16.25 3.125H3.75C3.40482 3.125 3.125 3.40482 3.125 3.75V16.25C3.125 16.5952 3.40482 16.875 3.75 16.875H16.25C16.5952 16.875 16.875 16.5952 16.875 16.25V3.75C16.875 3.40482 16.5952 3.125 16.25 3.125Z'
                            stroke='#162238'
                            strokeWidth='1.5'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          />
                          <path d='M13.75 1.875V4.375' stroke='#162238' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' />
                          <path d='M6.25 1.875V4.375' stroke='#162238' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' />
                          <path d='M3.125 6.875H16.875' stroke='#162238' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' />
                        </svg>
                        <p className={`${styles.bookingDateInputValue} ${selectedDate || selectedTime ? styles.filled : ''}`}>
                          {selectedDate ? formatDate(selectedDate) : 'Date'}
                          {selectedTime ? ` ${selectedTime}` : ' and Time'}
                        </p>
                      </div>
                      <div className={styles.bookingDateInputIcon}>
                        <svg xmlns='http://www.w3.org/2000/svg' width={20} height={20} viewBox='0 0 20 20' fill='none'>
                          <path d='M16.25 7.5L10 13.75L3.75 7.5' stroke='#959EAE' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' />
                        </svg>
                      </div>
                    </Link>
                  </div>
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor='RescheduledComment' className={styles.formGroupLabel}>
                    Leave a comment <span>(Optional)</span>
                  </label>
                  <div className={styles.formGroupTextarea}>
                    <textarea id='RescheduledComment' className={styles.formGroupTextareaInput} value={text} onChange={handleChange} maxLength={250} />
                    <p className={styles.formGroupTextareaCount}>{count}/250</p>
                  </div>
                </div>
              </div>
              <Button href='#' variant='dark' className={`${styles.rescheduleSubmit}`}>
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Rescheduled  */}
      {/* Start Of : Modal Dates  */}
      <Modal show={ModalDate} onHide={handleModalDateClose} animation={true} centered={true} dialogClassName={`${styles.modalBootstrap} ${styles.ModalDate}`} contentClassName={`${styles.ModalDateContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.ModalDateWrapper}`}>
          <div className={styles.modalHeader}>
            <h4>Select Time and Date</h4>
            <button
              className={styles.modalClose}
              onClick={() => {
                handleModalDateClose();
              }}>
              <IconXMark className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentDate} ${'modalContentDate'}`}>
              {/* <DateRange ranges={selectedDate} onChange={handleSelect} /> */}
              <Calendar onChange={handleDateChange} date={selectedDate} />

              <div className={styles.divider}></div>
              <Tab.Container id='bookingTimes' defaultActiveKey={activeTab} onSelect={handleTabChange}>
                <Row>
                  <Col>
                    <Nav variant='pills' className={`${styles.timesNavHeader} ${'flex-column'}`}>
                      <Nav.Item className={`${styles.timesNavHeaderItem} ${activeTab === 'morning' ? styles.active : ''}`}>
                        <Nav.Link eventKey='morning'>
                          <IconMorning className={`svgr-icon ${styles.timesNavHeaderIcon} ${styles.IconMorning}`} />
                          Morning
                        </Nav.Link>
                      </Nav.Item>
                      <Nav.Item className={`${styles.timesNavHeaderItem} ${activeTab === 'afternoon' ? styles.active : ''}`}>
                        <Nav.Link eventKey='afternoon'>
                          <IconAfternoon className={`svgr-icon ${styles.timesNavHeaderIcon} ${styles.IconAfternoon}`} />
                          Afternoon
                        </Nav.Link>
                      </Nav.Item>
                      <Nav.Item className={`${styles.timesNavHeaderItem} ${activeTab === 'evening' ? styles.active : ''}`}>
                        <Nav.Link eventKey='evening'>
                          <IconEvening className={`svgr-icon ${styles.timesNavHeaderIcon} ${styles.IconEvening}`} />
                          Evening
                        </Nav.Link>
                      </Nav.Item>
                    </Nav>
                  </Col>
                </Row>
                <Row>
                  <Col>
                    <Tab.Content className={styles.bookingTimesTabContent}>
                      <Tab.Pane className={styles.bookingTimesTabPane} eventKey='morning'>
                        <div className={styles.bookingTimesItem}>
                          <input type='radio' onClick={handleTimeChange} id='morning-09:30' name='bookingTimesRadio' value='morning-09:30' className={styles.bookingTimesRadioInput} />
                          <label htmlFor='morning-09:30' className={styles.bookingTimesRadioLabel}>
                            09:30
                          </label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type='radio' onClick={handleTimeChange} id='morning-09:45' name='bookingTimesRadio' value='morning-09:45' className={styles.bookingTimesRadioInput} />
                          <label htmlFor='morning-09:45' className={styles.bookingTimesRadioLabel}>
                            09:45
                          </label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type='radio' onClick={handleTimeChange} id='morning-10:00' name='bookingTimesRadio' value='morning-10:00' className={styles.bookingTimesRadioInput} />
                          <label htmlFor='morning-10:00' className={styles.bookingTimesRadioLabel}>
                            10:00
                          </label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type='radio' onClick={handleTimeChange} id='morning-10:30' name='bookingTimesRadio' value='morning-10:30' className={styles.bookingTimesRadioInput} />
                          <label htmlFor='morning-10:30' className={styles.bookingTimesRadioLabel}>
                            10:30
                          </label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type='radio' onClick={handleTimeChange} id='morning-10:45' name='bookingTimesRadio' value='morning-10:45' className={styles.bookingTimesRadioInput} />
                          <label htmlFor='morning-10:45' className={styles.bookingTimesRadioLabel}>
                            10:45
                          </label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type='radio' onClick={handleTimeChange} id='morning-11:00' name='bookingTimesRadio' value='morning-11:00' className={styles.bookingTimesRadioInput} />
                          <label htmlFor='morning-11:00' className={styles.bookingTimesRadioLabel}>
                            11:00
                          </label>
                        </div>
                      </Tab.Pane>
                      <Tab.Pane className={styles.bookingTimesTabPane} eventKey='afternoon'>
                        <div className={styles.bookingTimesItem}>
                          <input type='radio' onClick={handleTimeChange} id='afternoon-12:45' name='bookingTimesRadio' value='afternoon-12:45' className={styles.bookingTimesRadioInput} />
                          <label htmlFor='afternoon-12:45' className={styles.bookingTimesRadioLabel}>
                            12:45
                          </label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type='radio' onClick={handleTimeChange} id='afternoon-13:15' name='bookingTimesRadio' value='afternoon-13:15' className={styles.bookingTimesRadioInput} />
                          <label htmlFor='afternoon-13:15' className={styles.bookingTimesRadioLabel}>
                            13:15
                          </label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type='radio' onClick={handleTimeChange} id='afternoon-13:30' name='bookingTimesRadio' value='afternoon-13:30' className={styles.bookingTimesRadioInput} />
                          <label htmlFor='afternoon-13:30' className={styles.bookingTimesRadioLabel}>
                            13:30
                          </label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type='radio' onClick={handleTimeChange} id='afternoon-14:00' name='bookingTimesRadio' value='afternoon-14:00' className={styles.bookingTimesRadioInput} />
                          <label htmlFor='afternoon-14:00' className={styles.bookingTimesRadioLabel}>
                            14:00
                          </label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type='radio' onClick={handleTimeChange} id='afternoon-14:15' name='bookingTimesRadio' value='afternoon-14:15' className={styles.bookingTimesRadioInput} />
                          <label htmlFor='afternoon-14:15' className={styles.bookingTimesRadioLabel}>
                            14:15
                          </label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type='radio' onClick={handleTimeChange} id='afternoon-14:30' name='bookingTimesRadio' value='afternoon-14:30' className={styles.bookingTimesRadioInput} />
                          <label htmlFor='afternoon-14:30' className={styles.bookingTimesRadioLabel}>
                            14:30
                          </label>
                        </div>
                      </Tab.Pane>
                      <Tab.Pane className={styles.bookingTimesTabPane} eventKey='evening'>
                        <div className={styles.bookingTimesItem}>
                          <input type='radio' onClick={handleTimeChange} id='evening-16:30' name='bookingTimesRadio' value='evening-16:30' className={styles.bookingTimesRadioInput} />
                          <label htmlFor='evening-16:30' className={styles.bookingTimesRadioLabel}>
                            16:30
                          </label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type='radio' onClick={handleTimeChange} id='evening-16:50' name='bookingTimesRadio' value='evening-16:50' className={styles.bookingTimesRadioInput} />
                          <label htmlFor='evening-16:50' className={styles.bookingTimesRadioLabel}>
                            16:50
                          </label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type='radio' onClick={handleTimeChange} id='evening-17:30' name='bookingTimesRadio' value='evening-17:30' className={styles.bookingTimesRadioInput} />
                          <label htmlFor='evening-17:30' className={styles.bookingTimesRadioLabel}>
                            17:30
                          </label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type='radio' onClick={handleTimeChange} id='evening-17:55' name='bookingTimesRadio' value='evening-17:55' className={styles.bookingTimesRadioInput} />
                          <label htmlFor='evening-17:55' className={styles.bookingTimesRadioLabel}>
                            17:55
                          </label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type='radio' onClick={handleTimeChange} id='evening-18:25' name='bookingTimesRadio' value='evening-18:25' className={styles.bookingTimesRadioInput} />
                          <label htmlFor='evening-18:25' className={styles.bookingTimesRadioLabel}>
                            18:25
                          </label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type='radio' onClick={handleTimeChange} id='evening-18:45' name='bookingTimesRadio' value='evening-18:45' className={styles.bookingTimesRadioInput} />
                          <label htmlFor='evening-18:45' className={styles.bookingTimesRadioLabel}>
                            18:45
                          </label>
                        </div>
                      </Tab.Pane>
                    </Tab.Content>
                  </Col>
                </Row>
              </Tab.Container>
            </div>
            <div className={styles.modalContentSubmit}>
              <Button
                onClick={() => {
                  handleModalDateClose();
                }}
                variant='dark'
                className={`${styles.modalContentSubmitButton}`}>
                Save Change
              </Button>
            </div>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Dates  */}
    </>
  );
};

export default Page;
