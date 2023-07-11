'use client'

import React, { useState, useEffect, useRef } from "react"
import InnerLayout from '../components/layout'
import { Button, Container, Row, Col, Tab, Tabs } from 'react-bootstrap'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'

//Slick Slider
import Slider, { Settings } from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

//Swipeable
import { useSwipeable } from 'react-swipeable';


import styles from './page.module.scss'
import salonFive from '@/assets/images/illustration/salon-5.png'
import iconStar from '@/assets/images/icons/icon-star.svg'
import iconMapPin from '@/assets/images/icons/icon-map-pin-v2.svg'
import bookingStaffOne from '@/assets/images/illustration/booking-staff-1.png'
import bookingStaffTwo from '@/assets/images/illustration/booking-staff-2.png'
import bookingStaffThree from '@/assets/images/illustration/booking-staff-3.png'
import bookingStaffFour from '@/assets/images/illustration/booking-staff-4.png'

const Page = () => {
  function goBack() {
    window.history.back();
  }
  
  const [text, setText] = useState('');
  const [count, setCount] = useState(0);
  
  const handleChange = (event : any) => {
    const { value } = event.target;
    setText(value);
    setCount(value.length);
  };

  return (
    <InnerLayout isAdmin={true} isLoggedIn={false} hideFooter={true}>
      {/* -- Start Of : Section Main  -- */}
      <section className={styles.main}>
        <Container className={styles.mainContainer}>
          <Row className={styles.mainRow}>
            <Col xs={12} className={styles.mainContentCol}>
              {/* -- Start Of : Section Booking  -- */}
              <div className={styles.booking}>
                <div className={styles.bookingHeader}>
                  <div onClick={goBack} className={styles.bookingHeaderBack}>
                    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none">
                      <path d="M20.25 12H3.75" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M10.5 5.25L3.75 12L10.5 18.75" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h2>Booking</h2>
                </div>
                <div className={styles.bookingPlace}>
                    <Image className={styles.bookingPlaceThumbnails} src={salonFive} priority={true} alt='' width={150} height={150}/> 
                  <div className={styles.bookingPlaceWrapper}>      
                      <div className={styles.bookingPlaceContent}>
                        <h4>Nihala Beauty Salon</h4>
                        <p>16 Newgate Street, United Kingdom</p>
                      </div>       
                      <div className={styles.bookingPlaceRatingLocation}>
                        <div className={styles.bookingPlaceRating}>
                          <Image src={iconStar} priority={true} placeholder='empty' alt='' width={24} height={24}/>                   
                          <p>5.0</p>          
                        </div>
                        <span></span> 
                        <div className={styles.bookingPlaceLocation}>
                          <Image src={iconMapPin} priority={true} placeholder='empty' alt='' width={24} height={24}/>              
                          <p>2.5 miles</p>                            
                        </div>
                      </div>     
                  </div>
                </div>
                <div className={styles.bookingStaff}>
                  <p className={styles.bookingStaffTitle}>Choose a Professtional</p>
                  <div id="bookingStaffWrapper" className={styles.bookingStaffWrapper}>
                    <div className={styles.bookingStaffGroup}>
                      <div className={styles.bookingStaffItem}>
                        <div className={styles.staffProfile}>
                          <Image className={styles.staffProfileSrc} src={bookingStaffOne} alt='' />
                        </div>
                        <div className={styles.staffDetail}>
                          <p className={styles.staffName}>Jane</p>
                          <div className={styles.staffRating}>
                            <Image src={iconStar} priority={true} placeholder='empty' alt='' width={16} height={16} />
                            <p className={styles.staffRatingValue}>5.0</p>
                          </div>
                        </div>
                      </div>
                      <div className={styles.bookingStaffItem}>
                        <div className={styles.staffProfile}>
                          <Image className={styles.staffProfileSrc} src={bookingStaffTwo} alt='' />
                        </div>
                        <div className={styles.staffDetail}>
                          <p className={styles.staffName}>Ruby</p>
                          <div className={styles.staffRating}>
                            <Image src={iconStar} priority={true} placeholder='empty' alt='' width={16} height={16} />
                            <p className={styles.staffRatingValue}>5.0</p>
                          </div>
                        </div>
                      </div>
                      <div className={styles.bookingStaffItem}>
                        <div className={styles.staffProfile}>
                          <Image className={styles.staffProfileSrc} src={bookingStaffThree} alt='' />
                        </div>
                        <div className={styles.staffDetail}>
                          <p className={styles.staffName}>Alexa</p>
                          <div className={styles.staffRating}>
                            <Image src={iconStar} priority={true} placeholder='empty' alt='' width={16} height={16} />
                            <p className={styles.staffRatingValue}>5.0</p>
                          </div>
                        </div>
                      </div>
                      <div className={styles.bookingStaffItem}>
                        <div className={styles.staffProfile}>
                          <Image className={styles.staffProfileSrc} src={bookingStaffFour} alt='' />
                        </div>
                        <div className={styles.staffDetail}>
                          <p className={styles.staffName}>Lizz</p>
                          <div className={styles.staffRating}>
                            <Image src={iconStar} priority={true} placeholder='empty' alt='' width={16} height={16} />
                            <p className={styles.staffRatingValue}>5.0</p>
                          </div>
                        </div>
                      </div>
                      <div className={styles.bookingStaffItem}>
                        <div className={styles.staffProfile}>
                          <Image className={styles.staffProfileSrc} src={bookingStaffThree} alt='' />
                        </div>
                        <div className={styles.staffDetail}>
                          <p className={styles.staffName}>Alexi</p>
                          <div className={styles.staffRating}>
                            <Image src={iconStar} priority={true} placeholder='empty' alt='' width={16} height={16} />
                            <p className={styles.staffRatingValue}>5.0</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={styles.bookingServices}>
                  <p className={styles.bookingServicesTitle}>Choose a Service</p>
                  <div className={styles.bookingServicesGroups}>
                    <div className={`${styles.bookingServicesItem}`}>
                      <div className={styles.bookingServicesLeft}>
                        <p className={styles.bookingServicesName}>Blow Dry</p>
                        <p className={styles.bookingServicesDuration}>Duration : 1 hr</p>
                      </div>
                      <div className={styles.bookingServicesRight}>
                        <div className={styles.bookingServicesPriceWrapper}>
                          <p className={styles.bookingServicesPrice}>£45.00</p>
                        </div>
                        <button className={styles.bookingServicesItemDelete}>
                          <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 20 20" fill="none">
                            <path d="M15.625 4.375L4.375 15.625" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M15.625 15.625L4.375 4.375" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className={styles.bookingServicesAdd}>
                    <Button href="#" variant="link" className={styles.bookingServicesAddLink}>+ Add Service</Button>
                  </div>
                </div>
                <div className={styles.bookingDate}>
                  <p className={styles.bookingDateTitle}>Select Date and Time</p>
                  <Link href="#" className={styles.bookingDateInput}>
                    <div className={styles.bookingDateInputContent}>
                      <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 20 20" fill="none">
                        <path d="M16.25 3.125H3.75C3.40482 3.125 3.125 3.40482 3.125 3.75V16.25C3.125 16.5952 3.40482 16.875 3.75 16.875H16.25C16.5952 16.875 16.875 16.5952 16.875 16.25V3.75C16.875 3.40482 16.5952 3.125 16.25 3.125Z" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M13.75 1.875V4.375" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M6.25 1.875V4.375" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M3.125 6.875H16.875" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <p className={styles.bookingDateInputValue}>Date and Time</p>
                    </div>
                    <div className={styles.bookingDateInputIcon}>
                      <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 20 20" fill="none">
                        <path d="M16.25 7.5L10 13.75L3.75 7.5" stroke="#959EAE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </Link>
                </div>
                <div className={styles.bookingComment}>
                  <p className={styles.bookingCommentTitle}>Leave a comment <span>(Optional)</span></p>
                  <div className={styles.bookingCommentInput}>
                    <textarea className={styles.bookingCommentInputTextarea} value={text} onChange={handleChange} maxLength={250}/>
                    <p className={styles.bookingCommentInputCount}>{count}/250</p>
                  </div>
                </div>
              </div>
              {/* -- End Of : Section Booking  -- */}
            </Col>
          </Row>
        </Container>
        {/* -- Start Of : Section Booking Confrim  -- */}
        <div className={styles.bookingConfrim}>
          <Container className={styles.bookingConfrimContainer}>
            <Row className={styles.bookingConfrimRow}>
              <Col xs={12} className={styles.bookingConfrimContentCol}>
                  <Button href="#" variant="dark" className={`${styles.bookingConfrimButton} ${styles.disabled}`}>Process to confirmation</Button>
              </Col>
            </Row>
          </Container>
        </div>
        {/* -- End Of : Section Booking Confrim  -- */}
      </section>
      {/* -- End Of : Section Main  -- */}
    </InnerLayout>
  )
}

export default Page