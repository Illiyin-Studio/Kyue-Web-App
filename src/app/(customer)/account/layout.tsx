'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter, useSelectedLayoutSegment } from 'next/navigation'
import { Col, Container, Row } from 'react-bootstrap'

import styles from './layout.module.scss'

import InnerLayout from '@/app/(customer)/components/layout'
import IconAccount from '@/assets/images/icons/icon-account.svg'
import IconDate from '@/assets/images/icons/icon-date--white.svg'
import IconSaved from '@/assets/images/icons/icon-saved.svg'
import IconFaq from '@/assets/images/icons/icon-faq.svg'
import IconShield from '@/assets/images/icons/icon-shield.svg'
import IconClose from '@/assets/images/icons/icon-x-mark.svg'
import IconCaretRight from '@/assets/images/icons/icon-caret-right.svg'
import IconImage from '@/assets/images/icons/icon-image.svg'
import ProfilePicture from '@/assets/images/illustration/booking-staff-1.png'
import { signIn, signOut, useSession } from 'next-auth/react'
import { callAPI } from '@/lib/axiosHelper'

interface IProps {
  children: React.ReactNode
}

const Layout = ({ children }: IProps) => {
  const router = useRouter()
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false)
  const [customer, setCustomer] = useState<any>(null)
  const [image, setImage] = useState<any>(null)

  const { data: session, status } = useSession()
  const id_customer = (status === 'authenticated' || session) ? Number(session.user.id) : null

  const [formData, setFormData] = useState({
    id_customer: id_customer,
    profile_icon: ''
  })

  const handleFileChange = async (e: any) => {
    e.preventDefault()
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = () => {
        setImage(reader.result)
        setFormData((prevState) => ({
          ...prevState,
          profile_icon: reader.result !== null ? reader.result.toString() : "",
        }))
      }
      reader.readAsDataURL(file)
    }
  }

  useEffect(() => {
    const fetchProfileIcon = async () => {
      if (formData.profile_icon) {
        const { ok, error } = await callAPI('/customer/change-profile-icon', 'POST', formData, true)
        if (ok) {
          console.log('Success')
          window.location.reload()
        } else {
          console.log(error)
        }
      }
    }
    fetchProfileIcon()
  }, [formData.profile_icon])

  useEffect(() => {
    if (status === 'authenticated') setIsLoggedIn(true)
    else router.replace('/')

    retrieveCustomerData(session?.user.uuid)
  }, [session])

  const retrieveCustomerData = async (uuid: any) => {
    const customerPayload = {
      uuid: uuid,
    }
    const { status, data: result, ok, error } = await callAPI('/customer/show', 'POST', customerPayload, true)

    setCustomer(result)
  }

  const menu: {
    [key: string]: {
      link: string
      label: string
      icon: React.ReactNode
    }
  } = {
    '(settings)': {
      link: '/account',
      label: 'Account Settings',
      icon: <IconAccount className={`svgr-icon ${styles.sidebarItemSrc} ${styles.IconAccount}`} />
    },
    bookings: {
      link: '/account/bookings',
      label: 'My Bookings',
      icon: <IconDate className={`svgr-icon ${styles.sidebarItemSrc} ${styles.IconDate}`} />
    },
    saved: {
      link: '/account/saved',
      label: 'Saved',
      icon: <IconSaved className={`svgr-icon ${styles.sidebarItemSrc} ${styles.IconSaved}`} />
    },
  }

  const segment = useSelectedLayoutSegment() || Object.keys(menu)[0]
  const noLayout = ['messages'].includes(segment)

  return noLayout ? children : (
    <InnerLayout isAdmin={true} isLoggedIn={true} hideFooter={false}>
      <section className={styles.main}>
        <Container className={styles.mainContainer}>
          <Row className={styles.mainRow}>
            <Col xs={12} className={`${styles.mainContentCol} ${styles.mainContentColDashboard}`}>
              {/* -- Start Of : Sidebar  -- */}
              <div className={styles.sidebar}>
                <div className={styles.sidebarProfile}>
                  <div className={styles.sidebarProfileImage}>
                    {customer?.profile_icon != null ? (<Image src={customer?.profile_icon} priority={true} placeholder='empty' alt='Salon One' width={100} height={100} />) :
                      (<div className={styles.sidebarProfileImageHandler}>
                        <span>{customer?.fullname.match(/\b(\w)/g)?.join('') ?? 'A'}</span>
                      </div>)}
                  </div>
                  <div className={styles.sidebarProfileContent}>
                    <p className={styles.sidebarProfileName}>{customer?.fullname}</p>
                    <p className={styles.sidebarProfileEmail}>{customer?.email}</p>
                  </div>
                  <div className={styles.uploadImage}>
                    <label htmlFor="profile_icon">
                      {/* <IconImage /> */}
                      <p>Change Image</p>
                    </label>
                    <input
                      type="file"
                      id="profile_icon"
                      name='profile_icon'
                      accept=".jpg, .jpeg, .png"
                      onChange={handleFileChange}
                      style={{ display: 'none' }}
                    />
                  </div>
                </div>
                <div className={styles.sidebarWrapper}>
                  <div className={styles.sidebarGroup}>
                    <p className={styles.sidebarGroupTitle}>Your Account</p>
                    {Object.keys(menu).map(key => {
                      const isActive = segment === key
                      const { link, label, icon } = menu[key]

                      return (
                        <Link key={`sidebar-menu-${key}`} href={link} className={`${styles.sidebarItem} ${isActive && styles.active}`}>
                          {icon}
                          <p className={styles.sidebarItemName}>{label}</p>
                          <IconCaretRight className={`svgr-icon ${styles.sidebarItemSrc} ${styles.CaretRight}`} />
                        </Link>
                      )
                    })}
                  </div>
                  <div className={styles.sidebarGroup}>
                    {/* <p className={styles.sidebarGroupTitle}>General</p>
                    <Link href='/faq' className={styles.sidebarItem}>
                      <IconFaq className={`svgr-icon ${styles.sidebarItemSrc} ${styles.IconFaq}`} />
                      <p className={styles.sidebarItemName}>FAQ</p>
                      <IconCaretRight className={`svgr-icon ${styles.sidebarItemSrc} ${styles.CaretRight}`} />
                    </Link>
                    <Link href='/terms-of-service' className={styles.sidebarItem}>
                      <IconShield className={`svgr-icon ${styles.sidebarItemSrc} ${styles.IconShield}`} />
                      <p className={styles.sidebarItemName}>Terms of Service</p>
                      <IconCaretRight className={`svgr-icon ${styles.sidebarItemSrc} ${styles.CaretRight}`} />
                    </Link>
                    <Link href='/privacy-policy' className={styles.sidebarItem}>
                      <IconShield className={`svgr-icon ${styles.sidebarItemSrc} ${styles.IconShield}`} />
                      <p className={styles.sidebarItemName}>Privacy Policy</p>
                      <IconCaretRight className={`svgr-icon ${styles.sidebarItemSrc} ${styles.CaretRight}`} />
                    </Link> */}
                    <div onClick={() => { signOut({ redirect: true, callbackUrl: '/signin' }) }} className={styles.sidebarItem}>
                      <IconClose className={`svgr-icon ${styles.sidebarItemSrc} ${styles.IconShield}`} />
                      <p className={styles.sidebarItemName}>Logout</p>
                      <IconCaretRight className={`svgr-icon ${styles.sidebarItemSrc} ${styles.CaretRight}`} />
                    </div>
                  </div>
                </div>
              </div>
              {/* -- End Of : Sidebar  -- */}

              {/* -- Start Of : Main Content  -- */}
              {children}
              {/* -- End Of : Main Content  -- */}
            </Col>
          </Row>
        </Container>
      </section>
    </InnerLayout >
  )
}

export default Layout