'use client'

import React, { useState } from "react"
import InnerLayout from '../components/layout'
import { Button, Container, Row, Col, Tab, Tabs } from 'react-bootstrap'
import Image from 'next/image'
import Link from 'next/link'

import styles from './page.module.scss'
import featuredImageOne from '@/assets/images/illustration/booking-featured-image-1.png'
import featuredImageTwo from '@/assets/images/illustration/booking-featured-image-2.png'
import featuredImageThree from '@/assets/images/illustration/booking-featured-image-3.png'
import iconStar from '@/assets/images/icons/icon-star.svg'
import iconMapPin from '@/assets/images/icons/icon-map-pin-v2.svg'
import bookingStaffOne from '@/assets/images/illustration/booking-staff-1.png'
import bookingStaffTwo from '@/assets/images/illustration/booking-staff-2.png'
import bookingStaffThree from '@/assets/images/illustration/booking-staff-3.png'
import bookingStaffFour from '@/assets/images/illustration/booking-staff-4.png'

const Page = () => {
  return (
    <InnerLayout isAdmin={true} isLoggedIn={false} hideFooter={true}>
    {/* -- Start Of : Section Main  -- */}
    <section className={styles.main}>
      <Container className={styles.mainContainer}>
        <Row className={styles.mainRow}>
          <Col xs={12} className={styles.mainContentCol}>
            {/* -- Start Of : Section Featured Image  -- */}
            <div className={styles.featuredImage}>
              <Link className={styles.featuredImageMain} href="#">
                <Image className={styles.featuredImageSrc} src={featuredImageOne} alt=''/>   
              </Link>
              <Link className={styles.featuredImageSub} href="#">
                <Image className={styles.featuredImageSrc} src={featuredImageTwo} alt=''/>   
              </Link>
              <Link className={styles.featuredImageSub} href="#">
                <Image className={styles.featuredImageSrc} src={featuredImageThree} alt=''/>   
              </Link>
            </div>
            {/* -- End Of : Section Featured Image  -- */}
            {/* -- Start Of : Section Content  -- */}
            <div className={styles.booking}>
              <div className={styles.bookingMain}>
                <div className={styles.bookingDetail}>
                  <div className={styles.bookingDetailNameBookmark}>
                    <div className={styles.bookingDetailName}>
                      <h2>Nihala Beauty Salon</h2>
                      <div className={styles.bookingDetailRating}>
                        <Image src={iconStar} priority={true} placeholder='empty' alt='' width={24} height={24}/>                   
                        <p className={styles.bookingDetailRatingValue}>5.0</p>     
                        <Link href="#" className={styles.bookingDetailRatingReview}>(12 Reviews)</Link>     
                      </div>
                    </div>
                    <div className={styles.bookingDetailBookmark}>
                      <Link href="#" className={styles.bookingDetailBookmarkLink}>
                        <svg width={32} height={32} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path className={styles.bookingDetailBookmarkIconStrokePath} d="M9.66887 25.2345L5.64348 28.6184C5.49771 28.741 5.31998 28.8193 5.1312 28.8443C4.94241 28.8693 4.75042 28.8399 4.57779 28.7595C4.40516 28.6791 4.25908 28.551 4.15673 28.3905C4.05437 28.2299 4 28.0434 4 27.853V8C4 7.73478 4.10536 7.48043 4.29289 7.29289C4.48043 7.10536 4.73478 7 5 7H27C27.2652 7 27.5196 7.10536 27.7071 7.29289C27.8946 7.48043 28 7.73478 28 8V24C28 24.2652 27.8946 24.5196 27.7071 24.7071C27.5196 24.8946 27.2652 25 27 25H10.3123C10.0769 25 9.84907 25.0831 9.66887 25.2345Z" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path className={styles.bookingDetailBookmarkIconFillPath} d="M16 17.25C16.6904 17.25 17.25 16.6904 17.25 16C17.25 15.3096 16.6904 14.75 16 14.75C15.3096 14.75 14.75 15.3096 14.75 16C14.75 16.6904 15.3096 17.25 16 17.25Z" fill="#162238" />
                          <path className={styles.bookingDetailBookmarkIconFillPath} d="M22 17.25C22.6904 17.25 23.25 16.6904 23.25 16C23.25 15.3096 22.6904 14.75 22 14.75C21.3096 14.75 20.75 15.3096 20.75 16C20.75 16.6904 21.3096 17.25 22 17.25Z" fill="#162238" />
                          <path className={styles.bookingDetailBookmarkIconFillPath} d="M10 17.25C10.6904 17.25 11.25 16.6904 11.25 16C11.25 15.3096 10.6904 14.75 10 14.75C9.30964 14.75 8.75 15.3096 8.75 16C8.75 16.6904 9.30964 17.25 10 17.25Z" fill="#162238" />
                        </svg>
                      </Link>  
                      <Link href="#" className={styles.bookingDetailBookmarkLink}>
                        <svg width={32} height={32} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path className={styles.bookingDetailBookmarkIconStrokePath} d="M24 28L15.9991 23L8 28V6C8 5.73478 8.10536 5.48043 8.29289 5.29289C8.48043 5.10536 8.73478 5 9 5H23C23.2652 5 23.5196 5.10536 23.7071 5.29289C23.8946 5.48043 24 5.73478 24 6V28Z" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </Link>  
                    </div>
                  </div>
                  <div className={styles.bookingDetailAddress}>
                    <p className={styles.bookingDetailAddressDetail}>16 Newgate Street, United Kingdom</p>
                    <div className={styles.bookingDetailAddressDistance}>
                      <div className={styles.bookingDetailAddressDistanceIcon}>
                        <Image src={iconMapPin} priority={true} placeholder='empty' alt='' width={24} height={24}/>              
                        <p>0.5 miles from you</p>
                      </div> 
                      <span className={styles.dots}></span>  
                      <Link href="#" className={styles.bookingDetailAddressDistanceLink}>View on Map</Link>                             
                    </div>
                  </div>
                  <div className={styles.bookingDetailAbout}>
                    <p className={styles.bookingDetailAboutTitle}>About</p>
                    <p className={styles.bookingDetailAboutDetail}>A beauty salon is a business that deals with cosmetic, facial, and hair care for both men and women.</p>
                  </div>
                </div>
                <div className={styles.bookingStaff}>
                  <p className={styles.bookingStaffTitle}>Our Professional</p>
                  <div className={styles.bookingStaffGroup}>
                    <div className={styles.bookingStaffItem}>
                      <div className={styles.staffProfile}>
                        <Image className={styles.staffProfileSrc} src={bookingStaffOne} alt=''/>  
                      </div>
                      <div className={styles.staffDetail}>
                        <p className={styles.staffName}>Jane</p>
                        <div className={styles.staffRating}>
                          <Image src={iconStar} priority={true} placeholder='empty' alt='' width={16} height={16}/>                   
                          <p className={styles.staffRatingValue}>5.0</p>     
                        </div>
                      </div>
                    </div>       
                    <div className={styles.bookingStaffItem}>
                      <div className={styles.staffProfile}>
                        <Image className={styles.staffProfileSrc} src={bookingStaffTwo} alt=''/>  
                      </div>
                      <div className={styles.staffDetail}>
                        <p className={styles.staffName}>Ruby</p>
                        <div className={styles.staffRating}>
                          <Image src={iconStar} priority={true} placeholder='empty' alt='' width={16} height={16}/>                   
                          <p className={styles.staffRatingValue}>5.0</p>     
                        </div>
                      </div>
                    </div>        
                    <div className={styles.bookingStaffItem}>
                      <div className={styles.staffProfile}>
                        <Image className={styles.staffProfileSrc} src={bookingStaffThree} alt=''/>  
                      </div>
                      <div className={styles.staffDetail}>
                        <p className={styles.staffName}>Alexa</p>
                        <div className={styles.staffRating}>
                          <Image src={iconStar} priority={true} placeholder='empty' alt='' width={16} height={16}/>                   
                          <p className={styles.staffRatingValue}>5.0</p>     
                        </div>
                      </div>
                    </div>        
                    <div className={styles.bookingStaffItem}>
                      <div className={styles.staffProfile}>
                        <Image className={styles.staffProfileSrc} src={bookingStaffFour} alt=''/>  
                      </div>
                      <div className={styles.staffDetail}>
                        <p className={styles.staffName}>Lizz</p>
                        <div className={styles.staffRating}>
                          <Image src={iconStar} priority={true} placeholder='empty' alt='' width={16} height={16}/>                   
                          <p className={styles.staffRatingValue}>5.0</p>     
                        </div>
                      </div>
                    </div>        
                    <div className={styles.bookingStaffItem}>
                      <div className={styles.staffProfile}>
                        <Image className={styles.staffProfileSrc} src={bookingStaffThree} alt=''/>  
                      </div>
                      <div className={styles.staffDetail}>
                        <p className={styles.staffName}>Alexi</p>
                        <div className={styles.staffRating}>
                          <Image src={iconStar} priority={true} placeholder='empty' alt='' width={16} height={16}/>                   
                          <p className={styles.staffRatingValue}>5.0</p>     
                        </div>
                      </div>
                    </div>                  
                  </div>
                </div>
                <div className={styles.bookingServices}>
                  <p className={styles.bookingServicesTitle}>Our Service</p>
                  <div className={`${styles.bookingServicesTabsWrapper} ${'kyueNavTab'}`}>
                    <Tabs defaultActiveKey="all" id="ourServices" className={styles.bookingServicesTabs}>
                      <Tab eventKey="all" title="All">
                        <div className={styles.bookingServicesTabsItem}>
                          <div className={styles.bookingServicesLeft}>
                            <p className={styles.bookingServicesName}>Blow Dry</p>
                            <p className={styles.bookingServicesDuration}>Duration : 1 hr</p>
                          </div>
                          <div className={styles.bookingServicesRight}>
                            <div className={styles.bookingServicesPriceWrapper}>
                              <p className={styles.bookingServicesPrice}>£45.00</p>
                            </div>
                            <Button href="#" className={styles.bookingServicesSelectBtn}>Select</Button>
                          </div>
                        </div>
                        <div className={styles.bookingServicesTabsItem}>
                          <div className={styles.bookingServicesLeft}>
                            <p className={styles.bookingServicesName}>Hair cut</p>
                            <p className={styles.bookingServicesDuration}>Duration : 1 hr</p>
                          </div>
                          <div className={styles.bookingServicesRight}>
                            <div className={styles.bookingServicesPriceWrapper}>
                              <p className={styles.bookingServicesPrice}>£45.00</p>
                              <p className={styles.bookingServicesDiscount}>-£12.00</p>
                            </div>
                            <Button href="#" className={styles.bookingServicesSelectBtn}>Select</Button>
                          </div>
                        </div>
                      </Tab>
                      <Tab eventKey="haircut" title="Haircut">
                        Tab content for Haircut
                      </Tab>
                      <Tab eventKey="facial" title="Facial">
                        Tab content for Facial
                      </Tab>
                      <Tab eventKey="nail" title="Nail">
                        Tab content for Nail
                      </Tab>
                      <Tab eventKey="cosmetologist" title="Cosmetologist">
                        Tab content for Cosmetologist
                      </Tab>
                    </Tabs>
                  </div>
                </div>
              </div>
              <div className={styles.bookingSubs}>
                <div className={styles.bookingHours}>
                  <p className={styles.bookingHoursTitle}>Opening Hours</p>
                </div>
              </div>
            </div>
            {/* -- End Of : Section Content  -- */}
          </Col>
        </Row>
      </Container>
    </section>
    {/* -- End Of : Section Main  -- */}
    </InnerLayout>
  )
}

export default Page