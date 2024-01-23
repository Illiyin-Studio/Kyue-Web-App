'use client'

import styles from "../page.module.scss"
import { Fragment, useEffect, useState } from "react"
import moment from "moment"
import { callAPI } from "@/lib/axiosHelper"
import { Session } from "next-auth"
import IconMastercard from '@/assets/images/icons/IconMastercard.svg'
import Image from "next/image"
import defaultProfileImage from '@/assets/images/default-profile.jpg'
import { euroFormatter } from "@/lib/currencyHelper"

interface Props {
  session: Session
}

interface TransactionData {
  id_transaction_history: number
  transaction_type: number
  id_partner: number
  id_booking: number
  amount: number
  profit: number
  created_at: string
  formatted_datetime: string
  total_amount: number
  booking: {
    id_booking: number
    id_customer: number
    datetime: string
    total_payment: number
    customer: {
      id_customer: number
      fullname: string
      email: string
      phone: string
      birth: string
      profile_icon: string
    }
  }
}

interface PeriodOption {
  label: string
  startDate: Date
  endDate: Date
}

interface PaymentOption {
  key: string
  label: string
}

const RecentTransactions = ({ session }: Props) => {
  const [data, setData] = useState<TransactionData[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')

  useEffect(() => {
    (async () => {
      setError('')
      setLoading(true)

      // Prepare our payload
      const payload = {
        id_partner: session.user.id
      }

      // Let's hit the API
      const { ok, data, error } = await callAPI('/partner-dashboard/recent-transaction', 'POST', payload, true)

      if (ok && data) setData(data)
      else setError(error || 'Unknown error')

      setLoading(false)
    })()
  }, [])

  return (
    <>
      {/* Start of : Recent Transaction */}
      <div className={`${styles.dashboardCard} ${styles.recentTransaction}`}>
        <p className={styles.dashboardCardTitle}>Recent Transactions</p>
        <div className={`${styles.dashboardCardContent} ${styles.recentTransactionWrapper}`}>
          {loading ? (
            <div className={`${styles.loadingState}`}>
              <h6>Loading recent transactions...</h6>
              <p>Please wait while we fetch your current transactions, they'll be here shortly.</p>
            </div>
          ) : (error ? (
            <div className={`${styles.loadingState}`}>
              <h6>Oops, we hit a snag!</h6>
              <p>Please try refreshing the page, and we'll have your data back on track soon!</p>
            </div>
          ) : (!data.length ? (
            <div className={`${styles.loadingState}`}>
              <h6>Oops, no results found.</h6>
              <p>There's no transaction found.</p>
            </div>
          ) : (
            <div className={`${styles.recentTransactionGroup}`}>
              {data
                .filter((value, index, array) => array.findIndex(({ formatted_datetime }) => formatted_datetime === value.formatted_datetime) === index)
                .map(({ formatted_datetime }, index) => (
                  <Fragment key={`transaction-group-${formatted_datetime}`}>
                    {index > 0 && (
                      <div className={`${styles.divider}`}></div>
                    )}

                    <p className={styles.recentTransactionDateTitle}>{moment(formatted_datetime).format('MMM D, YYYY')}</p>

                    {data.filter((item) => item.formatted_datetime === formatted_datetime).map(({ created_at, transaction_type, booking, total_amount }, index) => (
                      <div key={`transaction-${formatted_datetime}-${index}`} className={`${styles.recentTransactionItem}`}>
                        <div className={`${styles.recentTransactionItemLeft}`}>
                          <div className={`${styles.recentTransactionItemImage}`}>
                            {transaction_type === 1 ? (
                              <Image className={`${styles.recentTransactionItemImagePhoto}`} src={booking?.customer?.profile_icon || defaultProfileImage} placeholder='empty' alt={booking?.customer?.fullname} width={100} height={100} />
                            ) : (
                              <IconMastercard className={`svgr-icon ${styles.recentTransactionItemImageSrc} ${styles.IconMastercard}`} />
                            )}
                          </div>
                          <div className={`${styles.recentTransactionItemContent}`}>
                            <p className={`${styles.recentTransactionItemContentTitle}`} style={{ textTransform: 'capitalize' }}>{transaction_type === 1 ? (booking?.customer?.fullname || 'Unknown Customer') : 'Card Withdrawal'}</p>
                            <div className={`${styles.recentTransactionItemContentDateHour}`}>
                              <p className={`${styles.recentTransactionItemContentDateValue}`}>{moment(created_at).format('MMM D, YYYY')}</p>
                              <span className={styles.divider}></span>
                              <p className={`${styles.recentTransactionItemContentHourValue}`}>{moment(created_at).format('HH:mm')}</p>
                            </div>
                          </div>
                        </div>
                        <div className={`${styles.recentTransactionItemRight}`}>
                          <p className={`${styles.recentTransactionItemRightValue} ${transaction_type === 1 || transaction_type === 3 ? styles.deposit : ''}`}>
                            {transaction_type === 1 || transaction_type === 3
                              ? `+£${euroFormatter(total_amount)}`
                              : `-£${euroFormatter(total_amount)}`}
                          </p>
                        </div>
                      </div>
                    ))}
                  </Fragment>
                ))}
            </div>
          )
          ))}
        </div>
      </div>
      {/* End of : Recent Transaction */}
    </>
  )
}

export default RecentTransactions