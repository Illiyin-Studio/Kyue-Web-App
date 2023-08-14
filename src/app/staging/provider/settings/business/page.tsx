'use client'

import React from 'react'
import styles from './page.module.scss'
import { Button, Container, Row, Col, Tab, Tabs, Modal } from 'react-bootstrap'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'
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
import IconPlus from '@/assets/images/icons/icon-plus.svg'
import IconXMark from '@/assets/images/icons/icon-x-mark.svg'
import IconImage from '@/assets/images/icons/icon-image.svg'
import HeaderImage from '@/assets/images/illustration/service-provider-settingsHeader.png'
import ImagePlaceholder1 from '@/assets/images/illustration/service-provider-settingsBusiness-1.png'
import ImagePlaceholder2 from '@/assets/images/illustration/service-provider-settingsBusiness-2.png'
import ImagePlaceholder3 from '@/assets/images/illustration/service-provider-settingsBusiness-3.png'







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
            <Link href='/staging/provider/settings/business' className={`${styles.sidebarSettingsItem} ${styles.active}`}>
              <IconBagSimple className={`svgr-icon ${styles.sidebarSettingsItemSrc} ${styles.IconFaq}`} />
              <p className={styles.sidebarSettingsItemName}>Business Settings</p>
              <CaretRight className={`svgr-icon ${styles.sidebarSettingsItemSrc} ${styles.CaretRight}`} />
            </Link>
            <Link href='/staging/provider/settings/availability' className={styles.sidebarSettingsItem}>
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
      <div className={styles.businessSettingsWrap}>
        <div className={styles.businessSettings}>
          <p className={styles.businessSettingsHeaderValue}>Business Settings</p>
          <div className={styles.businessSettingsHeader}>
            <div className={styles.businessSettingsHeaderImage}>
              <Image src={HeaderImage} priority={true} placeholder='empty' alt='Salon One' width={167} height={111} />
            </div>
            <div className={styles.businessSettingsHeaderWrap}>
              <IconImage className={`svgr-icon ${styles.businessSettingsIcon}`} width={16} height={16} />
              <label className={styles.customFileInputLabel}>
                <input className={styles.customFileInput} type="file" />
              </label>
            </div>
          </div>
          <div className={styles.businessSettingsContent}>
            <form action="#" className={styles.formMain}>
              <div className={styles.formWrapper}>
                <div className={styles.formBody}>
                  <div className={styles.formGroup}>
                    <label htmlFor="formUserEmail">Company Name</label>
                    <input type="text" name="userCompany" id="formUserCompany" placeholder='Your Company Name' />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="formUserPass">Address</label>
                    <input type="text" name="userAddress" id="formUserAdress" placeholder='Your Company Address' />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="formUserPass">Postcode</label>
                    <input type="number" name="userPostCode" id="formUserPostCode" placeholder='Your Company Postcode' />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="formUserPass">Country</label>
                    <input type="text" name="userCountry" id="formUserCountry" placeholder='Country' />
                  </div>
                </div>
              </div>
            </form>
          </div>
          <div className={styles.businessSettingsSeparator}></div>
          <div className={styles.businessSettingsImage}>
            <p className={styles.businessSettingsHeaderValue}>Image</p>
            <div className={styles.businessSettingsImageWrap}>
              <div className={`${styles.businessSettingsImageItem} ${styles.Dashed}`}>
                <IconPlus className={`svgr-icon ${styles.businessSettingsIcon} ${styles.IconPlus}`} width={20} height={20} />
              </div>
              <div className={styles.businessSettingsImageContainer}>
                <div className={styles.businessSettingsImageWrap}>
                  <div className={`${styles.businessSettingsImageItem}`}>
                    <Image src={ImagePlaceholder1} priority={true} placeholder='empty' alt='Salon One' width={100} height={81} />
                    <div className={`${styles.businessSettingsImageXMark}`}>
                      <IconXMark className={`svgr-icon ${styles.businessSettingsIcon} ${styles.IconPlus}`} width={20} height={20} />
                    </div>
                  </div>
                </div>
                <div className={styles.businessSettingsImageWrap}>
                  <div className={`${styles.businessSettingsImageItem}`}>
                    <Image src={HeaderImage} priority={true} placeholder='empty' alt='Salon One' width={100} height={81} />
                    <div className={`${styles.businessSettingsImageXMark}`}>
                      <IconXMark className={`svgr-icon ${styles.businessSettingsIcon} ${styles.IconPlus}`} width={20} height={20} />
                    </div>
                  </div>
                </div>
                <div className={styles.businessSettingsImageWrap}>
                  <div className={`${styles.businessSettingsImageItem}`}>
                    <Image src={ImagePlaceholder2} priority={true} placeholder='empty' alt='Salon One' width={100} height={81} />
                    <div className={`${styles.businessSettingsImageXMark}`}>
                      <IconXMark className={`svgr-icon ${styles.businessSettingsIcon} ${styles.IconPlus}`} width={20} height={20} />
                    </div>
                  </div>
                </div>
                <div className={styles.businessSettingsImageWrap}>
                  <div className={`${styles.businessSettingsImageItem}`}>
                    <Image src={ImagePlaceholder3} priority={true} placeholder='empty' alt='Salon One' width={78} height={152} />
                    <div className={`${styles.businessSettingsImageXMark}`}>
                      <IconXMark className={`svgr-icon ${styles.businessSettingsIcon} ${styles.IconPlus}`} width={20} height={20} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <Button variant="dark" className={`${styles.businessSettingsButtonBottom}`} type='submit'>Save</Button>
        </div>
      </div>
      {/* -- End Of : Section account settings  -- */}
    </div >
  )
}

export default Page