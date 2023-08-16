'use client'

import React, { useState, useEffect, useRef } from "react"
import InnerLayout from '@/app/staging/(customer)/components/layout'
import { Button, Container, Row, Col, Tab, Tabs, Nav, Badge, Modal } from 'react-bootstrap'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

import styles from './page.module.scss'
import ProfilePicture from '@/assets/images/illustration/booking-staff-1.png'
import IconAccount from '@/assets/images/icons/icon-account.svg'
import IconDate from '@/assets/images/icons/icon-date--white.svg'
import IconXMark24x24 from '@/assets/images/icons/x-mark-24x24.svg'
import IconSaved from '@/assets/images/icons/icon-saved.svg'
import IconFaq from '@/assets/images/icons/icon-faq.svg'
import IconShield from '@/assets/images/icons/icon-shield.svg'
import CaretRight from '@/assets/images/icons/icon-caret-right.svg'
import IconMapPin from '@/assets/images/icons/icon-map-pin-v2.svg'
import IconStar from '@/assets/images/icons/icon-star.svg'
import salonOne from '@/assets/images/illustration/salon-1.png'
import salonTwo from '@/assets/images/illustration/salon-2.png'
import salonThree from '@/assets/images/illustration/salon-3.png'
import salonFour from '@/assets/images/illustration/salon-4.png'
import salonFive from '@/assets/images/illustration/salon-5.png'
import salonSix from '@/assets/images/illustration/salon-6.png'
import IconPencil from '@/assets/images/icons/icon-pencil.svg'


const Page = () => {

  //for modal name pop up 
  const [ModalName, setModalName] = useState(false);
  const handleModalNameClose = () => setModalName(false);
  const handleModalNameShow = () => setModalName(true);

  //for modal email pop up 
  const [ModalEmail, setModalEmail] = useState(false);
  const handleModalEmailClose = () => setModalEmail(false);
  const handleModalEmailShow = () => setModalEmail(true);

  //for modal phone pop up 
  const [ModalPhone, setModalPhone] = useState(false);
  const handleModalPhoneClose = () => setModalPhone(false);
  const handleModalPhoneShow = () => setModalPhone(true);

  //for modal birth pop up 
  const [ModalBirth, setModalBirth] = useState(false);
  const handleModalBirthClose = () => setModalBirth(false);
  const handleModalBirthShow = () => setModalBirth(true);

  //for modal password pop up 
  const [ModalPassword, setModalPassword] = useState(false);
  const handleModalPasswordClose = () => setModalPassword(false);
  const handleModalPasswordShow = () => setModalPassword(true);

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
                    <Link href='#' className={`${styles.sidebarLoginItem}`}>
                      <IconAccount className={`svgr-icon ${styles.sidebarLoginItemSrc} ${styles.IconAccount}`} />
                      <p className={styles.sidebarLoginItemName}>Account Settings</p>
                      <CaretRight className={`svgr-icon ${styles.sidebarLoginItemSrc} ${styles.CaretRight}`} />
                    </Link>
                    <Link href='/staging/my-bookings' className={`${styles.sidebarLoginItem}`}>
                      <IconDate className={`svgr-icon ${styles.sidebarLoginItemSrc} ${styles.IconDate}`} />
                      <p className={styles.sidebarLoginItemName}>My Bookings</p>
                      <CaretRight className={`svgr-icon ${styles.sidebarLoginItemSrc} ${styles.CaretRight}`} />
                    </Link>
                    <Link href='#' className={`${styles.sidebarLoginItem} ${styles.active}`}>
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

              {/* -- Start Of : Section account-settings  -- */}
              <div className={styles.savedServicesContainer}>
                <div className={styles.savedServicesHeader}>
                  <h2>Saved Services</h2>
                  <p className={styles.savedServicesHeaderDesc}>2 Saved services</p>
                </div>
                <div className={styles.popularSlideWrapper}>
                  <Link href="/staging/salon/nihala_beauty_salon" className={styles.popularSlideItem}>
                    <Image className={styles.popularSlideItemImg} src={salonOne} priority={true} alt='' width={256} height={210} />
                    <div className={styles.slideItemContent}>
                      <h4>Nihala Beauty Salon</h4>
                      <p>16 Newgate Street, United Kingdom</p>
                    </div>
                    <div className={styles.slideItemRatingLocation}>
                      <div className={styles.slideItemRating}>
                        <IconStar className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStar}`} />
                        <p>5.0</p>
                      </div>
                      <span></span>
                      <div className={styles.slideItemLocation}>
                        <IconMapPin className={`svgr-icon ${styles.itemIconSrc} ${styles.IconMapPin}`} />
                        <p>2.5 miles</p>
                      </div>
                    </div>
                  </Link>
                  <Link href="/staging/salon/nihala_beauty_salon" className={styles.popularSlideItem}>
                    <Image className={styles.popularSlideItemImg} src={salonOne} priority={true} alt='' width={256} height={210} />
                    <div className={styles.slideItemContent}>
                      <h4>Nihala Beauty Salon</h4>
                      <p>16 Newgate Street, United Kingdom</p>
                    </div>
                    <div className={styles.slideItemRatingLocation}>
                      <div className={styles.slideItemRating}>
                        <IconStar className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStar}`} />
                        <p>5.0</p>
                      </div>
                      <span></span>
                      <div className={styles.slideItemLocation}>
                        <IconMapPin className={`svgr-icon ${styles.itemIconSrc} ${styles.IconMapPin}`} />
                        <p>2.5 miles</p>
                      </div>
                    </div>
                  </Link>
                  <Link href="/staging/salon/nihala_beauty_salon" className={styles.popularSlideItem}>
                    <Image className={styles.popularSlideItemImg} src={salonOne} priority={true} alt='' width={256} height={210} />
                    <div className={styles.slideItemContent}>
                      <h4>Nihala Beauty Salon</h4>
                      <p>16 Newgate Street, United Kingdom</p>
                    </div>
                    <div className={styles.slideItemRatingLocation}>
                      <div className={styles.slideItemRating}>
                        <IconStar className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStar}`} />
                        <p>5.0</p>
                      </div>
                      <span></span>
                      <div className={styles.slideItemLocation}>
                        <IconMapPin className={`svgr-icon ${styles.itemIconSrc} ${styles.IconMapPin}`} />
                        <p>2.5 miles</p>
                      </div>
                    </div>
                  </Link>
                </div>
              </div>
              {/* -- End Of : Section account settings  -- */}
            </Col>
          </Row>
        </Container>
      </section>
      {/* -- End Of : Section Main  -- */}

      {/* Start Of : Modal Name  */}
      <Modal show={ModalName} onHide={handleModalNameClose} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.modalCancel}`}
        contentClassName={`${styles.modalCancelContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.modalCancelWrapper}`}>
          <div className={styles.modalHeader}>
            <h4>Change Full Name</h4>
            <button className={styles.modalClose} onClick={() => { handleModalNameClose() }}>
              <IconXMark24x24 className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark24x24}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentCancel}`}>
              <div className={styles.formGroup}>
                <label htmlFor="formUserEmail">Full Name</label>
                <input type="email" name="userEmail" id="formUserEmail" placeholder='Your full name' />
              </div>
            </div>
            <Button href="#" variant="dark" className={`${styles.modalContentCancelButton}`} onClick={() => { handleModalNameClose() }}>Save Changes</Button>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Name  */}

      {/* Start Of : Modal Email  */}
      <Modal show={ModalEmail} onHide={handleModalEmailClose} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.modalCancel}`}
        contentClassName={`${styles.modalCancelContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.modalCancelWrapper}`}>
          <div className={styles.modalHeader}>
            <h4>Change Email Address</h4>
            <button className={styles.modalClose} onClick={() => { handleModalEmailClose() }}>
              <IconXMark24x24 className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark24x24}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentCancel}`}>
              <div className={styles.formGroup}>
                <label htmlFor="formUserEmail">Email Address</label>
                <input type="email" name="userEmail" id="formUserEmail" placeholder='Your email here' />
              </div>
            </div>
            <Button href="#" variant="dark" className={`${styles.modalContentCancelButton}`} onClick={() => { handleModalEmailClose() }}>Save Changes</Button>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Email  */}

      {/* Start Of : Modal Phone  */}
      <Modal show={ModalPhone} onHide={handleModalPhoneClose} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.modalCancel}`}
        contentClassName={`${styles.modalCancelContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.modalCancelWrapper}`}>
          <div className={styles.modalHeader}>
            <h4>Change Phone Number</h4>
            <button className={styles.modalClose} onClick={() => { handleModalPhoneClose() }}>
              <IconXMark24x24 className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark24x24}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentCancel}`}>
              <div className={styles.formGroup}>
                <label htmlFor="formUserEmail">Phone Number</label>
                <input type="number" name="userEmail" id="formUserEmail" placeholder='Your phone number here' />
              </div>
            </div>
            <Button href="#" variant="dark" className={`${styles.modalContentCancelButton}`} onClick={() => { handleModalPhoneClose() }}>Save Changes</Button>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Phone  */}

      {/* Start Of : Modal Birth  */}
      <Modal show={ModalBirth} onHide={handleModalBirthClose} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.modalCancel}`}
        contentClassName={`${styles.modalCancelContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.modalCancelWrapper}`}>
          <div className={styles.modalHeader}>
            <h4>Change Date of Birth</h4>
            <button className={styles.modalClose} onClick={() => { handleModalBirthClose() }}>
              <IconXMark24x24 className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark24x24}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentCancel}`}>
              <div className={styles.formGroup}>
                <label htmlFor="formUserEmail">Date of Birth</label>
                <input type="number" name="userEmail" id="formUserEmail" placeholder='Your date of birth here' />
              </div>
            </div>
            <Button href="#" variant="dark" className={`${styles.modalContentCancelButton}`} onClick={() => { handleModalBirthClose() }}>Save Changes</Button>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Birth  */}

      {/* Start Of : Modal Password  */}
      <Modal show={ModalPassword} onHide={handleModalPasswordClose} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.modalCancel}`}
        contentClassName={`${styles.modalCancelContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.modalCancelWrapper}`}>
          <div className={styles.modalHeader}>
            <h4>Change Password</h4>
            <button className={styles.modalClose} onClick={() => { handleModalPasswordClose() }}>
              <IconXMark24x24 className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark24x24}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentCancel}`}>
              <div className={styles.formGroup}>
                <label htmlFor="formUserEmail">Change Password</label>
                <input type="password" name="userEmail" id="formUserEmail" placeholder='Your password' />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="formUserEmail">Confirm New Password</label>
                <input type="password" name="userEmail" id="formUserEmail" placeholder='Your password' />
              </div>
            </div>
            <Button href="#" variant="dark" className={`${styles.modalContentCancelButton}`} onClick={() => { handleModalPasswordClose() }}>Save Changes</Button>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Birth  */}

    </InnerLayout>
  )
}

export default Page
