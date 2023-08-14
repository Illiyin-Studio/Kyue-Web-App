'use client'

import React from 'react'
import styles from './page.module.scss'
import { Button, Container, Row, Col, Tab, Tabs, Modal } from 'react-bootstrap'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'
import FormCheckInput from 'react-bootstrap/FormCheckInput'
import CaretRight from '@/assets/images/icons/icon-caret-right.svg'
import IconAccount from '@/assets/images/icons/icon-account.svg'
import IconBell from '@/assets/images/icons/icon-bell.svg'
import IconShield from '@/assets/images/icons/icon-shield.svg'
import IconBagSimple from '@/assets/images/icons/icon-bagSimple.svg'
import IconDate from '@/assets/images/icons/icon-date-settings.svg'
import IconScissors from '@/assets/images/icons/icon-scissors-bold.svg'
import IconUsers from '@/assets/images/icons/icon-users-bold.svg'
import IconUsersThree from '@/assets/images/icons/icon-usersThree-bold.svg'
import IconCreditCard from '@/assets/images/icons/icon-credit-card-bold.svg'
import IconFinance from '@/assets/images/icons/icon-chartbar-bold.svg'
import IconCalculator from '@/assets/images/icons/icon-calculator-bold.svg'
import IconLinearActivity from '@/assets/images/icons/icon-linearActivity-bold.svg'
import IconFaq from '@/assets/images/icons/icon-faq.svg'
import IconPencil from '@/assets/images/icons/icon-pencil.svg'
import HeaderImage from '@/assets/images/illustration/service-provider-settingsHeader.png'


const Page = () => {
  return (
    <div className={styles.mainSettings}>
      {/* -- Start Of : Section Sidebar Login  -- */}
      <div className={styles.sidebarSettings}>
        <div className={styles.sidebarSettingsProfile}>
          <div className={styles.sidebarSettingsProfileImage}>
            <Image src={HeaderImage} priority={true} placeholder='empty' alt='Salon One' width={167} height={111} />
          </div>
          <div className={styles.sidebarSettingsProfileContent}>
            <p className={styles.sidebarSettingsProfileName}>Nihala Beauty Salon</p>
            <p className={styles.sidebarSettingsProfileEmail}>16 Newgate Street, United Kingdom</p>
          </div>
        </div>
        <div className={styles.sidebarSettingsWrapper}>
          <div className={styles.sidebarSettingsGroup}>
            <p className={styles.sidebarSettingsGroupTitle}>Your Account</p>
            <Link href='/staging/provider/settings' className={`${styles.sidebarSettingsItem}`}>
              <IconAccount className={`svgr-icon ${styles.sidebarSettingsItemSrc} ${styles.IconAccount}`} />
              <p className={styles.sidebarSettingsItemName}>Account Settings</p>
              <CaretRight className={`svgr-icon ${styles.sidebarSettingsItemSrc} ${styles.CaretRight}`} />
            </Link>
            <Link href='/staging/provider/notifications' className={`${styles.sidebarSettingsItem}`}>
              <IconBell className={`svgr-icon ${styles.sidebarSettingsItemSrc} ${styles.IconDate}`} />
              <p className={styles.sidebarSettingsItemName}>Notifications</p>
              <CaretRight className={`svgr-icon ${styles.sidebarSettingsItemSrc} ${styles.CaretRight}`} />
            </Link>
          </div>
          <div className={styles.sidebarSettingsGroup}>
            <p className={styles.sidebarSettingsGroupTitle}>Your Business</p>
            <Link href='/staging/provider/settings/business' className={`${styles.sidebarSettingsItem}`}>
              <IconBagSimple className={`svgr-icon ${styles.sidebarSettingsItemSrc} ${styles.IconFaq}`} />
              <p className={styles.sidebarSettingsItemName}>Business Settings</p>
              <CaretRight className={`svgr-icon ${styles.sidebarSettingsItemSrc} ${styles.CaretRight}`} />
            </Link>
            <Link href='/staging/provider/settings/availability' className={`${styles.sidebarSettingsItem} ${styles.active}`}>
              <IconDate className={`svgr-icon ${styles.sidebarSettingsItemSrc} ${styles.IconShield}`} />
              <p className={styles.sidebarSettingsItemName}>Availability</p>
              <CaretRight className={`svgr-icon ${styles.sidebarSettingsItemSrc} ${styles.CaretRight}`} />
            </Link>
            <Link href='#' className={styles.sidebarSettingsItem}>
              <IconScissors className={`svgr-icon ${styles.sidebarSettingsItemSrc} ${styles.IconShield}`} />
              <p className={styles.sidebarSettingsItemName}>Services</p>
              <CaretRight className={`svgr-icon ${styles.sidebarSettingsItemSrc} ${styles.CaretRight}`} />
            </Link>
            <Link href='#' className={styles.sidebarSettingsItem}>
              <IconUsers className={`svgr-icon ${styles.sidebarSettingsItemSrc} ${styles.IconShield}`} />
              <p className={styles.sidebarSettingsItemName}>Staff</p>
              <CaretRight className={`svgr-icon ${styles.sidebarSettingsItemSrc} ${styles.CaretRight}`} />
            </Link>
            <Link href='#' className={styles.sidebarSettingsItem}>
              <IconUsersThree className={`svgr-icon ${styles.sidebarSettingsItemSrc} ${styles.IconShield}`} />
              <p className={styles.sidebarSettingsItemName}>Clients</p>
              <CaretRight className={`svgr-icon ${styles.sidebarSettingsItemSrc} ${styles.CaretRight}`} />
            </Link>
            <Link href='/staging/provider/settings/terms' className={styles.sidebarSettingsItem}>
              <IconCreditCard className={`svgr-icon ${styles.sidebarSettingsItemSrc} ${styles.IconShield}`} />
              <p className={styles.sidebarSettingsItemName}>Terms of Payment</p>
              <CaretRight className={`svgr-icon ${styles.sidebarSettingsItemSrc} ${styles.CaretRight}`} />
            </Link>
          </div>
          <div className={styles.sidebarSettingsGroup}>
            <p className={styles.sidebarSettingsGroupTitle}>General</p>
            <Link href='#' className={styles.sidebarSettingsItem}>
              <IconFinance className={`svgr-icon ${styles.sidebarSettingsItemSrc} ${styles.IconFaq}`} />
              <p className={styles.sidebarSettingsItemName}>Finance</p>
              <CaretRight className={`svgr-icon ${styles.sidebarSettingsItemSrc} ${styles.CaretRight}`} />
            </Link>
            <Link href='#' className={styles.sidebarSettingsItem}>
              <IconCalculator className={`svgr-icon ${styles.sidebarSettingsItemSrc} ${styles.IconShield}`} />
              <p className={styles.sidebarSettingsItemName}>Billings</p>
              <CaretRight className={`svgr-icon ${styles.sidebarSettingsItemSrc} ${styles.CaretRight}`} />
            </Link>
            <Link href='#' className={styles.sidebarSettingsItem}>
              <IconLinearActivity className={`svgr-icon ${styles.sidebarSettingsItemSrc} ${styles.IconShield}`} />
              <p className={styles.sidebarSettingsItemName}>Chain</p>
              <CaretRight className={`svgr-icon ${styles.sidebarSettingsItemSrc} ${styles.CaretRight}`} />
            </Link>
            <Link href='#' className={styles.sidebarSettingsItem}>
              <IconFaq className={`svgr-icon ${styles.sidebarSettingsItemSrc} ${styles.IconShield}`} />
              <p className={styles.sidebarSettingsItemName}>FAQ</p>
              <CaretRight className={`svgr-icon ${styles.sidebarSettingsItemSrc} ${styles.CaretRight}`} />
            </Link>
            <Link href='#' className={styles.sidebarSettingsItem}>
              <IconShield className={`svgr-icon ${styles.sidebarSettingsItemSrc} ${styles.IconShield}`} />
              <p className={styles.sidebarSettingsItemName}>Terms of Service</p>
              <CaretRight className={`svgr-icon ${styles.sidebarSettingsItemSrc} ${styles.CaretRight}`} />
            </Link>
            <Link href='#' className={styles.sidebarSettingsItem}>
              <IconShield className={`svgr-icon ${styles.sidebarSettingsItemSrc} ${styles.IconShield}`} />
              <p className={styles.sidebarSettingsItemName}>Privacy Policy</p>
              <CaretRight className={`svgr-icon ${styles.sidebarSettingsItemSrc} ${styles.CaretRight}`} />
            </Link>
          </div>
        </div>
      </div>
      {/* -- End Of : Section Sidebar Login  -- */}

      {/* -- Start Of : Section account-settings  -- */}
      <div className={styles.availableSettingsWrap}>
        <div className={styles.availableSettings}>
          <div className={styles.availableSettingsHeaderWrap}>
            <p className={styles.availableSettingsHeaderValue}>Business Hours</p>
            <p className={styles.availableSettingsHeaderDesc}>Manage your business hours</p>
          </div>
          <div className={styles.formBody}>
            <div className={styles.formAvailable}>
              <label htmlFor='userHeard1' className={styles.formAvailableWrap}>
                <div className={styles.formAvailableItem}>
                  <FormCheckInput type="checkbox" name="userHeard1" id="userHeard1" />
                  <div className={styles.formAvailableContent}>
                    <p>Mon</p>
                    <p>12.00 - 16.00</p>
                  </div>
                </div>
                <div className={`${styles.formAvailableIcon}`}>
                  <IconPencil className={`svgr-icon ${styles.IconPencil}`} width={16} height={16} />
                </div>
              </label>
              <label htmlFor='userHeard2' className={styles.formAvailableWrap}>
                <div className={styles.formAvailableItem}>
                  <FormCheckInput type="checkbox" name="userHeard2" id="userHeard2" />
                  <div className={styles.formAvailableContent}>
                    <p>Tue</p>
                    <p>12.00 - 16.00</p>
                  </div>
                </div>
                <div className={`${styles.formAvailableIcon}`}>
                  <IconPencil className={`svgr-icon ${styles.IconPencil}`} width={16} height={16} />
                </div>
              </label>
              <label htmlFor='userHeard3' className={styles.formAvailableWrap}>
                <div className={styles.formAvailableItem}>
                  <FormCheckInput type="checkbox" name="userHeard3" id="userHeard3" />
                  <div className={styles.formAvailableContent}>
                    <p>Wed</p>
                    <p>12.00 - 16.00</p>
                  </div>
                </div>
                <div className={`${styles.formAvailableIcon}`}>
                  <IconPencil className={`svgr-icon ${styles.IconPencil}`} width={16} height={16} />
                </div>
              </label>
              <label htmlFor='userHeard4' className={styles.formAvailableWrap}>
                <div className={styles.formAvailableItem}>
                  <FormCheckInput type="checkbox" name="userHeard4" id="userHeard4" />
                  <div className={styles.formAvailableContent}>
                    <p>Thu</p>
                    <p>12.00 - 16.00</p>
                  </div>
                </div>
                <div className={`${styles.formAvailableIcon}`}>
                  <IconPencil className={`svgr-icon ${styles.IconPencil}`} width={16} height={16} />
                </div>
              </label>
              <label htmlFor='userHeard5' className={styles.formAvailableWrap}>
                <div className={styles.formAvailableItem}>
                  <FormCheckInput type="checkbox" name="userHeard5" id="userHeard5" />
                  <div className={styles.formAvailableContent}>
                    <p>Fri</p>
                    <p>12.00 - 16.00</p>
                  </div>
                </div>
                <div className={`${styles.formAvailableIcon}`}>
                  <IconPencil className={`svgr-icon ${styles.IconPencil}`} width={16} height={16} />
                </div>
              </label>
              <label htmlFor='userHeard6' className={styles.formAvailableWrap}>
                <div className={styles.formAvailableItem}>
                  <FormCheckInput type="checkbox" name="userHeard6" id="userHeard6" />
                  <div className={`${styles.formAvailableContent} ${styles.Gray}`}>
                    <p>Sat</p>
                    <p>Closed</p>
                  </div>
                </div>
                <div className={`${styles.formAvailableIcon}`}>
                  <IconPencil className={`svgr-icon ${styles.IconPencil}`} width={16} height={16} />
                </div>
              </label>
              <label htmlFor='userHeard7' className={styles.formAvailableWrap}>
                <div className={styles.formAvailableItem}>
                  <FormCheckInput type="checkbox" name="userHeard7" id="userHeard7" />
                  <div className={`${styles.formAvailableContent} ${styles.Gray}`}>
                    <p>Sun</p>
                    <p>Closed</p>
                  </div>
                </div>
                <div className={`${styles.formAvailableIcon}`}>
                  <IconPencil className={`svgr-icon ${styles.IconPencil}`} width={16} height={16} />
                </div>
              </label>
            </div>
          </div>
          <Button variant="dark" className={`${styles.formButton}`} type='submit'>Save</Button>
        </div>
      </div>
      {/* -- End Of : Section account settings  -- */}
    </div >
  )
}

export default Page