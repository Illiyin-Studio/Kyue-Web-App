'use client'

import React, { useState } from 'react'
import styles from '../../page.module.scss'
import { NotificationItem } from '../../types'
import { callAPI } from '@/lib/axiosHelper'
import Image from 'next/image'
import defaultProfileImage from '@/assets/images/default-profile.jpg'
import { Button } from 'react-bootstrap'
import moment from 'moment'
import { toast } from 'react-toastify';

interface Props {
  item: NotificationItem
  onError: (error: string) => void
  onSuccess: (action: 'confirm' | 'cancel') => void
  onDelete: () => void
}

const NotificationListItem = ({ item, onError, onSuccess, onDelete }: Props) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [deleteLoading, setDeleteLoading] = useState<boolean>(false);
  const [success, setSuccess] = useState<'confirm' | 'cancel' | null>(null)

  const handleUpdateBookingStatus = async (notificationID: number, id_booking: number, status: 'confirm' | 'cancel') => {
    // Reset the error message
    onError('')

    // Prepare our payload
    const payload = {
      id_booking
    }

    // Enable our loading indicator
    setLoading(true)

    // Let's hit the API
    const { ok, error } = await callAPI('/partner-homepage/' + status, 'POST', payload, true)

    // You just need the 'ok' indicator to detect is it success or not
    if (ok) {
      setSuccess(status)
      toast.error(error || 'Unknown error');
    } else {
      // Set our error state
      onError(error || 'Unknown error')
      toast.error(error || 'Unknown error');
    }

    // Disable our loading indicator
    setLoading(false)
  }

  const handleDeleteNotification = async () => {
    setDeleteLoading(true)
    onError('')

    const payload = {
      id_booking: item.id_booking
    }

    const { ok, error } = await callAPI('/partner-homepage/delete-notification', 'POST', payload, true)

    if (ok) {
      onDelete()
    } else {
      onError(error || 'Failed to delete notification')
      toast.error(error || 'Failed to delete notification');
    }

    setDeleteLoading(false)
  }

  return (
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
        {item?.status === 1 && (
          <Button
            disabled={loading || !!success || deleteLoading}
            onClick={() => handleUpdateBookingStatus(item.notification, item.id_booking, 'confirm')}
            type="button"
            variant="success"
            className={`${styles.notificationsItemBookingActionButton} ${styles.notificationsItemBookingActionAccept}`}
          >
            {loading ? 'Please wait...' : (success ? 'Accepted' : 'Accept')}
          </Button>
        )}
        {item?.status === 0 && (
          <Button
            disabled={loading || !!success || deleteLoading}
            onClick={() => handleUpdateBookingStatus(item.notification, item.id_booking, 'cancel')}
            type="button"
            variant="danger"
            className={`${styles.notificationsItemBookingActionButton} ${styles.notificationsItemBookingActionDecline}`}
          >
            {loading ? 'Please wait...' : (success ? 'Declined' : 'Decline')}
          </Button>
        )}
        {item?.status !== 1 && (
          <Button
            disabled={loading || deleteLoading}
            onClick={handleDeleteNotification}
            type="button"
            variant="danger"
            className={`${styles.notificationsItemBookingActionButton} ${styles.notificationsItemBookingActionDecline}`}
          >
            {deleteLoading ? 'Deleting...' : 'Delete Notification'}
          </Button>
        )}
      </div>
    </div>
  )
}

export default NotificationListItem
