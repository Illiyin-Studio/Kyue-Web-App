'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

import styles from './layout.module.scss'

import ProfilePicture from '@/assets/images/illustration/booking-staff-1.png'
import IconChat from '@/assets/images/icons/IconChat.svg'
import IconBell from '@/assets/images/icons/IconBell.svg'
import IconWallet from '@/assets/images/icons/IconWallet.svg'
import IconWalletOutline from '@/assets/images/icons/IconWalletOutline.svg'
import LogoKyue from '@/assets/images/icons/LogoKyue.svg'
import IconDateBlank from '@/assets/images/icons/IconDateBlank.svg'
import IconActivity from '@/assets/images/icons/IconActivity.svg'
import IconScissors from '@/assets/images/icons/IconScissors.svg'
import IconUsers from '@/assets/images/icons/IconUsers.svg'
import IconUsersThree from '@/assets/images/icons/IconUsersThree.svg'
import IconGear from '@/assets/images/icons/IconGear.svg'
import { useSelectedLayoutSegment } from 'next/navigation'


interface IProps {
  children: React.ReactNode
}

const Layout = ({ children }: IProps) => {
  const menu: {
    [key: string]: {
      link: string
      label: string
      icon: React.ReactNode
    }
  } = {
    booking: {
      link: '/staging/provider',
      label: 'Booking Activity',
      icon: <IconDateBlank className={`svgr-icon ${styles.sidebarMenuItemSrc} ${styles.IconDateBlank}`} />,
    },
    dashboard: {
      link: '/staging/provider/dashboard',
      label: 'Dashboard Analytics',
      icon: <IconActivity className={`svgr-icon ${styles.sidebarMenuItemSrc} ${styles.IconActivity}`} />,
    },
    wallet: {
      link: '/staging/provider/wallet',
      label: 'Wallet',
      icon: <IconWalletOutline className={`svgr-icon ${styles.sidebarMenuItemSrc} ${styles.IconWalletOutline}`} />,
    },
    services: {
      link: '/staging/provider/services',
      label: 'Services',
      icon: <IconScissors className={`svgr-icon ${styles.sidebarMenuItemSrc} ${styles.IconScissors}`} />,
    },
    client: {
      link: '/staging/provider/client',
      label: 'Client',
      icon: <IconUsersThree className={`svgr-icon ${styles.sidebarMenuItemSrc} ${styles.IconUsersThree}`} />,
    },
    staff: {
      link: '/staging/provider/staff',
      label: 'Staff',
      icon: <IconUsers className={`svgr-icon ${styles.sidebarMenuItemSrc} ${styles.IconUsers}`} />,
    },
  }
  
  const header: {
    [key: string]: {
      link: string
      titlePage : string
      subtitlePage : string
    }
  } = {
    booking: {
      link: '/staging/provider',
      titlePage: "Booking Activity",
      subtitlePage: "You have 5 bookings today",
    },
    dashboard: {
      link: '/staging/provider/dashboard',
      titlePage: "Dashboard Analytics",
      subtitlePage: "",
    },
    wallet: {
      link: '/staging/provider/wallet',
      titlePage: "Wallet",
      subtitlePage: "",
    },
    services: {
      link: '/staging/provider/services',
      titlePage: "Service",
      subtitlePage: "",
    },
    client: {
      link: '/staging/provider/client',
      titlePage: "Client",
      subtitlePage: "",
    },
    staff: {
      link: '/staging/provider/staff',
      titlePage: "Staff",
      subtitlePage: "",
    },
    notifications: {
      link: '/staging/provider/notifications',
      titlePage: "Notifications",
      subtitlePage: "",
    },
    messages: {
      link: '/staging/provider/messages',
      titlePage: "Messages",
      subtitlePage: "",
    },
  }

  const segment = useSelectedLayoutSegment() || Object.keys(menu)[0]
  const segmentHeader = useSelectedLayoutSegment() || Object.keys(header)[0]

  const noLayout = ['(auth)'].includes(segment)

  return noLayout ? children : (
    <section className={styles.serviceProviderLayout}>
      {/* Start of : Sidebar */}
      <div className={`${styles.sidebar} ${styles.sidebarServiceProvider}`}>
        <Link href="#" className={styles.sidebarLogo}>
          <LogoKyue className={`svgr-icon ${styles.sidebarLogoSrc} ${styles.LogoKyue}`} />
        </Link>
        <div className={styles.sidebarMenuGroups}>
          {Object.keys(menu).map(key => {
            const isActive = segment === key
            const { link, label, icon } = menu[key]

            return (
              <Link key={`sidebar-menu-${key}`} href={link} className={`${styles.sidebarMenuItem} ${isActive && styles.active}`}>
                {icon}
                <span className={styles.sidebarMenuItemLabel}>{label}</span>
              </Link>
            )
          })}
        </div>
        <div className={styles.sidebarMenuFooter}>
          <Link href="/staging/provider/settings" className={`${styles.sidebarMenuItem} ${segment === 'settings' && styles.active}`}>
            <IconGear className={`svgr-icon ${styles.sidebarMenuItemSrc} ${styles.IconGear}`} />
            <span className={styles.sidebarMenuItemLabel}>Settings</span>
          </Link>
        </div>
      </div>
      {/* End of : Sidebar */}

      {/* Start of : Header */}
      <div className={`${styles.header} ${styles.headerServiceProvider}`}>
        <div className={styles.headerContainer}>
          <div className={styles.headerRow}>
            <div className={styles.headerLeft}>
              {Object.keys(header).map(key => {
                const { link, titlePage, subtitlePage } = header[key];
                const isActive = segmentHeader === key;

                if (isActive) {
                  return (
                    <React.Fragment key={key}>
                      <h3 className={styles.headerTitle}>{titlePage}</h3>
                      <p className={styles.headerSubtitle}>{subtitlePage}</p>
                    </React.Fragment>
                  );
                }

                return null; // Return null for inactive items
              })}
            </div>
            <div className={styles.headerRight}>
              <div className={styles.headerRightGroup}>
                <Link href="/staging/provider/messages" className={`${styles.headerRightItem} ${styles.headerRightItemServiceProvider}`}>
                  <IconChat className={`svgr-icon ${styles.headerRightItemSrc} ${styles.IconChat}`} />
                  <span className={`${styles.notif} ${styles.chat}`}></span>
                </Link>
                <Link href="/staging/provider/notifications" className={`${styles.headerRightItem} ${styles.headerRightItemServiceProvider}`}>
                  <IconBell className={`svgr-icon ${styles.headerRightItemSrc} ${styles.IconBell}`} />
                  <span className={`${styles.notif} ${styles.bell}`}></span>
                </Link>
              </div>
              <div className={styles.headerRightDivider}></div>
              <Link href={"/staging/provider/wallet"} className={styles.headerRightWallet}>
                <IconWallet className={`svgr-icon ${styles.headerRightWalletSrc} ${styles.IconWallet}`} />
                <p className={styles.headerRightWalletValue}>£7,812</p>
              </Link>
              <div className={styles.headerRightProfile}>
                <Link href="/staging/provider/settings" className={`${styles.headerRightProfileItem}`}>
                  <Image className={`${styles.headerRightProfileItemSrc}`} src={ProfilePicture} priority={true} placeholder='empty' alt='' width={40} height={40} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* End of : Header */}

      {/* Start of : Content */}
      {children}
      {/* End of : Content */}
    </section>
  )
}

export default Layout