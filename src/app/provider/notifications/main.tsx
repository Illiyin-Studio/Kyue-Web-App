'use client'

import React, { useState, useEffect, useRef } from "react"
import { Button, Container, Row, Col, Tab, Tabs, Nav, Modal } from 'react-bootstrap'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'

//DatePicker
import { DateRange, DateRangeProps } from 'react-date-range';
import 'react-date-range/dist/styles.css'; // main style file
import 'react-date-range/dist/theme/default.css'; // theme css file

import styles from './page.module.scss'
import ProfilePicture from '@/assets/images/illustration/booking-staff-1.png'
import IconChat from '@/assets/images/icons/IconChat.svg'
import IconBell from '@/assets/images/icons/IconBell.svg'
import IconWallet from '@/assets/images/icons/IconWallet.svg'
import IconWalletOutline from '@/assets/images/icons/IconWalletOutline.svg'
import LogoKyue from '@/assets/images/icons/LogoKyue.svg'
import IconDateBlank from '@/assets/images/icons/IconDateBlank.svg'
import IconActivity from '@/assets/images/icons/IconActivity.svg'
import IconScissors from '@/assets/images/icons/IconScissors.svg'
import IconUsers from '@/assets/images/icons/IconUsers.svg'
import IconUsersThree from '@/assets/images/icons/IconUsersThree.svg'
import IconGear from '@/assets/images/icons/IconGear.svg'
import CaretDown from '@/assets/images/icons/CaretDown.svg'
import CaretLeft from '@/assets/images/icons/CaretLeft.svg'
import CaretRight from '@/assets/images/icons/CaretRight.svg'
import IconRows from '@/assets/images/icons/IconRows.svg'
import IconFilter from '@/assets/images/icons/IconFilter.svg'
import PatternSlash from '@/assets/images/illustration/PatternSlash.png'
import DotsThreeOutline from '@/assets/images/icons/DotsThreeOutline.svg'
import ProfileBookingSP1 from '@/assets/images/illustration/profile-booking-service-provider-1.png'
import ProfileBookingSP2 from '@/assets/images/illustration/profile-booking-service-provider-2.png'
import ProfileBookingSP3 from '@/assets/images/illustration/profile-booking-service-provider-3.png'
import ProfileBookingSP4 from '@/assets/images/illustration/profile-booking-service-provider-4.png'
import ProfileBookingSP5 from '@/assets/images/illustration/profile-booking-service-provider-5.png'
import ProfileBookingSP6 from '@/assets/images/illustration/profile-booking-service-provider-6.png'
import ProfileBookingSP7 from '@/assets/images/illustration/profile-booking-service-provider-7.png'
import IconXMark24x24 from '@/assets/images/icons/x-mark-24x24.svg'
import IconXMark from '@/assets/images/icons/icon-x-mark.svg'
import ArrowLeft from '@/assets/images/icons/ArrowLeft.svg'

import IconHaircut from '@/assets/images/icons/IconHaircut.svg'
import IconNails from '@/assets/images/icons/IconNails.svg'
import IconWaxing from '@/assets/images/icons/IconWaxing.svg'
import IconBeauty from '@/assets/images/icons/IconBeauty.svg'
import IconBarbershop from '@/assets/images/icons/IconBarbershop.svg'
import IconEyebrows from '@/assets/images/icons/IconEyebrows.svg'
import IconMassage from '@/assets/images/icons/IconMassage.svg'
import IconGym from '@/assets/images/icons/IconGym.svg'
import IconCheck from '@/assets/images/icons/IconCheck.svg'
import IllustrationDateEmpty from '@/assets/images/icons/IllustrationDateEmpty.svg'

import defaultProfileImage from '@/assets/images/default-profile.jpg'
import { Session } from "next-auth"
import useFetch from "@/hooks/useFetch"
import { NotificationItem } from "./types"
import moment from "moment"

interface Props {
  session: Session
}

const Page = ({ session }: Props) => {
  // Fetch states
  const { loading, data, error }: { loading: boolean, data: NotificationItem[], ok: boolean, error: string } = useFetch('/partner-homepage/notification', 'POST', { id_partner: session.user.id }, true)

  return (
    <div className={`${styles.main} ${styles.mainServiceProvider}`}>
      {loading ? (
        <div className={`${styles.empty}`}>
          <IllustrationDateEmpty className={`svgr-icon ${styles.emptyIllustration}`} />
          <div className={`${styles.emptyContent}`}>
            <h4 className={`${styles.emptyContentTitle}`}>Loading your notifications...</h4>
            <p className={`${styles.emptyContentSubtitle}`}>Please wait while we fetch your booking notifications, they'll be here shortly.</p>
          </div>
        </div>
      ) : (
        <div className={`${styles.mainWrapper} ${styles.notifications}`}>
          {data.map((item, index) => (
            <React.Fragment key={`notification-item-${index}`}>
              <div className={`${styles.notificationsItem} ${styles.notificationsItemBooking}`}>
                <div className={`${styles.notificationsItemBookingProfile}`}>
                  <Image className={`${styles.notificationsItemBookingProfileSrc}`} src={item.customer.profile_icon || defaultProfileImage} priority={true} placeholder='empty' alt='' width={40} height={40} />
                  <div className={styles.notificationsItemBookingProfileContent}>
                    <p><span>{item.customer.fullname}</span> has booking for {item.many_booking_service.map(({ one_partner_service }) => one_partner_service.name_service).join(item.many_booking_service.length === 2 ? ' and ' : ', ')}</p>
                    <span>{moment(item.formatted_datetime).format('MMM D, YYYY')}</span>
                  </div>
                  {item.notification !== 2 && (
                    <span className={styles.notificationsItemNew}></span>
                  )}
                </div>
                <div className={`${styles.notificationsItemBookingAction}`}>
                  <Button type="button" variant="success" className={`${styles.notificationsItemBookingActionButton} ${styles.notificationsItemBookingActionAccept}`}>Accept</Button>
                  <Button type="button" variant="danger" className={`${styles.notificationsItemBookingActionButton} ${styles.notificationsItemBookingActionDecline}`}>Decline</Button>
                </div>
              </div>
            </React.Fragment>
          ))}
          {/* <div className={`${styles.notificationsItem} ${styles.notificationsItemNotif}`}>
            <p className={styles.notificationsItemNotifTitle}>NEW: Send beautiful content via text message 📩</p>
            <p className={styles.notificationsItemNotifSubitle}>You can now share your email content with clients without having their email address, by sending...</p>
            <p className={styles.notificationsItemNotifDate}>Apr 17, 2023</p>
          </div> */}
        </div>
      )}
    </div>
  )
}

export default Page