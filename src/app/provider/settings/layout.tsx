'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useSelectedLayoutSegment } from 'next/navigation'

import styles from './layout.module.scss'

import IconAccount from '@/assets/images/icons/icon-account.svg'
import IconX from '@/assets/images/icons/icon-x-mark.svg'
import IconBell from '@/assets/images/icons/icon-bell.svg'
import IconShield from '@/assets/images/icons/icon-shield.svg'
import IconBagSimple from '@/assets/images/icons/icon-bagSimple.svg'
import IconDate from '@/assets/images/icons/icon-date-settings.svg'
import IconScissors from '@/assets/images/icons/icon-scissors-bold.svg'
import IconUsers from '@/assets/images/icons/icon-users-bold.svg'
import IconUsersThree from '@/assets/images/icons/icon-usersThree-bold.svg'
import IconCreditCard from '@/assets/images/icons/icon-credit-card-bold.svg'
import IconFinance from '@/assets/images/icons/icon-chartbar-bold.svg'
import IconCalculator from '@/assets/images/icons/icon-calculator-bold.svg'
import IconLinearActivity from '@/assets/images/icons/icon-linearActivity-bold.svg'
import IconFaq from '@/assets/images/icons/icon-faq.svg'
import IconCaretRight from '@/assets/images/icons/icon-caret-right.svg'
import { useUserContext } from '../layout'
import { signOut } from 'next-auth/react'

interface IProps {
  children: React.ReactNode
}

const Layout = ({ children }: IProps) => {
  const { account: { data: userData } } = useUserContext()

  const menu: {
    [group: string]: {
      label: string
      menu: {
        [key: string]: {
          link: string
          label: string
          icon?: React.ReactNode
        }
      }
    }
  } = {
    account: {
      label: 'Your Account',
      menu: {
        '(account)': {
          link: '/provider/settings',
          label: 'Account Settings',
          icon: <IconAccount className={`svgr-icon ${styles.sidebarItemSrc} ${styles.IconAccount}`} />
        },
        notifications: {
          link: '/provider/notifications',
          label: 'Notifications',
          icon: <IconBell className={`svgr-icon ${styles.sidebarItemSrc} ${styles.IconDate}`} />
        },
        logout: {
          link: '/logout',
          label: 'Logout',
          icon: <IconX className={`svgr-icon ${styles.sidebarItemSrc} ${styles.IconAccount}`} />
        }
      }
    },
    business: {
      label: 'Your Business',
      menu: {
        business: {
          link: '/provider/settings/business',
          label: 'Business Settings',
          icon: <IconBagSimple className={`svgr-icon ${styles.sidebarItemSrc} ${styles.IconFaq}`} />
        },
        availability: {
          link: '/provider/settings/availability',
          label: 'Availability',
          icon: <IconDate className={`svgr-icon ${styles.sidebarItemSrc} ${styles.IconShield}`} />
        },
        // services: {
        //   link: '/provider/settings/services',
        //   label: 'Services',
        //   icon: <IconScissors className={`svgr-icon ${styles.sidebarItemSrc} ${styles.IconShield}`} />
        // },
        // staff: {
        //   link: '/provider/settings/staff',
        //   label: 'Staff',
        //   icon: <IconUsers className={`svgr-icon ${styles.sidebarItemSrc} ${styles.IconShield}`} />
        // },
        // clients: {
        //   link: '/provider/settings/clients',
        //   label: 'Clients',
        //   icon: <IconUsersThree className={`svgr-icon ${styles.sidebarItemSrc} ${styles.IconShield}`} />
        // },
        terms: {
          link: '/provider/settings/terms',
          label: 'Terms of Payment',
          icon: <IconCreditCard className={`svgr-icon ${styles.sidebarItemSrc} ${styles.IconShield}`} />
        }
      }
    },
    //* Temporary disabled
    // general: {
    //   label: 'General',
    //   menu: {
    //     'finance': {
    //       link: '/finance',
    //       label: 'Finance',
    //       icon: <IconFinance className={`svgr-icon ${styles.sidebarItemSrc} ${styles.IconFaq}`} />
    //     },
    //     'billings': {
    //       link: '/billings',
    //       label: 'Billings',
    //       icon: <IconCalculator className={`svgr-icon ${styles.sidebarItemSrc} ${styles.IconShield}`} />
    //     },
    //     'chain': {
    //       link: '/chain',
    //       label: 'Chain',
    //       icon: <IconLinearActivity className={`svgr-icon ${styles.sidebarItemSrc} ${styles.IconShield}`} />
    //     },
    //     'faq': {
    //       link: '/faq',
    //       label: 'FAQ',
    //       icon: <IconFaq className={`svgr-icon ${styles.sidebarItemSrc} ${styles.IconShield}`} />
    //     },
    //     'terms-of-service': {
    //       link: '/terms-of-service',
    //       label: 'Terms of Service',
    //       icon: <IconShield className={`svgr-icon ${styles.sidebarItemSrc} ${styles.IconShield}`} />
    //     },
    //     'privacy-policy': {
    //       link: '/privacy-policy',
    //       label: 'Privacy Policy',
    //       icon: <IconShield className={`svgr-icon ${styles.sidebarItemSrc} ${styles.IconShield}`} />
    //     }
    //   }
    // }
  }

  const segment = useSelectedLayoutSegment() || Object.keys(menu)[0]

  const noLayout = [''].includes(segment)


  return noLayout ? children : (
    <div className={styles.main}>
      {/* -- Start Of : Sidebar  -- */}
      <div className={styles.sidebar}>
        {!!userData && (
          <div className={styles.sidebarProfile}>
            {!!userData.profile_icon && (
              <div className={styles.sidebarProfileImage}>
                <Image src={userData.profile_icon} priority={true} placeholder='empty' alt={userData.company_name || ''} width={300} height={300} />
              </div>
            )}
            <div className={styles.sidebarProfileContent}>
              <p className={styles.sidebarProfileName}>{userData.company_name}</p>
              <p className={styles.sidebarProfileEmail}>{userData.address}</p>
            </div>
          </div>
        )}
        <div className={styles.sidebarWrapper}>
          {Object.keys(menu).map(group => {
            const { label, menu: innerMenu } = menu[group]

            return (
              <div key={`sidebar-group-${group}`} className={styles.sidebarGroup}>
                <p className={styles.sidebarGroupTitle}>{label}</p>

                {Object.keys(innerMenu).map(key => {
                  const isActive = segment === key
                  const { link, label, icon } = innerMenu[key]

                  return key === 'logout' ? (
                    <a type="button" key={`sidebar-group-${group}-menu-${key}`} onClick={() => signOut({ redirect: true, callbackUrl: '/provider/signin' })} className={`${styles.sidebarItem} ${isActive && styles.active}`}>
                      {!!icon && icon}
                      <p className={styles.sidebarItemName}>{label}</p>
                      <IconCaretRight className={`svgr-icon ${styles.sidebarItemSrc} ${styles.CaretRight}`} />
                    </a>
                  )
                    : (
                      <Link key={`sidebar-group-${group}-menu-${key}`} href={link} className={`${styles.sidebarItem} ${isActive && styles.active}`}>
                        {!!icon && icon}
                        <p className={styles.sidebarItemName}>{label}</p>
                        <IconCaretRight className={`svgr-icon ${styles.sidebarItemSrc} ${styles.CaretRight}`} />
                      </Link>
                    )
                })}
              </div>
            )
          })}
        </div>
      </div>
      {/* -- End Of : Sidebar  -- */}

      {/* -- Start Of : Main Content  -- */}
      {children}
      {/* -- End Of : Main Content  -- */}
    </div>
  )
}

export default Layout