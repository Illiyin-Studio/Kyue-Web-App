'use client'

import React, { useEffect, useState, useRef } from "react"
import InnerLayout from '../components/layout'
import { Button, Container, Row, Col, Form, InputGroup } from 'react-bootstrap'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from "next/router"
import { useSession } from "next-auth/react"
import useFetch from "@/hooks/useFetch"

import styles from './page.module.scss'
import IconRows from '@/assets/images/icons/icon-rows.svg'
import IconArrowRight from '@/assets/images/icons/icon-arrow-right.svg'
import IconFilter from '@/assets/images/icons/icon-filter.svg'
import IconMapTrifold from '@/assets/images/icons/MapTrifold.svg'
import IconStar from '@/assets/images/icons/icon-star.svg'
import IconMapPin from '@/assets/images/icons/icon-map-pin-v2.svg'
import salonOne from '@/assets/images/illustration/salon-1.png'
import salonFour from '@/assets/images/illustration/salon-4.png'
import salonFive from '@/assets/images/illustration/salon-5.png'
import salonSix from '@/assets/images/illustration/salon-6.png'
import venueOne from '@/assets/images/illustration/venue-1.png'
import venueTwo from '@/assets/images/illustration/venue-2.png'
import venueThird from '@/assets/images/illustration/venue-3.png'
import { callAPI } from "@/lib/axiosHelper"

interface Props {
  data: any
}

const Page = () => {

  const [salonData, setSalonData] = useState<any>(null)
  const [salonLoading, setSalonLoading] = useState<boolean>(false)

  const [location, setLocation] = useState<any>(null)

  useEffect(() => {
    let getLocationStorage: any = localStorage.getItem('location')
    let locationStorage = JSON.parse(getLocationStorage)
    console.log('Location Storage', locationStorage);

    locationStorage && setLocation(locationStorage)
  }, [])

  const payload = {
    lat: location?.latitude,
    lng: location?.longitude,
    // id_category: id_customer,
  }

  useEffect(() => {
    const fetchSalonData = async () => {
      const { status, data: result, ok, error } = await callAPI('/customer/store', 'POST', payload)
    }

    fetchSalonData()
  })

  return (
    <InnerLayout isAdmin={true} isLoggedIn={false} hideFooter={true}>
      {/* -- Start Of : Section Main  -- */}
      <section className={styles.main}>
        <Container className={styles.mainContainer}>
          <Row className={styles.mainRow}>
            <Col xs={12} className={styles.mainContentCol}>
              <div className={`${styles.salons} ${styles.listView}`}>
                <div className={`${styles.salonsMain} ${styles.listView}`}>
                  {data.map((partner: any, index: number) => (
                    <div key={index} className={styles.salonsItem}>
                      {/* {partner.profile_icon
                        ? < Image className={styles.salonsItemThumbnails} src={partner.profile_icon} priority={true} alt='' width={150} height={150} />
                        : < Image className={styles.salonsItemThumbnails} src={salonFive} priority={true} alt='' width={150} height={150} />
                      } */}
                      <Image className={styles.salonsItemThumbnails} src={partner.profile_icon ?? salonFive} priority={true} alt='' width={150} height={150} />

                      <div className={styles.salonsItemWrapper}>
                        <div className={styles.salonsItemContent}>
                          <h4><Link href={`/salon/${partner.uuid}`}>{partner.company_name}</Link></h4>
                          <p>{partner.address}, {partner.country}</p>
                        </div>
                        <div className={styles.salonsItemRatingLocation}>
                          <div className={styles.salonsItemRating}>
                            <IconStar className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStar}`} />
                            <p>{partner.star_rating}</p>
                          </div>
                          <span></span>
                          <div className={styles.salonsItemLocation}>
                            <IconMapPin className={`svgr-icon ${styles.itemIconSrc} ${styles.IconMapPin}`} />
                            {/* <p>{partner.distance.toFixed(2)} miles</p> */}
                          </div>
                        </div>
                        <Link href={`/salon/${partner.uuid}`} className={styles.salonsItemLinks}>
                          View Details
                          <svg width={20} height={20} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path className={styles.salonsItemPathIcon} d="M3.125 10H16.875" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            <path className={styles.salonsItemPathIcon} d="M11.25 4.375L16.875 10L11.25 15.625" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                  ))
                  }
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
      {/* -- End Of : Section Main  -- */}
    </InnerLayout>
  )
}

export default Page