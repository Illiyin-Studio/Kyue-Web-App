'use client'

import React, { useState, useEffect, useRef } from "react"
import InnerLayout from '../components/layout'
import { Button, Container, Row, Col, Tab, Tabs, Nav } from 'react-bootstrap'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'

import styles from './page.module.scss'
import salonFive from '@/assets/images/illustration/salon-5.png'
import IconNotePencil from '@/assets/images/icons/icon-note-pencil.svg'
import IconDiscount from '@/assets/images/icons/icon-discount.svg'
import IconArrowRight from '@/assets/images/icons/icon-arrow-right.svg'
import IconApplePay from '@/assets/images/icons/icon-apple-pay.svg'
import IconCreditCard from '@/assets/images/icons/icon-credit-card.svg'
import IconMoney from '@/assets/images/icons/icon-money.svg'
import IconCheck from '@/assets/images/icons/check.svg'

const Page = () => {
  // go back to previous page
  function goBack() {
    window.history.back();
  }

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
                  <h2>Confirm Booking</h2>
                </div>
                <div className={styles.bookingCheckout}>
                  <div className={styles.bookingCheckoutWrapper}>
                    <div className={`${styles.bookingCheckoutContent} ${styles.checkout}`}>
                      <div className={styles.checkoutHeader}>
                        <p className={styles.checkoutHeaderTitle}>Today, 18 Jan 2023 at 10:00</p>
                        <Link href="#">
                          <IconNotePencil className={`svgr-icon ${styles.IconNotePencil}`} />  
                        </Link>
                      </div>
                      <div className={styles.checkoutContent}>
                        <div className={styles.checkoutContentPlace}>
                          <Image src={salonFive} alt="salon" className={styles.checkoutContentPlaceSrc}/>
                          <p className={styles.checkoutContentPlaceName}>Nihala Beauty Salon</p>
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
                          </div>
                        </div>
                      </div>
                      <div className={styles.checkoutNotes}>
                        <p className={styles.checkoutNotesDetail}>Hello! I’d like to have a classic bridal makeup.</p>
                      </div>
                      <div className={styles.checkoutDivider}>
                      </div>
                      <form action="#" className={styles.checkoutDiscount}>
                        <IconDiscount className={`svgr-icon ${styles.IconDiscount}`} />  
                        <input className={styles.checkoutDiscountText} type="text" name="place" id="place" placeholder='Discount Code' autoComplete="off" />
                        <Button variant="dark" className={`${styles.checkoutDiscountButton}`}>Apply</Button>
                      </form>
                      <div className={styles.checkoutTotal}>
                        <div className={styles.checkoutTotalItem}>
                          <p className={styles.checkoutTotalItemTitle}>Subtotal</p>
                          <p className={styles.checkoutTotalItemValue}>£45.00</p>
                        </div>
                        <div className={styles.checkoutTotalItem}>
                          <p className={styles.checkoutTotalItemTitle}>Booking Fee</p>
                          <p className={styles.checkoutTotalItemValue}>£15.00</p>
                        </div>
                        <div className={`${styles.checkoutTotalItem} ${styles.checkoutTotalItemFinal}`}>
                          <p className={styles.checkoutTotalItemTitle}>Total</p>
                          <p className={styles.checkoutTotalItemValue}>£60.00</p>
                        </div>
                      </div>
                    </div>
                    <Link href="#" className={`${styles.bookingCheckoutPayment} ${styles.paymentMethod}`}>
                      <div className={styles.paymentMethodHeader}>
                        <p className={styles.paymentMethodHeaderTitle}>Payment Method</p>
                        <IconArrowRight className={`svgr-icon ${styles.IconArrowRight}`} />
                      </div>
                      <div className={styles.paymentMethodContent}>
                        <div className={styles.paymentMethodContentIcons}>
                          <IconApplePay className={`svgr-icon ${styles.paymentMethodContentIconsSrc} ${styles.IconApplePay}`} />
                        </div>
                        <div className={styles.paymentMethodContentDetail}>
                          <p className={styles.paymentMethodContentDetailTitle}>Apple Pay</p>
                          <p className={styles.paymentMethodContentDetailValue}>johndoe@icloud.com</p>
                        </div>
                      </div>
                    </Link>                    
                  </div>
                </div>
              </div>
              {/* -- End Of : Section Booking  -- */}
              {/* -- Start Of : Section Policies  -- */}
              <div className={styles.policies}>
                <p className={styles.policiesTitle}>Cancellation policies</p>
                <p className={styles.policiesContent}>Cancel for free up to <span className={styles.dark}>12 hours ahead</span>, otherwise, you will lose your deposit. For <span className={styles.dark}>not showing up</span> you’ll lose the full deposit too.</p>
              </div>
              {/* -- End Of : Section Policies  -- */}
              {/* -- Start Of : Section TOS  -- */}
              <div className={styles.tos}>
                <div className={styles.tosCheckbox}>
                  <input type="checkbox" name="tos" id="tos" />
                  <label htmlFor="tos">I agree to the <Link href="#" className={styles.tosLink}>Terms of Service</Link> and <Link href="#" className={styles.tosLink}>Cancelation Policy</Link>
                  <div className={styles.checkboxLabelIcon}>
                    <IconCheck className={`svgr-icon ${styles.IconCheck}`} />  
                  </div>
                  </label>
                </div>
              </div>
              {/* -- End Of : Section TOS  -- */}
            </Col>
          </Row>
        </Container>
        {/* -- Start Of : Section Booking Confrim  -- */}
        <div className={styles.bookingConfrim}>
          <Container className={styles.bookingConfrimContainer}>
            <Row className={styles.bookingConfrimRow}>
              <Col xs={12} className={styles.bookingConfrimContentCol}>
                  <Button variant="dark" className={`${styles.bookingConfrimButton}`}>Process to confirmation</Button>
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