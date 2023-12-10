'use client'

import React, { useEffect } from "react"
import { Button } from 'react-bootstrap'
import Image from 'next/image'

import styles from './page.module.scss'
import IllustrationDateEmpty from '@/assets/images/icons/IllustrationDateEmpty.svg'

import defaultProfileImage from '@/assets/images/default-profile.jpg'
import { Session } from "next-auth"
import useFetch from "@/hooks/useFetch"
import { NotificationItem } from "./types"
import moment from "moment"
import { callAPI } from "@/lib/axiosHelper"

interface Props {
  session: Session
}

const Page = ({ session }: Props) => {
  // Fetch states
  const { ok, loading, data, error }: { loading: boolean, data: NotificationItem[], ok: boolean, error: string } = useFetch('/partner-homepage/notification', 'POST', { id_partner: session.user.id }, true)

  useEffect(() => {
    if (ok) {
      (async () => {
        // Prepare our payload
        const payload = {
          id_partner: session.user.id,
        }

        // Let's hit the API
        await callAPI('/partner-homepage/read-all-notification', 'POST', payload, true)
      })()
    }
  }, [ok])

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
      ) : (!data.length ? (
        <div className={`${styles.empty}`}>
          <IllustrationDateEmpty className={`svgr-icon ${styles.emptyIllustration}`} />
          <div className={`${styles.emptyContent}`}>
            <h4 className={`${styles.emptyContentTitle}`}>You don't have notifications</h4>
            <p className={`${styles.emptyContentSubtitle}`}>Have fun with the dashboard! Any updates will show up here</p>
          </div>
        </div>
      ) : (
        <div className={`${styles.mainWrapper} ${styles.notifications}`}>
          {data.map((item, index) => (
            <React.Fragment key={`notification-item-${index}`}>
              <div className={`${styles.notificationsItem} ${styles.notificationsItemBooking}`}>
                <div className={`${styles.notificationsItemBookingProfile}`}>
                  <Image className={`${styles.notificationsItemBookingProfileSrc}`} src={item.customer.profile_icon || defaultProfileImage} width={300} height={300} priority={true} placeholder='empty' alt='' />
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
      ))}
    </div>
  )
}

export default Page