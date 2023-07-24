'use client'

import React, { useState, useEffect, useRef } from "react"
import InnerLayout from '../components/layout'
import { Button, Container, Row, Col, Tab, Tabs, Nav } from 'react-bootstrap'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'

import styles from './page.module.scss'
import salonOne from '@/assets/images/illustration/salon-1.png'
import salonFive from '@/assets/images/illustration/salon-5.png'
import IconNotePencil from '@/assets/images/icons/icon-note-pencil.svg'
import IconDiscount from '@/assets/images/icons/icon-discount.svg'
import IconArrowLeft from '@/assets/images/icons/icon-arrow-left.svg'
import IconArrowRight from '@/assets/images/icons/icon-arrow-right.svg'
import IconApplePay from '@/assets/images/icons/icon-apple-pay.svg'
import IconCreditCard from '@/assets/images/icons/icon-credit-card.svg'
import IconMoney from '@/assets/images/icons/icon-money.svg'
import IconCheck from '@/assets/images/icons/check.svg'
import IconCaretRight from '@/assets/images/icons/icon-caret-right.svg'
import IconVisa from '@/assets/images/icons/icon-visa.svg'
import IconMasterCard from '@/assets/images/icons/icon-mastercard.svg'
import IconCheckoutSuccess from '@/assets/images/icons/icon-date-success.svg'
import IconDownloadSimple from '@/assets/images/icons/icon-download-simple.svg'

const Page = () => {
  // go back to previous page
  function goBack() {
    window.history.back();
  }
  //fix this when open a modal then close other modal
  //for modal pop up 
  const [modalOpen, setModalOpen] = useState({
    modalPaymentMethod: false,
    modalCreditCard: false,
    modalSuccess: false,
    // Add more modal states as needed
  });

  //Ref for modal pop up close when clicked outside
  const modalWrapperRef: any = useRef(null);

  //for open and close modal
  const openModal = (modalName: any) => {
    // Close all modal states
    setModalOpen((prevModalOpen) => ({
      ...prevModalOpen,
      modalPaymentMethod: false,
      modalCreditCard: false,
      modalSuccess: false,
      // Add more modal states as needed
    }));
  
    // Open the desired modal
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
      modalPaymentMethod: false,
      modalCreditCard: false,
      modalSuccess: false,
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
    <InnerLayout isAdmin={true} isServiceProvider={false} isLoggedIn={false} hideFooter={true}>
      {/* -- Start Of : Section Main  -- */}
      <section className={styles.main}>
        <Container className={styles.mainContainer}>
          <Row className={styles.mainRow}>
            <Col xs={12} className={styles.mainContentCol}>
              {/* -- Start Of : Section Booking  -- */}
              <div className={styles.booking}>
                <div className={styles.bookingHeader}>
                  <div onClick={goBack} className={styles.bookingHeaderBack}>
                    <IconArrowLeft className={`svgr-icon ${styles.IconArrowLeft}`} />  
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
                          <Image src={salonOne} alt="salon" className={styles.checkoutContentPlaceSrc}/>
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
                    <Link href="#" className={`${styles.bookingCheckoutPayment} ${styles.paymentMethod}`} onClick={(e) =>{e.preventDefault(); openModal('modalPaymentMethod');}}>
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
                  <Button variant="dark" className={`${styles.bookingConfrimButton}`} onClick={(e) =>{e.preventDefault(); openModal('modalSuccess');}}>Process to confirmation</Button>
              </Col>
            </Row>
          </Container>
        </div>
        {/* -- End Of : Section Booking Confrim  -- */}
      </section>
      {/* -- End Of : Section Main  -- */}

      {/* Start Of : Modal Payment Method  */}
      <div className={`${styles.modal} ${styles.modalPaymentMethod} ${modalOpen.modalPaymentMethod && styles.modalOpen} `}>
        <div ref={modalWrapperRef} className={`${styles.modalWrapper} ${styles.modalPaymentMethodWrapper}`}>
          <div className={styles.modalHeader}>
            <h4>Payment Method</h4>
            <button className={styles.modalClose} onClick={() =>{closeModal();}}>
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none">
                <path d="M18.75 5.25L5.25 18.75" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M18.75 18.75L5.25 5.25" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentPaymentMethod}`}>
              <div className={`${styles.modalContentPaymentMethodItem} ${styles.modalBookingInformation}`}>
                <p className={styles.modalContentPaymentMethodItemTitle}>Booking Information</p>
                <div className={styles.modalBookingInformationGroups}>
                  <div className={styles.modalBookingInformationItem}>
                    <label className={styles.modalBookingInformationItemLabel} htmlFor="FirstName">First Name</label>
                    <input className={styles.modalBookingInformationItemInput} type="text" id="FirstName" name="FirstName" placeholder="First Name" autoComplete="off" />
                  </div>
                  <div className={styles.modalBookingInformationItem}>
                    <label className={styles.modalBookingInformationItemLabel} htmlFor="LastName">Last Name</label>
                    <input className={styles.modalBookingInformationItemInput} type="text" id="LastName" name="LastName" placeholder="Last Name" autoComplete="off" />
                  </div>
                </div>
                <div className={styles.modalBookingInformationItem}>
                  <label className={styles.modalBookingInformationItemLabel} htmlFor="PhoneNumber">Phone Number</label>
                  <input className={styles.modalBookingInformationItemInput} type="text" id="PhoneNumber" name="PhoneNumber" placeholder="Phone Number" autoComplete="off" />
                </div>
                <div className={styles.modalBookingInformationItem}>
                  <label className={styles.modalBookingInformationItemLabel} htmlFor="EmailAddress">Email Address</label>
                  <input className={styles.modalBookingInformationItemInput} type="text" id="EmailAddress" name="EmailAddress" placeholder="Email Address" autoComplete="off" />
                </div>
              </div>
              <div className={`${styles.modalContentPaymentMethodItem} ${styles.modalSelectPayment}`}>
                <p className={styles.modalContentPaymentMethodItemTitle}>Select Payment</p>
                <div className={styles.modalSelectPaymentGroups}>
                  <div className={styles.modalSelectPaymentItem}>
                    <Link href="#" className={`${styles.modalSelectPaymentItemLabel}  ${styles.modalSelectPaymentItemLabelLink}`}  onClick={(e) =>{e.preventDefault(); openModal('modalCreditCard');}}>
                      <div className={styles.modalSelectPaymentItemIcon}>
                        <IconCreditCard className={`svgr-icon ${styles.modalSelectPaymentItemIconSrc} ${styles.IconCreditCard}`} />
                      </div>
                      <div className={styles.modalSelectPaymentItemDetail}>
                        <p className={styles.modalSelectPaymentItemDetailTitle}>Credit Card / Debit</p>
                      </div>
                      <IconCaretRight className={`svgr-icon ${styles.modalSelectPaymentItemIconLink} ${styles.IconCaretRight}`} />
                    </Link>
                  </div>
                  <div className={styles.modalSelectPaymentItem}>
                    <input type="radio" id="ApplePay" name="selectPayment" value="ApplePay" />
                    <label className={styles.modalSelectPaymentItemLabel} htmlFor="ApplePay">
                      <div className={styles.modalSelectPaymentItemIcon}>
                        <IconApplePay className={`svgr-icon ${styles.modalSelectPaymentItemIconSrc} ${styles.IconApplePay}`} />
                      </div>
                      <div className={styles.modalSelectPaymentItemDetail}>
                        <p className={styles.modalSelectPaymentItemDetailTitle}>Apple Pay</p>
                      </div>
                      <div className={styles.modalSelectPaymentItemRadio}>
                      </div>
                    </label>
                  </div>
                  <div className={styles.modalSelectPaymentItem}>
                    <input type="radio" id="IconMoney" name="selectPayment" value="IconMoney" />
                    <label className={styles.modalSelectPaymentItemLabel} htmlFor="IconMoney">
                      <div className={styles.modalSelectPaymentItemIcon}>
                        <IconMoney className={`svgr-icon ${styles.modalSelectPaymentItemIconSrc} ${styles.IconMoney}`} />
                      </div>
                      <div className={styles.modalSelectPaymentItemDetail}>
                        <p className={styles.modalSelectPaymentItemDetailTitle}>Apple Pay</p>
                      </div>
                      <div className={styles.modalSelectPaymentItemRadio}>
                      </div>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* End Of : Modal Payment Method  */}

      {/* Start Of : Modal Credit Card  */}
      <div className={`${styles.modal} ${styles.modalCreditCard} ${modalOpen.modalCreditCard && styles.modalOpen} `}>
        <div ref={modalWrapperRef} className={`${styles.modalWrapper} ${styles.modalCreditCardWrapper}`}>
          <div className={styles.modalHeader}>
            <h4>Payment Method</h4>
            <button className={styles.modalClose} onClick={() =>{closeModal();}}>
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none">
                <path d="M18.75 5.25L5.25 18.75" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M18.75 18.75L5.25 5.25" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentCreditCard}`}>
              <div className={`${styles.modalContentCreditCardHeader}`}>
                  <Link href="#" onClick={(e) =>{e.preventDefault(); openModal('modalPaymentMethod');}} className={styles.bookingHeaderBack}>
                    <IconArrowLeft className={`svgr-icon ${styles.IconArrowLeft}`} />  
                  </Link>
                <p className={styles.modalContentCreditCardHeaderTitle}>Credit Card / Debit</p>
              </div>
              <div className={`${styles.modalContentCreditCardContent}`}>
                <p className={styles.modalContentCreditCardContentTitle}>Card Information</p>              
                <div className={`${styles.modalContentCreditCardGroups}`}>
                  <div className={`${styles.modalContentCreditCardItem}`}>
                    <label className={styles.modalContentCreditCardItemLabel} htmlFor="NameCard">Name on Card</label>
                    <input className={styles.modalContentCreditCardItemInput} type="text" id="NameCard" name="NameCard" placeholder="Your name on card" autoComplete="off" />
                  </div>
                  <div className={`${styles.modalContentCreditCardItem}`}>
                    <label className={styles.modalContentCreditCardItemLabel} htmlFor="CardInformation">Card Information
                      <div className={styles.modalContentCreditCardItemLabelIcon}>
                        <IconVisa className={`svgr-icon ${styles.IconVisa}`} />  
                        <IconMasterCard className={`svgr-icon ${styles.IconMasterCard}`} />  
                      </div>
                    </label>
                    <input className={styles.modalContentCreditCardItemInput} type="text" id="CardInformation" name="CardInformation" placeholder="1234 1234 1234 1234" autoComplete="off" />
                    <div className={styles.modalContentCreditCardItemMonthCVC}>
                      <input className={styles.modalContentCreditCardItemInput} type="text" id="MMYY" name="MMYY" placeholder="MM/YY" autoComplete="off" />
                      <input className={styles.modalContentCreditCardItemInput} type="text" id="CVC" name="CVC" placeholder="CVC" autoComplete="off" />
                    </div>
                  </div>
                  <div className={`${styles.modalContentCreditCardItem}`}>
                    <label className={styles.modalContentCreditCardItemLabel} htmlFor="CountryRegion">Country or Region</label>
                    <input className={styles.modalContentCreditCardItemInput} type="text" id="CountryRegion" name="CountryRegion" placeholder="United Kingdom" autoComplete="off" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* End Of : Modal Credit Card  */}

      {/* Start Of : Modal Success Checkout  */}
      <div className={`${styles.modal} ${styles.modalSuccess} ${modalOpen.modalSuccess && styles.modalOpen} `}>
        <div ref={modalWrapperRef} className={`${styles.modalWrapper} ${styles.modalSuccessWrapper}`}>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentSuccess}`}>
              <div className={`${styles.modalContentSuccessHeader}`}>
                <IconCheckoutSuccess className={`svgr-icon ${styles.IconCheckoutSuccess}`} />  
                <div className={styles.modalContentSuccessHeaderContent}>
                  <h4 className={styles.modalContentSuccessHeaderTitle}>Success!</h4>
                  <p className={styles.modalContentSuccessHeaderSubtitle}>You have finished booking</p>
                </div>
              </div>
              <div className={`${styles.modalContentSuccessContentWrapper}`}>
                <div className={`${styles.modalContentSuccessContent}`}>
                  <div className={`${styles.modalContentSuccessContentHeader}`}>
                    <p className={styles.modalContentSuccessContentHeaderTitle}>Today, 18 Jan 2023 at 10:00</p>
                    <div className={styles.modalContentSuccessContentHeaderBookingRef}>
                      <p className={styles.modalContentSuccessContentHeaderText}>Booking ref:</p>
                      <p className={styles.modalContentSuccessContentHeaderValue}>#1212451</p>
                    </div>
                  </div>
                  <div className={`${styles.divider}`}></div>
                  <div className={`${styles.modalContentSuccessContentDetail}`}>
                    <div className={`${styles.modalContentSuccessContentDetailHeader}`}>
                      <div className={styles.modalContentSuccessContentDetailHeaderPlace}>
                        <Image src={salonOne} alt="salon" className={styles.modalContentSuccessContentDetailHeaderPlaceSrc}/>
                        <p className={styles.modalContentSuccessContentDetailHeaderPlaceName}>Nihala Beauty Salon</p>
                      </div>
                      <div className={styles.modalContentSuccessContentDetailHeaderBadge}>
                        <p className={`${styles.modalContentSuccessContentDetailHeaderBadgeValue} ${styles.primary}`}>Confirmed</p>
                      </div>
                    </div>
                    <div className={`${styles.modalContentSuccessContentDetailGroups}`}>
                      <div className={`${styles.modalContentSuccessContentDetailItem}`}>
                        <p className={styles.modalContentSuccessContentDetailItemTitle}>Specialist</p>
                        <p className={styles.modalContentSuccessContentDetailItemValue}>Jane</p>
                      </div>
                      <div className={`${styles.modalContentSuccessContentDetailItem}`}>
                        <p className={styles.modalContentSuccessContentDetailItemTitle}>Total Duration</p>
                        <p className={styles.modalContentSuccessContentDetailItemValue}>1h 30m</p>
                      </div>
                    </div>
                  </div>
                  <div className={`${styles.divider}`}></div>
                  <div className={`${styles.modalContentSuccessContentServices}`}>
                    <div className={`${styles.modalContentSuccessContentServicesItem}`}>
                      <div className={`${styles.modalContentSuccessContentServicesItemName}`}>
                        <p className={styles.modalContentSuccessContentServicesItemTitle}>Blow Dry</p>
                        <p className={styles.modalContentSuccessContentServicesItemDuration}>11.00 - 12.00 <span className={styles.divider}></span> 1h</p>
                      </div>
                      <div className={`${styles.modalContentSuccessContentServicesItemPrice}`}>
                        <p className={styles.modalContentSuccessContentServicesItemPriceValue}>£45.00</p>
                      </div>
                    </div>
                  </div>
                  <div className={`${styles.modalContentSuccessContentNotes}`}>
                    <p className={styles.modalContentSuccessContentNotesDetail}>Hello! I’d like to have a classic bridal makeup.</p>
                  </div>
                  <div className={`${styles.divider}`}></div>
                  <div className={`${styles.modalContentSuccessContentTotal}`}>
                    <p className={`${styles.modalContentSuccessContentTotalName}`}>Total</p>
                    <p className={`${styles.modalContentSuccessContentTotalValue}`}>£45.00</p>
                  </div>
                </div>
                <Button variant="dark" className={`${styles.modalContentSuccessButton} ${styles.modalContentSuccessButtonViewBookings}`}>View my Bookings</Button>
                <Link href="#" className={`${styles.modalContentSuccessDownloadInvoice}`}>
                  <IconDownloadSimple className={`svgr-icon ${styles.modalContentSuccessDownloadInvoiceIcon} ${styles.IconDownloadSimple}`} />
                  Get PDF Invoice
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* End Of : Modal Success Checkout  */}
    </InnerLayout>
  )
}

export default Page