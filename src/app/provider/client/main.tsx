'use client'

import React, { useEffect, useState } from 'react'
import styles from './page.module.scss'
import { Button, Container, Row, Col, Tab, Tabs, Modal } from 'react-bootstrap'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'
import IconDotsThree from '@/assets/images/icons/icon-dots-three.svg'
import IconDotsGray from '@/assets/images/icons/icon-dot-gray.svg'
import IconSearch from '@/assets/images/icons/icon-search.svg'
import CaretRight from '@/assets/images/icons/icon-caret-right.svg'
import Client1 from '@/assets/images/illustration/provider-client-1.png'
import Client1Tes from '@/assets/images/illustration/provider-client-1-tes.png'
import Client2 from '@/assets/images/illustration/provider-client-2.png'
import Client3 from '@/assets/images/illustration/provider-client-3.png'
import Client4 from '@/assets/images/illustration/provider-client-4.png'
import Client5 from '@/assets/images/illustration/provider-client-5.png'
import ClientBooking1 from '@/assets/images/illustration/provider-client-booking-1.png'
import ClientBooking2 from '@/assets/images/illustration/provider-client-booking-2.png'
import ClientBooking3 from '@/assets/images/illustration/provider-client-booking-3.png'
import { Session } from 'next-auth'
import { Staff, StaffList } from './types'
import { callAPI } from '@/lib/axiosHelper'
import defaultProfileImage from '@/assets/images/default-profile.jpg'

interface Props {
  session: Session
}

const Page = ({ session }: Props) => {

  const [search, setSearch] = useState<string>('')

  const alphabet = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'];
  const initialGroupedStaff: { [key: string]: StaffList[] } = {}
  alphabet.map((letter) => {
    initialGroupedStaff[letter.trim().toLowerCase()] = []
  })

  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')
  const [data, setData] = useState<StaffList[]>([])
  const [groupedStaff, setGroupedStaff] = useState<{ [key: string]: StaffList[] }>(initialGroupedStaff)

  const [loadingSelectedStaff, setLoadingSelectedStaff] = useState<boolean>(true)
  const [errorSelectedStaff, setErrorSelectedStaff] = useState<string>('')
  const [selectedStaff, setSelectedStaff] = useState<StaffList | null>(null)
  const [selectedStaffData, setSelectedStaffData] = useState<Staff | null>()

  const fetchStaffList = async () => {
    setError('')
    setLoading(true)

    // Prepare our payload
    const payload = {
      id_partner: session.user.id
    }

    // Let's hit the API
    const { ok, data, error } = await callAPI('/partner-staff/list', 'POST', payload, true)

    if (ok && data?.length) setData(data as StaffList[])
    else setError(error || 'Unknown error')

    setLoading(false)
  }

  useEffect(() => {
    fetchStaffList()
  }, [])

  useEffect(() => {
    if (!selectedStaff) return
    (async () => {
      setLoadingSelectedStaff(true)
      setErrorSelectedStaff('')

      // Prepare our payload
      const payload = {
        id_staff: selectedStaff.id_staff
      }

      // Let's hit the API
      const { ok, data, error } = await callAPI('/partner-staff/details', 'POST', payload, true)

      if (ok && data) setSelectedStaffData(data as Staff)
      else setErrorSelectedStaff(error || 'Unknown error')

      setLoadingSelectedStaff(false)
    })()
  }, [selectedStaff])

  useEffect(() => {
    const newGroupedStaff = initialGroupedStaff

    data
      .filter(({ name, position }) => name.toLowerCase().trim().includes(search.toLowerCase().trim()) || position.toLowerCase().trim().includes(search.toLowerCase().trim()))
      .sort(function (a, b) {
        if (a.name.trim().toLowerCase() < b.name.trim().toLowerCase()) return -1
        if (a.name.trim().toLowerCase() > b.name.trim().toLowerCase()) return 1
        return 0
      })
      .map((staff, index) => {
        const firstLetter = staff.name.trim().toLowerCase().charAt(0)
        newGroupedStaff[firstLetter] = [...newGroupedStaff[firstLetter], staff]

        if (selectedStaff) {
          const updatedData = data.find(({ id_staff }) => id_staff === selectedStaff.id_staff)
          setSelectedStaff(updatedData || null)
        } else {
          if (index === 0) setSelectedStaff(staff)
        }
      })

    setGroupedStaff(newGroupedStaff)
  }, [data, search])


  return (
    <div className={styles.mainClient}>
      {/* -- Start Of : Section Sidebar Login  -- */}
      <div className={styles.sidebarClient}>
        {loading ? (
          <div className={`${styles.loadingState}`}>
            <h6>Loading the data...</h6>
            <p>Please wait while we fetch the data, they'll be here shortly.</p>
          </div>
        ) : (error ? (
          <div className={`${styles.loadingState}`}>
            <h6>Oops, we hit a snag!</h6>
            <p>Please try refreshing the page, and we'll have your data back on track soon!</p>
          </div>
        ) : (!data.length ? (
          <div className={`${styles.loadingState}`}>
            <h6>Oops, no results found.</h6>
            <p>There's no staff data found.</p>
          </div>
        ) : (!!Object.keys(groupedStaff).length ? (
          <>
            <div className={styles.sidebarClientHeader}>
              <div className={styles.sidebarClientHeaderDesc}>
                <h4>Client List</h4>
                <p>You have {data.length} client</p>
              </div>
              <Button variant="dark" className={`${styles.sidebarClientHeader} ${styles.sidebarClientHeaderButton}`}>Add New Client</Button>
            </div>
            <div className={styles.sidebarClientSearch}>
              <div className={styles.sidebarClientField}>
                <IconSearch className={`svgr-icon ${styles.sidebarClientFieldIcon}`} width={20} height={20} />
                <input className={styles.sidebarClientInput} type="text" placeholder="Search Staff" />
              </div>
            </div>
            <div className={styles.sidebarClientWrapper}>
              {Object.keys(groupedStaff).map((key, index) => !!groupedStaff[key].length && (
                <div key={`grouped-client-${key}`} className={styles.sidebarClientGroup}>
                  <p className={styles.sidebarClientGroupTitle}>{key.toUpperCase()}</p>
                  {groupedStaff[key].map((staff, staffIndex) => (
                    <Button key={`client-${key}-${index}-${staffIndex}`} onClick={() => !loadingSelectedStaff && setSelectedStaff(staff)} type='button' variant='' className={`${styles.sidebarClientItem} ${styles.active}`}>
                      <Image src={staff.profile_icon || defaultProfileImage} priority={true} placeholder='empty' alt='' width={300} height={300} />
                      <div className={styles.sidebarClientItemWrap}>
                        <p className={styles.sidebarClientItemName}>{staff.name}</p>
                        <p className={styles.sidebarClientItemMail}>{staff.position || ''}</p>
                      </div>
                      <CaretRight className={`svgr-icon ${styles.sidebarClientItemSrc} ${styles.CaretRight}`} />
                    </Button>
                  ))}
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className={`${styles.loadingState}`}>
            <h6>Oops, no results found.</h6>
            <p>There's no staff data match with your filter.</p>
          </div>
        ))))}
      </div>
      {/* -- End Of : Section Sidebar Login  -- */}
      <div className={styles.mainClientContent}>
        <div className={styles.mainClientContentHeader}>
          <div className={styles.mainClientContentHeaderDesc}>
            <div className={styles.mainClientContentHeaderImage}>
              <Image src={Client1Tes} priority={true} placeholder='empty' alt='' width={100} height={100} />
            </div>
            <h4>Jennie Whang</h4>
          </div>
          <Link href={'#'}>
            <IconDotsThree className={`svgr-icon ${styles.mainClientContentHeaderIcon} ${styles.DotsThree}`} />
          </Link>
        </div>
        <div className={styles.mainClientContentSeparator}></div>
        <div className={styles.mainClientInfo}>
          <p className={styles.mainClientInfoHeader}>Client Info</p>
          <div className={styles.mainClientInfoItem}>
            <p className={`${styles.mainClientInfoItem} ${styles.Desc}`}>Phone Number</p>
            <p className={`${styles.mainClientInfoItem} ${styles.Value}`}>+40 123 021 120</p>
          </div>
          <div className={styles.mainClientInfoItem}>
            <p className={`${styles.mainClientInfoItem} ${styles.Desc}`}>Email Address</p>
            <p className={`${styles.mainClientInfoItem} ${styles.Value}`}>anneth@gmail.com</p>
          </div>
          <div className={styles.mainClientInfoItem}>
            <p className={`${styles.mainClientInfoItem} ${styles.Desc}`}>Age</p>
            <div className={`${styles.mainClientInfoItem} ${styles.ageValue}`}>
              <p>August 18, 1998</p>
              <IconDotsGray width={4} height={4} />
              <p>24th</p>
            </div>
          </div>
        </div>
        <div className={styles.mainClientPurchases}>
          <div className={styles.mainClientPurchasesHeader}>
            <p className={styles.mainClientPurchasesInfoHeader}>Purchases History</p>
            <Link className={styles.mainClientPurchasesLinkHeader} href={'#'}>View All</Link>
          </div>
          <div className={styles.mainClientPurchasesItem}>
            <div className={styles.mainClientPurchasesItemDesc}>
              <p className={`${styles.mainClientPurchasesItemInfo}`}>Hair Cut</p>
              <p className={`${styles.mainClientPurchasesItemTime}`}>1h 30m</p>
            </div>
            <p className={`${styles.mainClientPurchasesItemPrice}`}>£40</p>
          </div>
          <div className={styles.mainClientPurchasesItem}>
            <div className={styles.mainClientPurchasesItemDesc}>
              <p className={`${styles.mainClientPurchasesItemInfo}`}>Blow Dry</p>
              <p className={`${styles.mainClientPurchasesItemTime}`}>1h 30m</p>
            </div>
            <p className={`${styles.mainClientPurchasesItemPrice}`}>£40</p>
          </div>
        </div>
        <div className={styles.mainClientBookings}>
          <div className={styles.mainClientBookingsHeader}>
            <p className={styles.mainClientBookingsInfoHeader}>List Of Bookings</p>
            <Link className={styles.mainClientBookingsLinkHeader} href={'#'}>View All</Link>
          </div>
          <div className={styles.mainClientBookingsItem}>
            <div className={styles.mainClientBookingsItemWrap}>
              <div className={styles.mainClientBookingsItemCustomer}>
                <Image src={ClientBooking1} priority={true} placeholder='empty' alt='' width={21} height={27} />
                <p className={`${styles.mainClientBookingsItemCustomer} ${styles.Name}`}>Jane Rebecca</p>
              </div>
              <div className={styles.mainClientBookingsItemDesc}>
                <p className={`${styles.mainClientBookingsItemInfo}`}>Hair Cut</p>
                <IconDotsGray width={4} heigth={4} />
                <p className={`${styles.mainClientBookingsItemTime}`}>1h 30m</p>
              </div>
            </div>
            <p className={`${styles.mainClientBookingsItemLabel} ${styles.Confirmed}`}>Confirmed</p>
          </div>
          <div className={styles.mainClientBookingsItem}>
            <div className={styles.mainClientBookingsItemWrap}>
              <div className={styles.mainClientBookingsItemCustomer}>
                <div className={styles.mainClientBookingsItemCustomerImage}>
                  <Image src={ClientBooking2} priority={true} placeholder='empty' alt='' width={35} height={22} />
                </div>
                <p className={`${styles.mainClientBookingsItemCustomer} ${styles.Name}`}>Cristofer Vetrovs</p>
              </div>
              <div className={styles.mainClientBookingsItemDesc}>
                <p className={`${styles.mainClientBookingsItemInfo}`}>Hair Cut</p>
                <IconDotsGray width={4} heigth={4} />
                <p className={`${styles.mainClientBookingsItemTime}`}>1h 30m</p>
              </div>
            </div>
            <p className={`${styles.mainClientBookingsItemLabel} ${styles.Canceled}`}>Canceled</p>
          </div>
          <div className={styles.mainClientBookingsItem}>
            <div className={styles.mainClientBookingsItemWrap}>
              <div className={styles.mainClientBookingsItemCustomer}>
                <div className={styles.mainClientBookingsItemCustomerImage}>
                  <Image src={ClientBooking3} priority={true} placeholder='empty' alt='' width={26} height={40} />
                </div>
                <p className={`${styles.mainClientBookingsItemCustomer} ${styles.Name}`}>Chuck Demeritt</p>
              </div>
              <div className={styles.mainClientBookingsItemDesc}>
                <p className={`${styles.mainClientBookingsItemInfo}`}>Hair Cut</p>
                <IconDotsGray width={4} heigth={4} />
                <p className={`${styles.mainClientBookingsItemTime}`}>1h 30m</p>
              </div>

            </div>
            <p className={`${styles.mainClientBookingsItemLabel} ${styles.Confirmed}`}>Confirmed</p>
          </div>
          <div className={styles.mainClientBookingsItem}>
            <div className={styles.mainClientBookingsItemWrap}>
              <div className={styles.mainClientBookingsItemCustomer}>
                <Image src={ClientBooking1} priority={true} placeholder='empty' alt='' width={21} height={27} />
                <p className={`${styles.mainClientBookingsItemCustomer} ${styles.Name}`}>Coy Frappier</p>
              </div>
              <div className={styles.mainClientBookingsItemDesc}>
                <p className={`${styles.mainClientBookingsItemInfo}`}>Hair Cut</p>
                <IconDotsGray width={4} heigth={4} />
                <p className={`${styles.mainClientBookingsItemTime}`}>1h 30m</p>
              </div>
            </div>
            <p className={`${styles.mainClientBookingsItemLabel} ${styles.Confirmed}`}>Confirmed</p>
          </div>
        </div>
      </div>
    </div >
  )
}

export default Page