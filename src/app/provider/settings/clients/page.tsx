'use client'

import React from 'react'
import styles from './page.module.scss'
import { Button, Container, Row, Col, Tab, Tabs, Modal } from 'react-bootstrap'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'
import CaretRight from '@/assets/images/icons/icon-caret-right.svg'
import Client1 from '@/assets/images/illustration/provider-client-1.png'
import Client1Tes from '@/assets/images/illustration/provider-client-1-tes.png'
import Client2 from '@/assets/images/illustration/provider-client-2.png'
import Client3 from '@/assets/images/illustration/provider-client-3.png'
import Client4 from '@/assets/images/illustration/provider-client-4.png'
import Client5 from '@/assets/images/illustration/provider-client-5.png'
import IconDotsGray from '@/assets/images/icons/icon-dot-gray.svg'
import IconSearch from '@/assets/images/icons/icon-search.svg'

const Page = () => {
  return (
    <div className={styles.clientSettingWrap}>
      <div className={styles.clientList}>
        <div className={styles.clientListHeader}>
          <div className={styles.clientListHeaderDesc}>
            <h4>Client List</h4>
            <p>You have 15 client</p>
          </div>
        </div>
        <div className={styles.clientListSearch}>
          <div className={styles.clientListField}>
            <IconSearch className={`svgr-icon ${styles.clientListFieldIcon}`} width={20} height={20} />
            <input className={styles.clientListInput} type="text" placeholder="Search Client" />
          </div>
        </div>
        <div className={styles.clientListWrapper}>
          <div className={styles.clientListGroup}>
            <p className={styles.clientListGroupTitle}>A</p>
            <Link href='#' className={`${styles.clientListItem} ${styles.active}`}>
              <Image src={Client1} priority={true} placeholder='empty' alt='' width={40} height={40} />
              <div className={styles.clientListItemWrap}>
                <p className={styles.clientListItemName}>Jennie Whang</p>
                <p className={styles.clientListItemMail}>anneth@gmail.com</p>
              </div>
              <CaretRight className={`svgr-icon ${styles.clientListItemSrc} ${styles.CaretRight}`} />
            </Link>
            <Link href='#' className={`${styles.clientListItem}`}>
              <Image src={Client2} priority={true} placeholder='empty' alt='' width={40} height={40} />
              <div className={styles.clientListItemWrap}>
                <p className={styles.clientListItemName}>Mandy Pierce</p>
                <p className={styles.clientListItemMail}>mandy@gmail.com</p>
              </div>
              <CaretRight className={`svgr-icon ${styles.clientListItemSrc} ${styles.CaretRight}`} />
            </Link>
            <Link href='#' className={`${styles.clientListItem}`}>
              <Image src={Client3} priority={true} placeholder='empty' alt='' width={40} height={40} />
              <div className={styles.clientListItemWrap}>
                <p className={styles.clientListItemName}>Nicole Brooks</p>
                <p className={styles.clientListItemMail}>nicole@gmail.com</p>
              </div>
              <CaretRight className={`svgr-icon ${styles.clientListItemSrc} ${styles.CaretRight}`} />
            </Link>
          </div>
          <div className={styles.clientListGroup}>
            <p className={styles.clientListGroupTitle}>B</p>
            <Link href='#' className={`${styles.clientListItem}`}>
              <Image src={Client4} priority={true} placeholder='empty' alt='' width={40} height={40} />
              <div className={styles.clientListItemWrap}>
                <p className={styles.clientListItemName}>Chyntia</p>
                <p className={styles.clientListItemMail}>Team Member</p>
              </div>
              <CaretRight className={`svgr-icon ${styles.clientListItemSrc} ${styles.CaretRight}`} />
            </Link>
            <Link href='#' className={`${styles.clientListItem}`}>
              <Image src={Client5} priority={true} placeholder='empty' alt='' width={40} height={40} />
              <div className={styles.clientListItemWrap}>
                <p className={styles.clientListItemName}>Anneth Rebbeca</p>
                <p className={styles.clientListItemMail}>Staff Member</p>
              </div>
              <CaretRight className={`svgr-icon ${styles.clientListItemSrc} ${styles.CaretRight}`} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Page