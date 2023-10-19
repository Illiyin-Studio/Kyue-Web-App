import styles from "../page.module.scss"
import { useEffect, useState } from "react"
import moment from "moment"
import { callAPI } from "@/lib/axiosHelper"
import { Session } from "next-auth"
import { BookingItem } from "../types"
import Image from "next/image"
import defaultProfileImage from '@/assets/images/default-profile.jpg'

interface Props {
  session: Session
}

const BOOKING_STATUS = ['Unknown Status', 'Need Acc From Partner', 'Accepted ', 'Completed', 'Cancelled']
const BOOKING_STATUS_STYLE = ['unknown', 'pending', 'accepted ', 'completed', 'cancelled']

const BookingActivity = ({ session }: Props) => {
  const [data, setData] = useState<BookingItem[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')

  useEffect(() => {
    (async () => {
      setError('')
      setLoading(true)

      // Prepare our payload
      const payload = {
        id_partner: session.user.id,
        limit: 10
      }

      // Let's hit the API
      const { ok, data, error } = await callAPI('/partner-dashboard/booking', 'POST', payload, true)

      if (ok && data?.length) setData(data as BookingItem[])
      else setError(error || 'Unknown error')

      setLoading(false)
    })()
  }, [])


  return (
    <>
      {/* Start of : Booking Activity */}
      <div className={`${styles.dashboardCard} ${styles.bookingActivity}`}>
        <p className={styles.dashboardCardTitle}>Booking Activity</p>
        <div className={`${styles.dashboardCardContent}`}>
          {loading ? (
            <div className={`${styles.loadingState}`}>
              <h6>Loading booking activity...</h6>
              <p>Please wait while we fetch booking activity, they'll be here shortly.</p>
            </div>
          ) : (error ? (
            <div className={`${styles.loadingState}`}>
              <h6>Oops, we hit a snag!</h6>
              <p>Please try refreshing the page, and we'll have your data back on track soon!</p>
            </div>
          ) : (!data.length ? (
            <div className={`${styles.loadingState}`}>
              <h6>Oops, no results found.</h6>
              <p>There's no booking acitivity found.</p>
            </div>
          ) : (
            <>
              <div className={styles.bookingActivityGroups}>
                {data.map((item, index) => {
                  const colorStyles = [
                    styles.green,
                    styles.orange,
                    styles.babyblue,
                    styles.blue,
                    styles.red,
                  ]

                  const colorStylesIndex = index % colorStyles.length

                  return (
                    <div key={`booking-activity-item-${index}`} className={`${styles.bookingActivityItem} ${colorStyles[colorStylesIndex]}`}>
                      <div className={`${styles.bookingClientWrapper}`}>
                        <div className={`${styles.bookingClient}`}>
                          <Image className={`${styles.bookingClientProfile}`} src={item?.customer?.profile_icon || defaultProfileImage} placeholder='empty' alt={item?.customer?.fullname || 'Anonymous'} />
                          <p className={`${styles.bookingClientName}`} style={{ textTransform: 'capitalize' }}>{item?.customer?.fullname || 'Anonymous'}</p>
                        </div>
                        <div>
                          {!!item?.many_booking_service?.length && item.many_booking_service.map((service: any, serviceIndex: number) => (
                            <div key={`booking-activity-item-service-${index}-${serviceIndex}`} className={`${styles.bookingServices}`}>
                              <p className={`${styles.bookingServicesName}`}>{service?.one_partner_service?.name_service || 'Unknown Service'}</p>
                              <span className={styles.divider}></span>
                              <p className={`${styles.bookingServicesDuration}`}>{service?.range_time || '-'}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className={`${styles.bookingClientStatus}`}>
                        <p className={`${styles.bookingClientStatusLabel} ${styles[BOOKING_STATUS_STYLE[item?.status || 0]]}`}>{BOOKING_STATUS[item?.status || 0]}</p>
                      </div>
                    </div>
                  )
                })}
                {/* <div className={`${styles.bookingActivityItem} ${styles.orange}`}>
                  <div className={`${styles.bookingClientWrapper}`}>
                    <div className={`${styles.bookingClient}`}>
                      <Image className={`${styles.bookingClientProfile}`} src={ProfileBookingSP7} placeholder='empty' alt='' />
                      <p className={`${styles.bookingClientName}`}>Angelia</p>
                    </div>
                    <div className={`${styles.bookingServices}`}>
                      <p className={`${styles.bookingServicesName}`}>Hair Cut</p>
                      <span className={styles.divider}></span>
                      <p className={`${styles.bookingServicesDuration}`}>10.00-11.30</p>
                    </div>
                  </div>
                  <div className={`${styles.bookingClientStatus}`}>
                    <p className={`${styles.bookingClientStatusLabel} ${styles.cancelled}`}>Canceled</p>
                  </div>
                </div>
                <div className={`${styles.bookingActivityItem} ${styles.green}`}>
                  <div className={`${styles.bookingClientWrapper}`}>
                    <div className={`${styles.bookingClient}`}>
                      <Image className={`${styles.bookingClientProfile}`} src={ProfileBookingSP2} placeholder='empty' alt='' />
                      <p className={`${styles.bookingClientName}`}>Amelia</p>
                    </div>
                    <div className={`${styles.bookingServices}`}>
                      <p className={`${styles.bookingServicesName}`}>Hair Cut</p>
                      <span className={styles.divider}></span>
                      <p className={`${styles.bookingServicesDuration}`}>10.00-11.30</p>
                    </div>
                  </div>
                  <div className={`${styles.bookingClientStatus}`}>
                    <p className={`${styles.bookingClientStatusLabel} ${styles.confrimed}`}>Confrimed</p>
                  </div>
                </div>
                <div className={`${styles.bookingActivityItem} ${styles.babyblue}`}>
                  <div className={`${styles.bookingClientWrapper}`}>
                    <div className={`${styles.bookingClient}`}>
                      <Image className={`${styles.bookingClientProfile}`} src={ProfileBookingSP1} placeholder='empty' alt='' />
                      <p className={`${styles.bookingClientName}`}>Anneth Rebecca</p>
                    </div>
                    <div className={`${styles.bookingServices}`}>
                      <p className={`${styles.bookingServicesName}`}>Hair Cut</p>
                      <span className={styles.divider}></span>
                      <p className={`${styles.bookingServicesDuration}`}>10.00-11.30</p>
                    </div>
                  </div>
                  <div className={`${styles.bookingClientStatus}`}>
                    <p className={`${styles.bookingClientStatusLabel} ${styles.confrimed}`}>Confrimed</p>
                  </div>
                </div>
                <div className={`${styles.bookingActivityItem} ${styles.red}`}>
                  <div className={`${styles.bookingClientWrapper}`}>
                    <div className={`${styles.bookingClient}`}>
                      <Image className={`${styles.bookingClientProfile}`} src={ProfileBookingSP7} placeholder='empty' alt='' />
                      <p className={`${styles.bookingClientName}`}>Angelia</p>
                    </div>
                    <div className={`${styles.bookingServices}`}>
                      <p className={`${styles.bookingServicesName}`}>Hair Cut</p>
                      <span className={styles.divider}></span>
                      <p className={`${styles.bookingServicesDuration}`}>10.00-11.30</p>
                    </div>
                  </div>
                  <div className={`${styles.bookingClientStatus}`}>
                    <p className={`${styles.bookingClientStatusLabel} ${styles.confrimed}`}>Confrimed</p>
                  </div>
                </div>
                <div className={`${styles.bookingActivityItem} ${styles.blue}`}>
                  <div className={`${styles.bookingClientWrapper}`}>
                    <div className={`${styles.bookingClient}`}>
                      <Image className={`${styles.bookingClientProfile}`} src={ProfileBookingSP2} placeholder='empty' alt='' />
                      <p className={`${styles.bookingClientName}`}>Amelia</p>
                    </div>
                    <div className={`${styles.bookingServices}`}>
                      <p className={`${styles.bookingServicesName}`}>Hair Cut</p>
                      <span className={styles.divider}></span>
                      <p className={`${styles.bookingServicesDuration}`}>10.00-11.30</p>
                    </div>
                  </div>
                  <div className={`${styles.bookingClientStatus}`}>
                    <p className={`${styles.bookingClientStatusLabel} ${styles.confrimed}`}>Confrimed</p>
                  </div>
                </div>
                <div className={`${styles.bookingActivityItem} ${styles.babyblue}`}>
                  <div className={`${styles.bookingClientWrapper}`}>
                    <div className={`${styles.bookingClient}`}>
                      <Image className={`${styles.bookingClientProfile}`} src={ProfileBookingSP1} placeholder='empty' alt='' />
                      <p className={`${styles.bookingClientName}`}>Anneth Rebecca</p>
                    </div>
                    <div className={`${styles.bookingServices}`}>
                      <p className={`${styles.bookingServicesName}`}>Hair Cut</p>
                      <span className={styles.divider}></span>
                      <p className={`${styles.bookingServicesDuration}`}>10.00-11.30</p>
                    </div>
                  </div>
                  <div className={`${styles.bookingClientStatus}`}>
                    <p className={`${styles.bookingClientStatusLabel} ${styles.confrimed}`}>Confrimed</p>
                  </div>
                </div>
                <div className={`${styles.bookingActivityItem} ${styles.green}`}>
                  <div className={`${styles.bookingClientWrapper}`}>
                    <div className={`${styles.bookingClient}`}>
                      <Image className={`${styles.bookingClientProfile}`} src={ProfileBookingSP2} placeholder='empty' alt='' />
                      <p className={`${styles.bookingClientName}`}>Amelia</p>
                    </div>
                    <div className={`${styles.bookingServices}`}>
                      <p className={`${styles.bookingServicesName}`}>Hair Cut</p>
                      <span className={styles.divider}></span>
                      <p className={`${styles.bookingServicesDuration}`}>10.00-11.30</p>
                    </div>
                  </div>
                  <div className={`${styles.bookingClientStatus}`}>
                    <p className={`${styles.bookingClientStatusLabel} ${styles.confrimed}`}>Confrimed</p>
                  </div>
                </div>
                <div className={`${styles.bookingActivityItem} ${styles.orange}`}>
                  <div className={`${styles.bookingClientWrapper}`}>
                    <div className={`${styles.bookingClient}`}>
                      <Image className={`${styles.bookingClientProfile}`} src={ProfileBookingSP7} placeholder='empty' alt='' />
                      <p className={`${styles.bookingClientName}`}>Angelia</p>
                    </div>
                    <div className={`${styles.bookingServices}`}>
                      <p className={`${styles.bookingServicesName}`}>Hair Cut</p>
                      <span className={styles.divider}></span>
                      <p className={`${styles.bookingServicesDuration}`}>10.00-11.30</p>
                    </div>
                  </div>
                  <div className={`${styles.bookingClientStatus}`}>
                    <p className={`${styles.bookingClientStatusLabel} ${styles.confrimed}`}>Confrimed</p>
                  </div>
                </div> */}
              </div>
            </>
          )))}
        </div>
      </div>
      {/* End of : Booking Activity */}
    </>
  )
}

export default BookingActivity