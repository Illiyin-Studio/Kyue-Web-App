'use client'

import React, { useEffect, useState } from "react"
import styles from './page.module.scss'
import IllustrationDateEmpty from '@/assets/images/icons/IllustrationDateEmpty.svg'
import { Session } from "next-auth"
import { NotificationItem } from "./types"
import { callAPI } from "@/lib/axiosHelper"
import NotificationListItem from "./components/item"
import { Button } from "react-bootstrap"
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

interface Props {
  session: Session
}

const Page = ({ session }: Props) => {
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [data, setData] = useState<NotificationItem[]>([]);
  const [deleteAllLoading, setDeleteAllLoading] = useState<boolean>(false);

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

  const handleActionSuccess = (id_booking: number, action: 'confirm' | 'cancel') => {
    setData(prevData => {
      if (action === 'cancel') {
        return prevData.filter(item => item.id_booking !== id_booking);
      } else {
        return prevData.map(item => {
          if (item.id_booking === id_booking) {
            return { ...item, status: 2 };
          }
          return item;
        });
      }
    });

    // Show success toast
    if (action === 'confirm') {
      toast.success('Booking accepted successfully!');
    } else {
      toast.success('Booking declined successfully!');
    }
  }

  const handleDeleteNotification = async (id_booking: number) => {
    const payload = {
      id_booking
    }

    const { ok, error } = await callAPI('/partner-homepage/delete-notification', 'POST', payload, true)

    if (ok) {
      // Remove item from data array
      setData(prevData => prevData.filter(item => item.id_booking !== id_booking))
      toast.success('Notification deleted successfully!');
    } else {
      setError(error || 'Failed to delete notification')
      toast.error(error || 'Failed to delete notification');
    }
  }

  const handleDeleteAllNotifications = async () => {
    setDeleteAllLoading(true)
    setError('')

    // Filter only notifications that can be deleted (status !== 1)
    const deletableNotifications = data.filter(item => item.status !== 1)

    if (deletableNotifications.length === 0) {
      setError('No notifications available to delete')
      setDeleteAllLoading(false)
      return
    }

    // Get array of booking IDs that can be deleted
    const deletableBookingIds = deletableNotifications.map(item => item.id_booking)

    const payload = {
      id_partner: session.user.id,
      booking_ids: deletableBookingIds
    }

    const { ok, error } = await callAPI('/partner-homepage/delete-all-notifications', 'POST', payload, true)

    if (ok) {
      setData([])
      setData(prevData => prevData.filter(item => !deletableBookingIds.includes(item.id_booking)))
      toast.success(`${deletableNotifications.length} notifications deleted successfully!`);
    } else {
      setError(error || 'Failed to delete all notifications')
      toast.error(error || 'Failed to delete all notifications');
    }

    setDeleteAllLoading(false)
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
          {/* Delete All Button */}
          <div className={`${styles.notificationsHeader}`}>
            <Button
              disabled={deleteAllLoading || data.filter(item => item.status !== 1).length === 0}
              onClick={handleDeleteAllNotifications}
              type="button"
              variant="outline-danger"
              className={`${styles.deleteAllButton}`}
            >
              {deleteAllLoading ? 'Deleting...' : 'Delete All Notifications'}
            </Button>
          </div>

          {data.map((item, index) => (
            <NotificationListItem
              key={`notification-item-${item.id_booking}`}
              item={item}
              onError={(error) => setError(error)}
              onSuccess={(action) => handleActionSuccess(item.id_booking, action)}
              onDelete={() => handleDeleteNotification(item.id_booking)} />
          ))}
        </div>
      )}
      <ToastContainer
          position="bottom-right"
          autoClose={2000}
          hideProgressBar={true}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
    </div>
  )
}

export default Page
