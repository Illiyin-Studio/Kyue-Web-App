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

  useEffect(() => {
    (async () => {
      setError('')
      setLoading(true)

      // Prepare our payload
      const payload = {
        id_partner: session.user.id
      }

      // Let's hit the API
      const { data: result, ok, error } = await callAPI('/partner-homepage/notification', 'POST', payload, true)

      if (ok && result?.length) {
        setData(result as NotificationItem[])
      } else {
        setError(error || 'Unknown error')
      }

      setLoading(false)
    })()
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
      ) : ((error) ? (
        <div className={`${styles.empty}`}>
          <IllustrationDateEmpty className={`svgr-icon ${styles.emptyIllustration}`} />
          <div className={`${styles.emptyContent}`}>
            <h4 className={`${styles.emptyContentTitle}`}>You don't have notifications</h4>
            <p className={`${styles.emptyContentSubtitle}`}>Have fun with the dashboard! Any updates will show up here</p>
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
            <NotificationListItem
              key={`notification-item-${index}`}
              item={item}
              onError={(error) => setError(error)} />
          ))}
        </div>
      )))}
    </div>
  )
}

export default Page