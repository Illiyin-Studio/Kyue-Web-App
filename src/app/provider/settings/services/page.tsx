'use client'

import React, { useState, useEffect, useRef, MouseEventHandler } from "react"
import { Button, Container, Row, Col, Tab, Tabs, Nav, Modal, Dropdown, DropdownButton, Form, InputGroup } from 'react-bootstrap'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'

import styles from './page.module.scss'
import IconSearch from '@/assets/images/icons/icon-search.svg'
import DotsThreeOutline from '@/assets/images/icons/DotsThreeOutline.svg'
import CaretRight from '@/assets/images/icons/CaretRight.svg'
import CaretDown from '@/assets/images/icons/CaretDown.svg'
import ProfileBookingSP1Big from '@/assets/images/illustration/provider-staff-1.png'
import ProfileBookingSP1 from '@/assets/images/illustration/profile-booking-service-provider-1.png'
import ProfileBookingSP2 from '@/assets/images/illustration/profile-booking-service-provider-2.png'
import ProfileBookingSP3 from '@/assets/images/illustration/profile-booking-service-provider-3.png'
import ProfileBookingSP4 from '@/assets/images/illustration/profile-booking-service-provider-4.png'
import ProfileBookingSP5 from '@/assets/images/illustration/profile-booking-service-provider-5.png'
import ProfileBookingSP6 from '@/assets/images/illustration/profile-booking-service-provider-6.png'
import ProfileBookingSP7 from '@/assets/images/illustration/profile-booking-service-provider-7.png'
import Salon2 from '@/assets/images/illustration/salon-2.png'
import Salon3 from '@/assets/images/illustration/salon-3.png'
import Salon4 from '@/assets/images/illustration/salon-4.png'
import Salon5 from '@/assets/images/illustration/salon-5.png'
import bookingReviewOne from '@/assets/images/illustration/booking-review-1.png'
import bookingReviewTwo from '@/assets/images/illustration/booking-review-2.png'
import bookingReviewThree from '@/assets/images/illustration/booking-review-3.png'
import IconStar from '@/assets/images/icons/icon-star.svg'
import IconXMark from '@/assets/images/icons/icon-x-mark.svg'
import UserPlus from '@/assets/images/icons/UserPlus.svg'
import Camera from '@/assets/images/icons/Camera.svg'
import IconCheck from '@/assets/images/icons/IconCheck.svg'
import IconPlus from '@/assets/images/icons/icon-plus.svg'
import Pencil from '@/assets/images/icons/Pencil.svg'

import IconHaircut from '@/assets/images/icons/IconHaircut.svg'
import IconNails from '@/assets/images/icons/IconNails.svg'
import IconWaxing from '@/assets/images/icons/IconWaxing.svg'
import IconBeauty from '@/assets/images/icons/IconBeauty.svg'
import IconBarbershop from '@/assets/images/icons/IconBarbershop.svg'
import IconEyebrows from '@/assets/images/icons/IconEyebrows.svg'
import IconMassage from '@/assets/images/icons/IconMassage.svg'
import IconGym from '@/assets/images/icons/IconGym.svg'

const Page = () => {
  return (
    <div className={styles.serviceSettingWrapper}>
      <div className={`${styles.mainWrapper} ${styles.service}`}>  
        <div className={`${styles.serviceHeader}`}>  
          <div className={`${styles.serviceHeaderLeft}`}>
            <p className={styles.serviceHeaderTitle}>Your Services</p>
            <p className={styles.serviceHeaderSubitle}>Your have 3 Services Category</p>
          </div>
        </div>
        <div className={`${styles.serviceWrapper}`}>  
          <div className={`${styles.serviceCard}`}>  
            <div className={`${styles.serviceCardHeader} ${styles.babyblue}`}>
              <div className={styles.serviceCardHeaderTitle}>                  
                <IconHaircut className={`svgr-icon ${styles.serviceCardHeaderIcon} ${styles.IconHaircut}`} />
                Hair Cut
              </div>
              <Link href="#" className={styles.serviceCardEdit}  onClick={(e) => { e.preventDefault(); }}>
                <DotsThreeOutline className={`svgr-icon ${styles.serviceCardEditIcon} ${styles.DotsThreeOutline}`} />
              </Link>
            </div>
            <div className={`${styles.serviceCardGroup}`}>
              <div className={`${styles.serviceCardItem}`}>
                <div className={`${styles.serviceCardItemContent}`}>
                  <p className={styles.serviceCardItemName}>Blow Dry</p>
                  <div className={`${styles.serviceCardItemPriceAndStaff}`}>
                    <p className={styles.serviceCardItemPrice}>$ 40</p>
                    <span className={styles.divider}></span>
                    <div className={styles.serviceCardItemStaff}>
                      <Image className={`${styles.serviceCardItemStaffImage}`} src={ProfileBookingSP1} placeholder='empty' alt='' width={20} height={20}/>
                      <Image className={`${styles.serviceCardItemStaffImage}`} src={ProfileBookingSP7} placeholder='empty' alt='' width={20} height={20}/>
                      <Image className={`${styles.serviceCardItemStaffImage}`} src={ProfileBookingSP2} placeholder='empty' alt='' width={20} height={20}/>
                      <p className={styles.serviceCardItemStaffMore}>+5</p>
                    </div>
                  </div>
                </div>
                <Link href="#" className={`${styles.serviceCardItemEdit}`} onClick={(e) => { e.preventDefault(); }}>
                  <Pencil className={`svgr-icon ${styles.serviceCardItemEditIcon} ${styles.Pencil}`} />                    
                </Link>
              </div>
              <div className={`${styles.divider}`}></div>
              <div className={`${styles.serviceCardItem}`}>
                <div className={`${styles.serviceCardItemContent}`}>
                  <p className={styles.serviceCardItemName}>Dry Cut</p>
                  <div className={`${styles.serviceCardItemPriceAndStaff}`}>
                    <p className={styles.serviceCardItemPrice}>$ 40</p>
                    <span className={styles.divider}></span>
                    <div className={styles.serviceCardItemStaff}>
                      <Image className={`${styles.serviceCardItemStaffImage}`} src={ProfileBookingSP1} placeholder='empty' alt='' width={20} height={20}/>
                      <Image className={`${styles.serviceCardItemStaffImage}`} src={ProfileBookingSP7} placeholder='empty' alt='' width={20} height={20}/>
                      <Image className={`${styles.serviceCardItemStaffImage}`} src={ProfileBookingSP2} placeholder='empty' alt='' width={20} height={20}/>
                      <p className={styles.serviceCardItemStaffMore}>+5</p>
                    </div>
                  </div>
                </div>
                <Link href="#" className={`${styles.serviceCardItemEdit}`} onClick={(e) => { e.preventDefault(); }}>
                  <Pencil className={`svgr-icon ${styles.serviceCardItemEditIcon} ${styles.Pencil}`} />                    
                </Link>
              </div>
              <div className={`${styles.divider}`}></div>
              <div className={`${styles.serviceCardItem}`}>
                <div className={`${styles.serviceCardItemContent}`}>
                  <p className={styles.serviceCardItemName}>Cut & Finish</p>
                  <div className={`${styles.serviceCardItemPriceAndStaff}`}>
                    <p className={styles.serviceCardItemPrice}>$ 40</p>
                    <span className={styles.divider}></span>
                    <div className={styles.serviceCardItemStaff}>
                      <Image className={`${styles.serviceCardItemStaffImage}`} src={ProfileBookingSP1} placeholder='empty' alt='' width={20} height={20}/>
                      <Image className={`${styles.serviceCardItemStaffImage}`} src={ProfileBookingSP7} placeholder='empty' alt='' width={20} height={20}/>
                      <Image className={`${styles.serviceCardItemStaffImage}`} src={ProfileBookingSP2} placeholder='empty' alt='' width={20} height={20}/>
                      <p className={styles.serviceCardItemStaffMore}>+5</p>
                    </div>
                  </div>
                </div>
                <Link href="#" className={`${styles.serviceCardItemEdit}`} onClick={(e) => { e.preventDefault(); }}>
                  <Pencil className={`svgr-icon ${styles.serviceCardItemEditIcon} ${styles.Pencil}`} />                    
                </Link>
              </div>
            </div>
            <Link href="#" className={styles.serviceCardAddService} onClick={(e) => { e.preventDefault(); }}>+ Add Service</Link>
          </div>
          <div className={`${styles.serviceCard}`}>  
            <div className={`${styles.serviceCardHeader} ${styles.blue}`}>
              <div className={styles.serviceCardHeaderTitle}>                  
                <IconNails className={`svgr-icon ${styles.serviceCardHeaderIcon} ${styles.IconNails}`} />
                Nails
              </div>
              <Link href="#" className={styles.serviceCardEdit}  onClick={(e) => { e.preventDefault(); }}>
                <DotsThreeOutline className={`svgr-icon ${styles.serviceCardEditIcon} ${styles.DotsThreeOutline}`} />
              </Link>
            </div>
            <div className={`${styles.serviceCardGroup}`}>
              <div className={`${styles.serviceCardItem}`}>
                <div className={`${styles.serviceCardItemContent}`}>
                  <p className={styles.serviceCardItemName}>Manicure</p>
                  <div className={`${styles.serviceCardItemPriceAndStaff}`}>
                    <p className={styles.serviceCardItemPrice}>$ 40</p>
                    <span className={styles.divider}></span>
                    <div className={styles.serviceCardItemStaff}>
                      <Image className={`${styles.serviceCardItemStaffImage}`} src={ProfileBookingSP1} placeholder='empty' alt='' width={20} height={20}/>
                      <Image className={`${styles.serviceCardItemStaffImage}`} src={ProfileBookingSP7} placeholder='empty' alt='' width={20} height={20}/>
                      <Image className={`${styles.serviceCardItemStaffImage}`} src={ProfileBookingSP2} placeholder='empty' alt='' width={20} height={20}/>
                      <p className={styles.serviceCardItemStaffMore}>+5</p>
                    </div>
                  </div>
                </div>
                <Link href="#" className={`${styles.serviceCardItemEdit}`} onClick={(e) => { e.preventDefault(); }}>
                  <Pencil className={`svgr-icon ${styles.serviceCardItemEditIcon} ${styles.Pencil}`} />                    
                </Link>
              </div>
            </div>
            <Link href="#" className={styles.serviceCardAddService} onClick={(e) => { e.preventDefault(); }}>+ Add Service</Link>
          </div>
          <div className={`${styles.serviceCard}`}>  
            <div className={`${styles.serviceCardHeader} ${styles.red}`}>
              <div className={styles.serviceCardHeaderTitle}>                  
                <IconWaxing className={`svgr-icon ${styles.serviceCardHeaderIcon} ${styles.IconWaxing}`} />
                Waxing
              </div>
              <Link href="#" className={styles.serviceCardEdit}  onClick={(e) => { e.preventDefault(); }}>
                <DotsThreeOutline className={`svgr-icon ${styles.serviceCardEditIcon} ${styles.DotsThreeOutline}`} />
              </Link>
            </div>
            <div className={`${styles.serviceCardGroup}`}>
              <div className={`${styles.serviceCardItem}`}>
                <div className={`${styles.serviceCardItemContent}`}>
                  <p className={styles.serviceCardItemName}>Arm Waxing</p>
                  <div className={`${styles.serviceCardItemPriceAndStaff}`}>
                    <p className={styles.serviceCardItemPrice}>$ 40</p>
                    <span className={styles.divider}></span>
                    <div className={styles.serviceCardItemStaff}>
                      <Image className={`${styles.serviceCardItemStaffImage}`} src={ProfileBookingSP1} placeholder='empty' alt='' width={20} height={20}/>
                      <Image className={`${styles.serviceCardItemStaffImage}`} src={ProfileBookingSP7} placeholder='empty' alt='' width={20} height={20}/>
                      <Image className={`${styles.serviceCardItemStaffImage}`} src={ProfileBookingSP2} placeholder='empty' alt='' width={20} height={20}/>
                      <p className={styles.serviceCardItemStaffMore}>+5</p>
                    </div>
                  </div>
                </div>
                <Link href="#" className={`${styles.serviceCardItemEdit}`} onClick={(e) => { e.preventDefault(); }}>
                  <Pencil className={`svgr-icon ${styles.serviceCardItemEditIcon} ${styles.Pencil}`} />                    
                </Link>
              </div>
            </div>
            <Link href="#" className={styles.serviceCardAddService} onClick={(e) => { e.preventDefault(); }}>+ Add Service</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Page