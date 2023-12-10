'use client'

import React, { useState, useEffect, useRef, MouseEventHandler, Fragment } from "react"
import { Button, Container, Row, Col, Tab, Tabs, Nav, Modal, Dropdown, DropdownButton, Form, InputGroup } from 'react-bootstrap'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'

import styles from './page.module.scss'
import IconSearch from '@/assets/images/icons/icon-search.svg'
import DotsThreeOutline from '@/assets/images/icons/DotsThreeOutline.svg'
import CaretRight from '@/assets/images/icons/CaretRight.svg'
import CaretDown from '@/assets/images/icons/CaretDown.svg'
import ProfileBookingSP1Big from '@/assets/images/illustration/provider-staff-1.png'
import ProfileBookingSP1 from '@/assets/images/illustration/profile-booking-service-provider-1.png'
import ProfileBookingSP2 from '@/assets/images/illustration/profile-booking-service-provider-2.png'
import ProfileBookingSP3 from '@/assets/images/illustration/profile-booking-service-provider-3.png'
import ProfileBookingSP4 from '@/assets/images/illustration/profile-booking-service-provider-4.png'
import ProfileBookingSP5 from '@/assets/images/illustration/profile-booking-service-provider-5.png'
import ProfileBookingSP6 from '@/assets/images/illustration/profile-booking-service-provider-6.png'
import ProfileBookingSP7 from '@/assets/images/illustration/profile-booking-service-provider-7.png'
import Salon2 from '@/assets/images/illustration/salon-2.png'
import Salon3 from '@/assets/images/illustration/salon-3.png'
import Salon4 from '@/assets/images/illustration/salon-4.png'
import Salon5 from '@/assets/images/illustration/salon-5.png'
import bookingReviewOne from '@/assets/images/illustration/booking-review-1.png'
import bookingReviewTwo from '@/assets/images/illustration/booking-review-2.png'
import bookingReviewThree from '@/assets/images/illustration/booking-review-3.png'
import IconStar from '@/assets/images/icons/icon-star.svg'
import IconXMark from '@/assets/images/icons/icon-x-mark.svg'
import UserPlus from '@/assets/images/icons/UserPlus.svg'
import Camera from '@/assets/images/icons/Camera.svg'
import IconCheck from '@/assets/images/icons/IconCheck.svg'
import IconPlus from '@/assets/images/icons/icon-plus.svg'
import Pencil from '@/assets/images/icons/Pencil.svg'

import IconHaircut from '@/assets/images/icons/IconHaircut.svg'
import IconNails from '@/assets/images/icons/IconNails.svg'
import IconWaxing from '@/assets/images/icons/IconWaxing.svg'
import { Session } from "next-auth"
import { CategoryListItem } from "./types"
import { callAPI } from "@/lib/axiosHelper"
import LoadingState from "../../components/loading"
import defaultProfileImage from '@/assets/images/default-profile.jpg'


interface Props {
  session: Session
}

const Page = ({ session }: Props) => {
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')
  const [data, setData] = useState<CategoryListItem[]>([])

  const getData = async () => {
    setError('')
    setLoading(true)

    const { ok, data, error } = await callAPI('/partner-service/list', 'POST', { id_partner: session.user.id }, true)

    if (ok) {
      setData(data)
    } else {
      setError(error || 'Unkown error')
    }

    setLoading(false)
  }

  useEffect(() => {
    getData()
  }, [])


  return (
    <div className={styles.serviceSettingWrapper}>
      <div className={`${styles.mainWrapper} ${styles.service}`}>
        {loading ? (
          <LoadingState
            style={{ alignItems: 'flex-start', textAlign: 'left', margin: 0, padding: 0 }}
          />
        ) : (error ? (
          <LoadingState
            title="Oops, we hit a snag!"
            description="Please try refreshing the page, and we'll have your data back on track soon!"
            style={{ alignItems: 'flex-start', textAlign: 'left', margin: 0, padding: 0 }}
          />
        ) : (!data.length ? (
          <div className={`${styles.serviceHeader}`}>
            <div className={`${styles.serviceHeaderLeft}`}>
              <p className={styles.serviceHeaderTitle}>Your Services</p>
              <p className={styles.serviceHeaderSubitle}>You have no Services Category</p>
            </div>
          </div>
        ) : (
          <>
            <div className={`${styles.serviceHeader}`}>
              <div className={`${styles.serviceHeaderLeft}`}>
                <p className={styles.serviceHeaderTitle}>Your Services</p>
                <p className={styles.serviceHeaderSubitle}>You have {data.length} Services Category</p>
              </div>
            </div>
            <div className={`${styles.serviceWrapper}`}>
              {data.map(({ id_partner_category, color, categories: { id_category, category, icon }, partner_services }, index) => (
                <div key={`category-card-${index}`} className={`${styles.serviceCard}`}>
                  <div className={`${styles.serviceCardHeader}`}>
                    <div className={`${styles.serviceCardHeaderBG}`} style={color ? { backgroundColor: (!color.includes('#') ? '#' : '') + color } : {}} />
                    <div className={styles.serviceCardHeaderTitle}>
                      {!!icon && (
                        <Image className={`${styles.serviceCardHeaderIcon}`} src={icon} placeholder='empty' alt={category} width={24} height={24} />
                      )}
                      {category || '-'}
                    </div>
                  </div>
                  <div className={`${styles.serviceCardGroup}`}>
                    {!!partner_services?.length ? partner_services.map((service, serviceIndex) => (
                      <Fragment key={`category-service-${index}-${serviceIndex}`}>
                        {serviceIndex !== 0 && (
                          <div className={`${styles.divider}`} />
                        )}
                        <div className={`${styles.serviceCardItem}`}>
                          <div className={`${styles.serviceCardItemContent}`}>
                            <p className={styles.serviceCardItemName}>{service.name_service || '-'}</p>
                            <div className={`${styles.serviceCardItemPriceAndStaff}`}>
                              <p className={styles.serviceCardItemPrice}>£{service.price.toFixed(2) || 0}</p>
                              {!!service.staff?.length && (
                                <>
                                  <span className={styles.divider}></span>
                                  <div className={styles.serviceCardItemStaff}>
                                    {service.staff.map(({ name, profile_icon }, staffIndex) => staffIndex < 3 && (
                                      <Image key={`category-service-staff-${index}-${serviceIndex}-${staffIndex}`} className={`${styles.serviceCardItemStaffImage}`} src={profile_icon || defaultProfileImage} placeholder='empty' title={name || ''} alt={name || ''} width={20} height={20} />
                                    ))}
                                    {service.staff.length > 3 && (
                                      <p className={styles.serviceCardItemStaffMore}>+{service.staff.length - 3}</p>
                                    )}
                                  </div>
                                </>
                              )}
                            </div>
                          </div>
                          <Link href={'/provider/services'} className={`${styles.serviceCardItemEdit}`} style={{ cursor: 'pointer' }}>
                            <Pencil className={`svgr-icon ${styles.serviceCardItemEditIcon} ${styles.Pencil}`} />
                          </Link>
                        </div>
                      </Fragment>
                    )) : (
                      <div className={`${styles.serviceCardItem}`} style={{ justifyContent: 'center' }}>
                        <div className={`${styles.serviceCardItemContent}`}>
                          <p className={styles.serviceCardItemName} style={{ textAlign: 'center' }}>There's no service available for this category.</p>
                        </div>
                      </div>
                    )}
                  </div>
                  <Link href={'/provider/services'} className={styles.serviceCardAddService}>+ Add Service</Link>
                </div>
              ))}
            </div>
          </>
        )))}
      </div>
    </div>
  )
}

export default Page