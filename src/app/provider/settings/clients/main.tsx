'use client'

import React, { useEffect, useState } from 'react'
import styles from './page.module.scss'
import { Button } from 'react-bootstrap'
import Image from 'next/image'
import Link from 'next/link'
import CaretRight from '@/assets/images/icons/icon-caret-right.svg'
import IconSearch from '@/assets/images/icons/icon-search.svg'
import { Session } from 'next-auth'
import { useRouter } from 'next/navigation'
import { ClientList } from './types'
import { callAPI } from '@/lib/axiosHelper'
import defaultProfileImage from '@/assets/images/default-profile.jpg'

interface Props {
  session: Session
}

const BOOKING_STATUS = ['Unknown Status', 'Need Acc From Partner', 'Accepted ', 'Completed', 'Cancelled']
const BOOKING_STATUS_STYLE = ['unknown', 'pending', 'accepted ', 'completed', 'cancelled']

const Page = ({ session }: Props) => {
  const router = useRouter()

  const [search, setSearch] = useState<string>('')

  const alphabet = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'];
  const initialGroupedClient: { [key: string]: ClientList[] } = {}
  alphabet.map((letter) => {
    initialGroupedClient[letter.trim().toLowerCase()] = []
  })

  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')
  const [data, setData] = useState<ClientList[]>([])
  const [groupedClient, setGroupedClient] = useState<{ [key: string]: ClientList[] }>(initialGroupedClient)

  const fetchClientList = async () => {
    setError('')
    setLoading(true)

    // Prepare our payload
    const payload = {
      id_partner: session.user.id
    }

    // Let's hit the API
    const { ok, data, error } = await callAPI('/partner-client/list', 'POST', payload, true)

    if (ok) setData(data?.length ? data as ClientList[] : [])
    else setError(error || 'Unknown error')

    setLoading(false)
  }

  useEffect(() => {
    fetchClientList()
  }, [])

  useEffect(() => {
    const newGroupedClient = initialGroupedClient

    data
      .filter(({ fullname, email }) => fullname.toLowerCase().trim().includes(search.toLowerCase().trim()) || email.toLowerCase().trim().includes(search.toLowerCase().trim()))
      .sort(function (a, b) {
        if (a.fullname.trim().toLowerCase() < b.fullname.trim().toLowerCase()) return -1
        if (a.fullname.trim().toLowerCase() > b.fullname.trim().toLowerCase()) return 1
        return 0
      })
      .map((client, index) => {
        const firstLetter = client.fullname.trim().toLowerCase().charAt(0)
        newGroupedClient[firstLetter] = [...newGroupedClient[firstLetter], client]
      })

    setGroupedClient(newGroupedClient)
  }, [data, search])

  return (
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
        <div className={styles.sidebarClientHeader}>
          <div className={styles.sidebarClientHeaderDesc}>
            <h4>Client List</h4>
            <p>You have no client.</p>
          </div>
          <Button variant="dark" className={`${styles.sidebarClientHeader} ${styles.sidebarClientHeaderButton}`} onClick={() => router.push('/provider/client')}>Add New Client</Button>
        </div>
      ) : (!!Object.keys(groupedClient).length ? (
        <>
          <div className={styles.sidebarClientHeader}>
            <div className={styles.sidebarClientHeaderDesc}>
              <h4>Client List</h4>
              <p>You have {data.length} client</p>
            </div>
            <Button variant="dark" className={`${styles.sidebarClientHeader} ${styles.sidebarClientHeaderButton}`} onClick={() => router.push('/provider/client')}>Add New Client</Button>
          </div>
          <div className={styles.sidebarClientSearch}>
            <div className={styles.sidebarClientField}>
              <IconSearch className={`svgr-icon ${styles.sidebarClientFieldIcon}`} width={20} height={20} />
              <input className={styles.sidebarClientInput} value={search} onChange={(e) => setSearch(e.target.value)} type="text" name="search" placeholder='Search client' autoComplete="off" />
            </div>
          </div>
          <div className={styles.sidebarClientWrapper}>
            {Object.keys(groupedClient).map((key, index) => !!groupedClient[key].length && (
              <div key={`grouped-client-${key}`} className={styles.sidebarClientGroup}>
                <p className={styles.sidebarClientGroupTitle}>{key.toUpperCase()}</p>
                {groupedClient[key].map((client, clientIndex) => (
                  <Link key={`client-${key}-${index}-${clientIndex}`} href={'/provider/client'} className={`${styles.sidebarClientItem}`}>
                    <Image src={client.profile_icon || defaultProfileImage} priority={true} placeholder='empty' alt='' width={300} height={300} />
                    <div className={styles.sidebarClientItemWrap}>
                      <p className={styles.sidebarClientItemName}>{client.fullname}</p>
                      <p className={styles.sidebarClientItemMail}>{client.email || ''}</p>
                    </div>
                    <CaretRight className={`svgr-icon ${styles.sidebarClientItemSrc} ${styles.CaretRight}`} />
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className={`${styles.loadingState}`}>
          <h6>Oops, no results found.</h6>
          <p>There's no client data match with your filter.</p>
        </div>
      ))))}
    </div>
  )
}

export default Page