'use client'

import React from 'react'
import styles from './page.module.scss'
import { Button, Container, Row, Col, Tab, Tabs, Modal } from 'react-bootstrap'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'
import Dropdown from 'react-bootstrap/Dropdown';
import DropdownButton from 'react-bootstrap/DropdownButton';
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
            <Link href='#' className={`${styles.sidebarSettingsItem}`}>
              <IconAccount className={`svgr-icon ${styles.sidebarSettingsItemSrc} ${styles.IconAccount}`} />
              <p className={styles.sidebarSettingsItemName}>Account Settings</p>
              <CaretRight className={`svgr-icon ${styles.sidebarSettingsItemSrc} ${styles.CaretRight}`} />
            </Link>
            <Link href='#' className={`${styles.sidebarSettingsItem}`}>
              <IconBell className={`svgr-icon ${styles.sidebarSettingsItemSrc} ${styles.IconDate}`} />
              <p className={styles.sidebarSettingsItemName}>Notifications</p>
              <CaretRight className={`svgr-icon ${styles.sidebarSettingsItemSrc} ${styles.CaretRight}`} />
            </Link>
          </div>
          <div className={styles.sidebarSettingsGroup}>
            <p className={styles.sidebarSettingsGroupTitle}>Your Business</p>
            <Link href='#' className={`${styles.sidebarSettingsItem}`}>
              <IconBagSimple className={`svgr-icon ${styles.sidebarSettingsItemSrc} ${styles.IconFaq}`} />
              <p className={styles.sidebarSettingsItemName}>Business Settings</p>
              <CaretRight className={`svgr-icon ${styles.sidebarSettingsItemSrc} ${styles.CaretRight}`} />
            </Link>
            <Link href='#' className={`${styles.sidebarSettingsItem}`}>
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
            <Link href='#' className={`${styles.sidebarSettingsItem} ${styles.active}`}>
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
          <div className={styles.businessSettingsItem}>
            <div className={styles.businessSettingsHeaderWrap}>
              <p className={styles.businessSettingsHeaderValue}>Payment Services</p>
              <DropdownButton id="dropdown-basic-button" className={styles.leftMainContentBottomChartToggle} title="SP pays 0.75% + 25p & customer pays 0.75% + 25p">
                <Dropdown.Item href="#" name="" value="">Action</Dropdown.Item>
                <Dropdown.Item href="#" name="" value="">Another action</Dropdown.Item>
                <Dropdown.Item href="#" name="" value="">Something else</Dropdown.Item>
              </DropdownButton>
            </div>
          </div>
          <div className={styles.businessSettingsItem}>
            <div className={styles.businessSettingsHeaderWrap}>
              <p className={styles.businessSettingsHeaderValue}>Cancellation policies</p>
              <div className={`${styles.staffDetailItem} ${styles.specialization}`}>
                <div className={`${styles.specializationGroups}`}>
                  <div className={`${styles.specializationItems}`}>
                    <input type="checkbox" name="specializationInput" id="ServiceHairCut" value="HairCut" className={styles.specializationInput} /><label htmlFor="ServiceHairCut" className={styles.specializationLabel}>12 Hr</label>
                  </div>
                  <div className={`${styles.specializationItems}`}>
                    <input type="checkbox" name="specializationInput" id="ServiceWaxing" value="Waxing" className={styles.specializationInput} /><label htmlFor="ServiceWaxing" className={styles.specializationLabel}>24 Hr</label>
                  </div>
                  <div className={`${styles.specializationItems}`}>
                    <input type="checkbox" name="specializationInput" id="ServiceNails" value="Nails" className={styles.specializationInput} /><label htmlFor="ServiceNails" className={styles.specializationLabel}>48 Hr</label>
                  </div>
                  <div className={`${styles.specializationItems}`}>
                    <input type="checkbox" name="specializationInput" id="ServiceNails" value="Nails" className={styles.specializationInput} /><label htmlFor="ServiceNails" className={styles.specializationLabel}>72 Hr</label>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={styles.businessSettingsItem}>
            <div className={styles.businessSettingsHeaderWrap}>
              <p className={styles.businessSettingsHeaderValue}>Other policies</p>
              <textarea className={styles.businessSettingsTextarea} name="" id="" placeholder='Describe Policies'></textarea>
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