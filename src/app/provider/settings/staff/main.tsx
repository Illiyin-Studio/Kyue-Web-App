'use client'

import React, { useEffect, useState } from 'react'
import styles from './page.module.scss'
import { Session } from 'next-auth'
import { callAPI } from '@/lib/axiosHelper'
import { StaffList } from './types'
import { Button } from 'react-bootstrap'
import Image from 'next/image'
import IconSearch from '@/assets/images/icons/icon-search.svg'
import CaretRight from '@/assets/images/icons/CaretRight.svg'
import defaultProfileImage from '@/assets/images/default-profile.jpg'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

interface Props {
  session: Session
}

const Page = ({ session }: Props) => {
  const router = useRouter()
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

  const fetchStaffList = async () => {
    setError('')
    setLoading(true)

    // Prepare our payload
    const payload = {
      id_partner: session.user.id
    }

    // Let's hit the API
    const { ok, data, error } = await callAPI('/partner-staff/list', 'POST', payload, true)

    if (ok) setData(data?.length ? data as StaffList[] : [])
    else setError(error || 'Unknown error')

    setLoading(false)
  }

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
      })

    setGroupedStaff(newGroupedStaff)
  }, [data, search])

  useEffect(() => {
    fetchStaffList()
  }, [])

  return (
    <div className={`${styles.staffList}`}>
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
        <div className={`${styles.staffListHeader}`}>
          <div className={`${styles.staffListHeaderLeft}`}>
            <h4 className={`${styles.staffListHeaderTitle}`}>Staff List</h4>
            <p className={styles.staffListHeaderSubtitle}>You have no staff.</p>
          </div>
          <div className={`${styles.staffListHeaderRight}`}>
            <Button variant="dark" className={`${styles.staffListHeaderRightButton} ${styles.button}`} onClick={() => router.push('/provider/staff')}>Add New Staff</Button>
          </div>
        </div>
      ) : (!!Object.keys(groupedStaff).length ? (
        <>
          <div className={`${styles.staffListHeader}`}>
            <div className={`${styles.staffListHeaderLeft}`}>
              <h4 className={`${styles.staffListHeaderTitle}`}>Staff List</h4>
              <p className={styles.staffListHeaderSubtitle}>You have {data.length} staff</p>
            </div>
            <div className={`${styles.staffListHeaderRight}`}>
              <Button variant="dark" className={`${styles.staffListHeaderRightButton} ${styles.button}`} onClick={() => router.push('/provider/staff')}>Add New Staff</Button>
            </div>
          </div>
          <div className={`${styles.staffListSearch}`}>
            <IconSearch className={`svgr-icon ${styles.staffListSearchSrc} ${styles.IconSearch}`} />
            <input className={styles.staffListSearchInput} value={search} onChange={(e) => setSearch(e.target.value)} type="text" name="search" placeholder='What are you looking for?' autoComplete="off" />
          </div>
          <div className={`${styles.staffListWrapper}`}>
            {Object.keys(groupedStaff).map((key, index) => !!groupedStaff[key].length && (
              <div key={`grouped-staff-${key}`} className={`${styles.staffListGroups}`}>
                <p className={styles.staffListGroupsTitle}>{key.toUpperCase()}</p>
                {groupedStaff[key].map((staff, staffIndex) => (
                  <Link key={`staff-${key}-${index}-${staffIndex}`} href={'/provider/staff'} type="button" className={`${styles.staffListItem}`}>
                    <Image className={`${styles.staffListItemSrc}`} src={staff.profile_icon || defaultProfileImage} width={300} height={300} placeholder='empty' alt={staff.name} />
                    <div className={`${styles.staffListItemContent}`}>
                      <p className={`${styles.staffListItemTitle}`}>{staff.name}</p>
                      <p className={`${styles.staffListItemSubtitle}`}>{staff.position || ''}</p>
                    </div>
                    <CaretRight className={`svgr-icon ${styles.staffListItemArrow} ${styles.CaretRight}`} />
                  </Link>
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
  )
}

export default Page