'use client'

import React, { useState, useEffect, useRef } from "react"
import InnerLayout from '../../components/layout'
import { Button, Container, Row, Col, Tab, Tabs, Nav, Modal } from 'react-bootstrap'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'

//DatePicker
import { DateRange, DateRangeProps } from 'react-date-range';
import 'react-date-range/dist/styles.css'; // main style file
import 'react-date-range/dist/theme/default.css'; // theme css file

import styles from './page.module.scss'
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
import CaretDown from '@/assets/images/icons/CaretDown.svg'
import CaretLeft from '@/assets/images/icons/CaretLeft.svg'
import CaretRight from '@/assets/images/icons/CaretRight.svg'
import IconRows from '@/assets/images/icons/IconRows.svg'
import IconFilter from '@/assets/images/icons/IconFilter.svg'
import PatternSlash from '@/assets/images/illustration/PatternSlash.png'
import DotsThreeOutline from '@/assets/images/icons/DotsThreeOutline.svg'
import ProfileBookingSP1 from '@/assets/images/illustration/profile-booking-service-provider-1.png'
import ProfileBookingSP2 from '@/assets/images/illustration/profile-booking-service-provider-2.png'
import ProfileBookingSP3 from '@/assets/images/illustration/profile-booking-service-provider-3.png'
import ProfileBookingSP4 from '@/assets/images/illustration/profile-booking-service-provider-4.png'
import ProfileBookingSP5 from '@/assets/images/illustration/profile-booking-service-provider-5.png'
import ProfileBookingSP6 from '@/assets/images/illustration/profile-booking-service-provider-6.png'
import ProfileBookingSP7 from '@/assets/images/illustration/profile-booking-service-provider-7.png'
import IconXMark24x24 from '@/assets/images/icons/x-mark-24x24.svg'
import IconXMark from '@/assets/images/icons/icon-x-mark.svg'
import ArrowLeft from '@/assets/images/icons/ArrowLeft.svg'

import IconMastercard from '@/assets/images/icons/IconMastercard.svg'

const Page = () => {
  return (
    <InnerLayout hideHeader={true} hideFooter={true}>
      {/* Start of : Layout Service Provider */}
      <section className={styles.serviceProviderLayout}>
        {/* Start of : Sidebar Service Provider */}
        <div className={`${styles.sidebar} ${styles.sidebarServiceProvider}`}>
          <Link href="#" className={styles.sidebarLogo}>
            <LogoKyue className={`svgr-icon ${styles.sidebarLogoSrc} ${styles.LogoKyue}`} />   
          </Link>
          <div className={styles.sidebarMenuGroups}>
            <Link href="#" className={`${styles.sidebarMenuItem}`}>
              <IconDateBlank className={`svgr-icon ${styles.sidebarMenuItemSrc} ${styles.IconDateBlank}`} />   
              <span className={styles.sidebarMenuItemLabel}>Booking</span>
            </Link>
            <Link href="#" className={`${styles.sidebarMenuItem} ${styles.active}`}>
              <IconActivity className={`svgr-icon ${styles.sidebarMenuItemSrc} ${styles.IconActivity}`} />  
              <span className={styles.sidebarMenuItemLabel}>Dashboard Analytics</span>
            </Link>
            <Link href="#" className={styles.sidebarMenuItem}>
              <IconWalletOutline className={`svgr-icon ${styles.sidebarMenuItemSrc} ${styles.IconWalletOutline}`} />  
              <span className={styles.sidebarMenuItemLabel}>Wallet</span>
            </Link>
            <Link href="#" className={styles.sidebarMenuItem}>
              <IconScissors className={`svgr-icon ${styles.sidebarMenuItemSrc} ${styles.IconScissors}`} />  
              <span className={styles.sidebarMenuItemLabel}>Services</span>
            </Link>
            <Link href="#" className={styles.sidebarMenuItem}>
              <IconUsersThree className={`svgr-icon ${styles.sidebarMenuItemSrc} ${styles.IconUsersThree}`} /> 
              <span className={styles.sidebarMenuItemLabel}>Groups</span>
            </Link>
            <Link href="#" className={styles.sidebarMenuItem}>
              <IconUsers className={`svgr-icon ${styles.sidebarMenuItemSrc} ${styles.IconUsers}`} /> 
              <span className={styles.sidebarMenuItemLabel}>Users</span>
            </Link>
          </div>
          <div className={styles.sidebarMenuFooter}>
            <Link href="#" className={`${styles.sidebarMenuItem}`}>
              <IconGear className={`svgr-icon ${styles.sidebarMenuItemSrc} ${styles.IconGear}`} />   
              <span className={styles.sidebarMenuItemLabel}>Settings</span>
            </Link>
          </div>
        </div>
        {/* End of : Sidebar Service Provider */}
        {/* Start of : Header Service Provider */}
        <div className={`${styles.header} ${styles.headerServiceProvider}`}>
          <div className={styles.headerContainer}>
            <div className={styles.headerRow}>
              <div className={styles.headerLeft}>
                <h3  className={styles.headerTitle}>Notifications</h3>
              </div>
              <div className={styles.headerRight}>
                <div className={styles.headerRightGroup}>
                  <Link href="/#" className={`${styles.headerRightItem} ${styles.headerRightItemServiceProvider}`}>
                    <IconChat className={`svgr-icon ${styles.headerRightItemSrc} ${styles.IconChat}`} />  
                    <span className={`${styles.notif} ${styles.chat}`}></span>
                  </Link>
                  <Link href="/#" className={`${styles.headerRightItem} ${styles.headerRightItemServiceProvider}`}>
                    <IconBell className={`svgr-icon ${styles.headerRightItemSrc} ${styles.IconBell}`} />          
                    <span className={`${styles.notif} ${styles.bell}`}></span>
                  </Link>
                </div>
                <div className={styles.headerRightDivider}></div>
                <div className={styles.headerRightWallet}>
                  <IconWallet className={`svgr-icon ${styles.headerRightWalletSrc} ${styles.IconWallet}`} />
                  <p className={styles.headerRightWalletValue}>£7,812</p>
                </div>
                <div className={styles.headerRightProfile}>
                  <Link href="/#" className={`${styles.headerRightProfileItem}`}>                  
                    <Image className={`${styles.headerRightProfileItemSrc}`} src={ProfilePicture} priority={true} placeholder='empty' alt='' width={40} height={40} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* End of : Header Service Provider */}
        {/* Start of : Booking Section Service Provider */}
        <div className={`${styles.main} ${styles.mainServiceProvider}`}>
          <div className={`${styles.mainWrapper} ${styles.dashboard}`}>  
            <div className={`${styles.dashboardCard} ${styles.cashflowAnalytics}`}>  
              <p className={styles.dashboardCardTitle}>Cashflow Analytics</p>
              <div className={`${styles.dashboardCardContent}`}>

              </div>
            </div>           
            <div className={`${styles.dashboardCard} ${styles.appointmentAnalytics}`}>  
              <p className={styles.dashboardCardTitle}>Appointment Analytics</p>
              <div className={`${styles.dashboardCardContent}`}>

              </div>            
            </div>        
            {/* Start of : Recent Transaction */}   
            <div className={`${styles.dashboardCard} ${styles.recentTransaction}`}>  
              <p className={styles.dashboardCardTitle}>Recent Transaction</p>
              <div className={`${styles.dashboardCardContent} ${styles.recentTransactionWrapper}`}>
                <div className={`${styles.recentTransactionGroup}`}>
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
                        <Image className={`${styles.recentTransactionItemImagePhoto}`} src={ProfileBookingSP6} placeholder='empty' alt='' />                  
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
                        <Image className={`${styles.recentTransactionItemImagePhoto}`} src={ProfileBookingSP5} placeholder='empty' alt='' />                  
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
                        <Image className={`${styles.recentTransactionItemImagePhoto}`} src={ProfileBookingSP6} placeholder='empty' alt='' />                  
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
                        <Image className={`${styles.recentTransactionItemImagePhoto}`} src={ProfileBookingSP5} placeholder='empty' alt='' />                  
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
                </div>
              </div>
            </div>        
            {/* End of : Recent Transaction */}

            {/* Start of : Service Popularity */}
            <div className={`${styles.dashboardCard} ${styles.servicePopularity}`}>  
              <p className={styles.dashboardCardTitle}>Services Popularity</p>
              <div className={`${styles.dashboardCardContent}`}>

              </div>            
            </div>           
            {/* End of : Service Popularity */}
            
            {/* Start of : Booking Activity */}
            <div className={`${styles.dashboardCard} ${styles.bookingActivity}`}>  
              <p className={styles.dashboardCardTitle}>Booking Activity</p>
              <div className={`${styles.dashboardCardContent}`}>
                <div className={styles.bookingActivityGroups}>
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
                  </div>
                </div>
              </div>            
            </div>           
            {/* End of : Booking Activity */}
          </div>
        </div>
        {/* End of : Booking Section Service Provider */}
      </section>
      {/* End of : Layout Service Provider */}
    </InnerLayout>
  )
}

export default Page