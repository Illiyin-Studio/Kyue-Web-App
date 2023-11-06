'use client'

import styles from "../page.module.scss"
import { useEffect, useState } from "react"
import moment from "moment"
import { callAPI } from "@/lib/axiosHelper"
import { Session } from "next-auth"
import IconMastercard from '@/assets/images/icons/IconMastercard.svg'
import Image from "next/image"
import defaultProfileImage from '@/assets/images/default-profile.jpg'

interface Props {
  session: Session
}

interface PopularityData {
  total_service: number,
  partner_service:
  {
    id_partner_service: number,
    name_service: string,
    total_popularity: number,
    percentage: string
  }[]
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

  return (
    <>
      {/* Start of : Recent Transaction */}
      <div className={`${styles.dashboardCard} ${styles.recentTransaction}`}>
        <p className={styles.dashboardCardTitle}>Recent Transaction</p>
        <div className={`${styles.dashboardCardContent} ${styles.recentTransactionWrapper}`}>
          {/* 
            // TODO: Enable this feature once the transaction API is ready
          */}
          <div className={`${styles.loadingState}`}>
            <h6>Oops, no results found.</h6>
            <p>There's no transactions found.</p>
          </div>
          {/* <div className={`${styles.recentTransactionGroup}`}>
            <p className={styles.recentTransactionDateTitle}>Yesterday</p>
            <div className={`${styles.recentTransactionItem}`}>
              <div className={`${styles.recentTransactionItemLeft}`}>
                <div className={`${styles.recentTransactionItemImage}`}>
                  <IconMastercard className={`svgr-icon ${styles.recentTransactionItemImageSrc} ${styles.IconMastercard}`} />
                </div>
                <div className={`${styles.recentTransactionItemContent}`}>
                  <p className={`${styles.recentTransactionItemContentTitle}`}>Card Withdrawal</p>
                  <div className={`${styles.recentTransactionItemContentDateHour}`}>
                    <p className={`${styles.recentTransactionItemContentDateValue}`}>Aug 23, 2023</p>
                    <span className={styles.divider}></span>
                    <p className={`${styles.recentTransactionItemContentHourValue}`}>11.00</p>
                  </div>
                </div>
              </div>
              <div className={`${styles.recentTransactionItemRight}`}>
                <p className={`${styles.recentTransactionItemRightValue}`}>-£45.00</p>
              </div>
            </div>
            <div className={`${styles.recentTransactionItem}`}>
              <div className={`${styles.recentTransactionItemLeft}`}>
                <div className={`${styles.recentTransactionItemImage}`}>
                  <Image className={`${styles.recentTransactionItemImagePhoto}`} src={defaultProfileImage} placeholder='empty' alt='' />
                </div>
                <div className={`${styles.recentTransactionItemContent}`}>
                  <p className={`${styles.recentTransactionItemContentTitle}`}>Jennie Whang</p>
                  <div className={`${styles.recentTransactionItemContentDateHour}`}>
                    <p className={`${styles.recentTransactionItemContentDateValue}`}>Aug 23, 2023</p>
                    <span className={styles.divider}></span>
                    <p className={`${styles.recentTransactionItemContentHourValue}`}>11.00</p>
                  </div>
                </div>
              </div>
              <div className={`${styles.recentTransactionItemRight}`}>
                <p className={`${styles.recentTransactionItemRightValue} ${styles.deposit}`}>+£95.00</p>
              </div>
            </div>
            <div className={`${styles.recentTransactionItem}`}>
              <div className={`${styles.recentTransactionItemLeft}`}>
                <div className={`${styles.recentTransactionItemImage}`}>
                  <Image className={`${styles.recentTransactionItemImagePhoto}`} src={defaultProfileImage} placeholder='empty' alt='' />
                </div>
                <div className={`${styles.recentTransactionItemContent}`}>
                  <p className={`${styles.recentTransactionItemContentTitle}`}>Mandy Pierce</p>
                  <div className={`${styles.recentTransactionItemContentDateHour}`}>
                    <p className={`${styles.recentTransactionItemContentDateValue}`}>Aug 23, 2023</p>
                    <span className={styles.divider}></span>
                    <p className={`${styles.recentTransactionItemContentHourValue}`}>11.00</p>
                  </div>
                </div>
              </div>
              <div className={`${styles.recentTransactionItemRight}`}>
                <p className={`${styles.recentTransactionItemRightValue} ${styles.deposit}`}>+£95.00</p>
              </div>
            </div>
            <div className={`${styles.divider}`}></div>
            <p className={styles.recentTransactionDateTitle}>Apr 17, 2023</p>
            <div className={`${styles.recentTransactionItem}`}>
              <div className={`${styles.recentTransactionItemLeft}`}>
                <div className={`${styles.recentTransactionItemImage}`}>
                  <IconMastercard className={`svgr-icon ${styles.recentTransactionItemImageSrc} ${styles.IconMastercard}`} />
                </div>
                <div className={`${styles.recentTransactionItemContent}`}>
                  <p className={`${styles.recentTransactionItemContentTitle}`}>Card Withdrawal</p>
                  <div className={`${styles.recentTransactionItemContentDateHour}`}>
                    <p className={`${styles.recentTransactionItemContentDateValue}`}>Aug 23, 2023</p>
                    <span className={styles.divider}></span>
                    <p className={`${styles.recentTransactionItemContentHourValue}`}>11.00</p>
                  </div>
                </div>
              </div>
              <div className={`${styles.recentTransactionItemRight}`}>
                <p className={`${styles.recentTransactionItemRightValue}`}>-£45.00</p>
              </div>
            </div>
            <div className={`${styles.recentTransactionItem}`}>
              <div className={`${styles.recentTransactionItemLeft}`}>
                <div className={`${styles.recentTransactionItemImage}`}>
                  <Image className={`${styles.recentTransactionItemImagePhoto}`} src={defaultProfileImage} placeholder='empty' alt='' />
                </div>
                <div className={`${styles.recentTransactionItemContent}`}>
                  <p className={`${styles.recentTransactionItemContentTitle}`}>Jennie Whang</p>
                  <div className={`${styles.recentTransactionItemContentDateHour}`}>
                    <p className={`${styles.recentTransactionItemContentDateValue}`}>Aug 23, 2023</p>
                    <span className={styles.divider}></span>
                    <p className={`${styles.recentTransactionItemContentHourValue}`}>11.00</p>
                  </div>
                </div>
              </div>
              <div className={`${styles.recentTransactionItemRight}`}>
                <p className={`${styles.recentTransactionItemRightValue} ${styles.deposit}`}>+£95.00</p>
              </div>
            </div>
            <div className={`${styles.recentTransactionItem}`}>
              <div className={`${styles.recentTransactionItemLeft}`}>
                <div className={`${styles.recentTransactionItemImage}`}>
                  <Image className={`${styles.recentTransactionItemImagePhoto}`} src={defaultProfileImage} placeholder='empty' alt='' />
                </div>
                <div className={`${styles.recentTransactionItemContent}`}>
                  <p className={`${styles.recentTransactionItemContentTitle}`}>Mandy Pierce</p>
                  <div className={`${styles.recentTransactionItemContentDateHour}`}>
                    <p className={`${styles.recentTransactionItemContentDateValue}`}>Aug 23, 2023</p>
                    <span className={styles.divider}></span>
                    <p className={`${styles.recentTransactionItemContentHourValue}`}>11.00</p>
                  </div>
                </div>
              </div>
              <div className={`${styles.recentTransactionItemRight}`}>
                <p className={`${styles.recentTransactionItemRightValue} ${styles.deposit}`}>+£95.00</p>
              </div>
            </div>
          </div> */}
        </div>
      </div>
      {/* End of : Recent Transaction */}
    </>
  )
}

export default RecentTransactions