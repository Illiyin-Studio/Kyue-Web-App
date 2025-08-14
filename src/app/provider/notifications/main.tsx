'use client'

import React, { useEffect, useState } from "react"
import styles from './page.module.scss'
import IllustrationDateEmpty from '@/assets/images/icons/IllustrationDateEmpty.svg'
import { Session } from "next-auth"
import { NotificationItem } from "./types"
import { callAPI } from "@/lib/axiosHelper"
import NotificationListItem from "./components/item"

interface Props {
  session: Session
}

const Page = ({ session }: Props) => {
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [data, setData] = useState<NotificationItem[]>([]);

  const fetchNotifications = async () => {
    setError('')
    setLoading(true)

    const payload = {
      id_partner: session.user.id
    }

    const { data: result, ok, error } = await callAPI('/partner-homepage/notification', 'POST', payload, true)

    if (ok) {
      setData(result || [])
    } else {
      setError(error || 'Failed to fetch notifications')
    }

    setLoading(false)
  }

  const handleActionSuccess = (id_booking: number) => {
    // Remove item from data array
    setData(prevData => prevData.filter(item => item.id_booking !== id_booking))
  }

  useEffect(() => {
    fetchNotifications()
  }, [])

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
      ) : error ? (
        <div className={`${styles.empty}`}>
          <IllustrationDateEmpty className={`svgr-icon ${styles.emptyIllustration}`} />
          <div className={`${styles.emptyContent}`}>
            <h4 className={`${styles.emptyContentTitle}`}>Error loading notifications</h4>
            <p className={`${styles.emptyContentSubtitle}`}>{error}</p>
            <button onClick={fetchNotifications} className={`${styles.emptyButton}`}>
              Try Again
            </button>
          </div>
        </div>
      ) : data.length === 0 ? (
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
            <NotificationListItem
              key={`notification-item-${item.id_booking}`}
              item={item}
              onError={(error) => setError(error)}
              onSuccess={() => handleActionSuccess(item.id_booking)} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Page
