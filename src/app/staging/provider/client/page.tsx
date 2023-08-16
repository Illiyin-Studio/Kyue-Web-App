'use client'

import React from 'react'
import styles from './page.module.scss'
import { Button, Container, Row, Col, Tab, Tabs, Modal } from 'react-bootstrap'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'
import IconDotsThree from '@/assets/images/icons/icon-dots-three.svg'
import IconDotsGray from '@/assets/images/icons/icon-dot-gray.svg'
import IconSearch from '@/assets/images/icons/icon-search.svg'
import CaretRight from '@/assets/images/icons/icon-caret-right.svg'
import Client1 from '@/assets/images/illustration/provider-client-1.png'
import Client1Tes from '@/assets/images/illustration/provider-client-1-tes.png'
import Client2 from '@/assets/images/illustration/provider-client-2.png'
import Client3 from '@/assets/images/illustration/provider-client-3.png'
import Client4 from '@/assets/images/illustration/provider-client-4.png'
import Client5 from '@/assets/images/illustration/provider-client-5.png'
import ClientBooking1 from '@/assets/images/illustration/provider-client-booking-1.png'
import ClientBooking2 from '@/assets/images/illustration/provider-client-booking-2.png'
import ClientBooking3 from '@/assets/images/illustration/provider-client-booking-3.png'



const Page = () => {
  return (
    <div className={styles.mainClient}>
      {/* -- Start Of : Section Sidebar Login  -- */}
      <div className={styles.sidebarClient}>
        <div className={styles.sidebarClientHeader}>
          <div className={styles.sidebarClientHeaderDesc}>
            <h4>Client List</h4>
            <p>You have 15 client</p>
          </div>
          <Button variant="dark" className={`${styles.sidebarClientHeader} ${styles.sidebarClientHeaderButton}`}>Add New Client</Button>
        </div>
        <div className={styles.sidebarClientSearch}>
          <div className={styles.sidebarClientField}>
            <IconSearch className={`svgr-icon ${styles.sidebarClientFieldIcon}`} width={20} height={20} />
            <input className={styles.sidebarClientInput} type="text" placeholder="Search Staff" />
          </div>
        </div>
        <div className={styles.sidebarClientWrapper}>
          <div className={styles.sidebarClientGroup}>
            <p className={styles.sidebarClientGroupTitle}>A</p>
            <Link href='#' className={`${styles.sidebarClientItem} ${styles.active}`}>
              <Image src={Client1} priority={true} placeholder='empty' alt='' width={40} height={40} />
              <div className={styles.sidebarClientItemWrap}>
                <p className={styles.sidebarClientItemName}>Jennie Whang</p>
                <p className={styles.sidebarClientItemMail}>anneth@gmail.com</p>
              </div>
              <CaretRight className={`svgr-icon ${styles.sidebarClientItemSrc} ${styles.CaretRight}`} />
            </Link>
            <Link href='#' className={`${styles.sidebarClientItem}`}>
              <Image src={Client2} priority={true} placeholder='empty' alt='' width={40} height={40} />
              <div className={styles.sidebarClientItemWrap}>
                <p className={styles.sidebarClientItemName}>Mandy Pierce</p>
                <p className={styles.sidebarClientItemMail}>mandy@gmail.com</p>
              </div>
              <CaretRight className={`svgr-icon ${styles.sidebarClientItemSrc} ${styles.CaretRight}`} />
            </Link>
            <Link href='#' className={`${styles.sidebarClientItem}`}>
              <Image src={Client3} priority={true} placeholder='empty' alt='' width={40} height={40} />
              <div className={styles.sidebarClientItemWrap}>
                <p className={styles.sidebarClientItemName}>Nicole Brooks</p>
                <p className={styles.sidebarClientItemMail}>nicole@gmail.com</p>
              </div>
              <CaretRight className={`svgr-icon ${styles.sidebarClientItemSrc} ${styles.CaretRight}`} />
            </Link>
          </div>
          <div className={styles.sidebarClientGroup}>
            <p className={styles.sidebarClientGroupTitle}>B</p>
            <Link href='#' className={`${styles.sidebarClientItem}`}>
              <Image src={Client4} priority={true} placeholder='empty' alt='' width={40} height={40} />
              <div className={styles.sidebarClientItemWrap}>
                <p className={styles.sidebarClientItemName}>Chyntia</p>
                <p className={styles.sidebarClientItemMail}>Team Member</p>
              </div>
              <CaretRight className={`svgr-icon ${styles.sidebarClientItemSrc} ${styles.CaretRight}`} />
            </Link>
            <Link href='#' className={`${styles.sidebarClientItem}`}>
              <Image src={Client5} priority={true} placeholder='empty' alt='' width={40} height={40} />
              <div className={styles.sidebarClientItemWrap}>
                <p className={styles.sidebarClientItemName}>Anneth Rebbeca</p>
                <p className={styles.sidebarClientItemMail}>Staff Member</p>
              </div>
              <CaretRight className={`svgr-icon ${styles.sidebarClientItemSrc} ${styles.CaretRight}`} />
            </Link>
          </div>
        </div>
      </div>
      {/* -- End Of : Section Sidebar Login  -- */}
      <div className={styles.mainClientContent}>
        <div className={styles.mainClientContentHeader}>
          <div className={styles.mainClientContentHeaderDesc}>
            <div className={styles.mainClientContentHeaderImage}>
              <Image src={Client1Tes} priority={true} placeholder='empty' alt='' width={100} height={100} />
            </div>
            <h4>Jennie Whang</h4>
          </div>
          <Link href={'#'}>
            <IconDotsThree className={`svgr-icon ${styles.mainClientContentHeaderIcon} ${styles.DotsThree}`} />
          </Link>
        </div>
        <div className={styles.mainClientContentSeparator}></div>
        <div className={styles.mainClientInfo}>
          <p className={styles.mainClientInfoHeader}>Client Info</p>
          <div className={styles.mainClientInfoItem}>
            <p className={`${styles.mainClientInfoItem} ${styles.Desc}`}>Phone Number</p>
            <p className={`${styles.mainClientInfoItem} ${styles.Value}`}>+40 123 021 120</p>
          </div>
          <div className={styles.mainClientInfoItem}>
            <p className={`${styles.mainClientInfoItem} ${styles.Desc}`}>Email Address</p>
            <p className={`${styles.mainClientInfoItem} ${styles.Value}`}>anneth@gmail.com</p>
          </div>
          <div className={styles.mainClientInfoItem}>
            <p className={`${styles.mainClientInfoItem} ${styles.Desc}`}>Age</p>
            <div className={`${styles.mainClientInfoItem} ${styles.ageValue}`}>
              <p>August 18, 1998</p>
              <IconDotsGray width={4} height={4} />
              <p>24th</p>
            </div>
          </div>
        </div>
        <div className={styles.mainClientPurchases}>
          <div className={styles.mainClientPurchasesHeader}>
            <p className={styles.mainClientPurchasesInfoHeader}>Purchases History</p>
            <Link className={styles.mainClientPurchasesLinkHeader} href={'#'}>View All</Link>
          </div>
          <div className={styles.mainClientPurchasesItem}>
            <div className={styles.mainClientPurchasesItemDesc}>
              <p className={`${styles.mainClientPurchasesItemInfo}`}>Hair Cut</p>
              <p className={`${styles.mainClientPurchasesItemTime}`}>1h 30m</p>
            </div>
            <p className={`${styles.mainClientPurchasesItemPrice}`}>£40</p>
          </div>
          <div className={styles.mainClientPurchasesItem}>
            <div className={styles.mainClientPurchasesItemDesc}>
              <p className={`${styles.mainClientPurchasesItemInfo}`}>Blow Dry</p>
              <p className={`${styles.mainClientPurchasesItemTime}`}>1h 30m</p>
            </div>
            <p className={`${styles.mainClientPurchasesItemPrice}`}>£40</p>
          </div>
        </div>
        <div className={styles.mainClientBookings}>
          <div className={styles.mainClientBookingsHeader}>
            <p className={styles.mainClientBookingsInfoHeader}>List Of Bookings</p>
            <Link className={styles.mainClientBookingsLinkHeader} href={'#'}>View All</Link>
          </div>
          <div className={styles.mainClientBookingsItem}>
            <div className={styles.mainClientBookingsItemWrap}>
              <div className={styles.mainClientBookingsItemCustomer}>
                <Image src={ClientBooking1} priority={true} placeholder='empty' alt='' width={21} height={27} />
                <p className={`${styles.mainClientBookingsItemCustomer} ${styles.Name}`}>Jane Rebecca</p>
              </div>
              <div className={styles.mainClientBookingsItemDesc}>
                <p className={`${styles.mainClientBookingsItemInfo}`}>Hair Cut</p>
                <IconDotsGray width={4} heigth={4} />
                <p className={`${styles.mainClientBookingsItemTime}`}>1h 30m</p>
              </div>
            </div>
            <p className={`${styles.mainClientBookingsItemLabel} ${styles.Confirmed}`}>Confirmed</p>
          </div>
          <div className={styles.mainClientBookingsItem}>
            <div className={styles.mainClientBookingsItemWrap}>
              <div className={styles.mainClientBookingsItemCustomer}>
                <div className={styles.mainClientBookingsItemCustomerImage}>
                  <Image src={ClientBooking2} priority={true} placeholder='empty' alt='' width={35} height={22} />
                </div>
                <p className={`${styles.mainClientBookingsItemCustomer} ${styles.Name}`}>Cristofer Vetrovs</p>
              </div>
              <div className={styles.mainClientBookingsItemDesc}>
                <p className={`${styles.mainClientBookingsItemInfo}`}>Hair Cut</p>
                <IconDotsGray width={4} heigth={4} />
                <p className={`${styles.mainClientBookingsItemTime}`}>1h 30m</p>
              </div>
            </div>
            <p className={`${styles.mainClientBookingsItemLabel} ${styles.Canceled}`}>Canceled</p>
          </div>
          <div className={styles.mainClientBookingsItem}>
            <div className={styles.mainClientBookingsItemWrap}>
              <div className={styles.mainClientBookingsItemCustomer}>
                <div className={styles.mainClientBookingsItemCustomerImage}>
                  <Image src={ClientBooking3} priority={true} placeholder='empty' alt='' width={26} height={40} />
                </div>
                <p className={`${styles.mainClientBookingsItemCustomer} ${styles.Name}`}>Chuck Demeritt</p>
              </div>
              <div className={styles.mainClientBookingsItemDesc}>
                <p className={`${styles.mainClientBookingsItemInfo}`}>Hair Cut</p>
                <IconDotsGray width={4} heigth={4} />
                <p className={`${styles.mainClientBookingsItemTime}`}>1h 30m</p>
              </div>

            </div>
            <p className={`${styles.mainClientBookingsItemLabel} ${styles.Confirmed}`}>Confirmed</p>
          </div>
          <div className={styles.mainClientBookingsItem}>
            <div className={styles.mainClientBookingsItemWrap}>
              <div className={styles.mainClientBookingsItemCustomer}>
                <Image src={ClientBooking1} priority={true} placeholder='empty' alt='' width={21} height={27} />
                <p className={`${styles.mainClientBookingsItemCustomer} ${styles.Name}`}>Coy Frappier</p>
              </div>
              <div className={styles.mainClientBookingsItemDesc}>
                <p className={`${styles.mainClientBookingsItemInfo}`}>Hair Cut</p>
                <IconDotsGray width={4} heigth={4} />
                <p className={`${styles.mainClientBookingsItemTime}`}>1h 30m</p>
              </div>
            </div>
            <p className={`${styles.mainClientBookingsItemLabel} ${styles.Confirmed}`}>Confirmed</p>
          </div>
        </div>
      </div>
    </div >
  )
}

export default Page