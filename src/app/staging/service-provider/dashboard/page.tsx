'use client'

import React, { useState, useEffect, useRef } from "react"
import InnerLayout from '../../components/layout'
import { Button, Container, Row, Col, Tab, Tabs, Nav, Modal, Dropdown, DropdownButton } from 'react-bootstrap'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'

//DatePicker
import { DateRange, DateRangeProps } from 'react-date-range';
import 'react-date-range/dist/styles.css'; // main style file
import 'react-date-range/dist/theme/default.css'; // theme css file

// Chart Js
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

import { Line, Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  ArcElement,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const labels = ['1 Apr', '2 Apr', '3 Apr', '4 Apr', '5 Apr', '6 Apr', '7 Apr'];

const optionsCashflowAnalytics = {
  maintainAspectRatio: false,
  responsive: true,
  locale: 'en',
  scales: {
    x: {
      ticks: {
        fontFamily: "Outfit",
        color: '#959EAE',
      },
      grid: { display: false }
    },
    y: {
      ticks: {
        fontFamily: "Outfit",
        color: '#959EAE',
        stepSize: 200,
        maxTicksLimit: 6,
        callback: function (value: any, index: any, values: any) {
          return '€' + value;
        }
      },
      beginAtZero: true,
      grid: { display: false }
    }
  },

  plugins: {
    legend: {
      display: false,
    },
    title: {
      display: false,
      text: 'Chart.js Line Chart',
    },
    customCanvasBackgroundColor: {
      color: 'lightGreen',
    }
  },
};

const optionsAppointmentAnalytics = {
  maintainAspectRatio: false,
  responsive: true,
  scales: {
    x: {
      grid: { display: false }
    },
    y: {
      grid: { display: false }
    }
  },
  plugins: {
    legend: {
      display: false,
    },
    title: {
      display: false,
      text: 'Chart.js Bar Chart',
    },
  },
  borderRadius: 8,
  barThickness: 24,
};

const optionsServicePopularity = {
  maintainAspectRatio: false,
  responsive: true,
  scale: {},
  cutout: '85%',
  borderWidth: 0,
  borderAlign: 'inner',
  plugins: {
    legend: {
      display: false,
    },
  },
};

const dataCashflowAnalytics = {
  labels,
  datasets: [
    {
      label: 'Apple Pay',
      data: [500, 600, 400, 550, 400, 650, 800],
      borderColor: '#66C1EE',
      pointRadius: 0,
      borderWidth: 1.5,
    },
    {
      label: 'Google Pay',
      data: [600, 80, 400, 300, 100, 800, 500],
      borderColor: '#6F7DF5',
      pointRadius: 0,
      borderWidth: 1.5,
    },
    {
      label: 'Credit Card',
      data: [600, 400, 400, 200, 100, 150, 400],
      borderColor: '#FD964B',
      pointRadius: 0,
      borderWidth: 1.5,
    },
    {
      label: 'Cash',
      data: [50, 200, 150, 150, 800, 500, 100],
      borderColor: '#2DC19D',
      pointRadius: 0,
      borderWidth: 1.5,
    },
  ],
};

const dataAppointmentAnalytics = {
  labels,
  datasets: [
    {
      label: 'Total Appointments',
      data: [41, 25, 54, 28, 37, 28, 16],
      backgroundColor: '#66C1EE',
    },
  ],
};

const dataServicePopularity = {
  labels: ['Wax', 'Hair Cut', 'Spa', 'Beauty'],
  datasets: [
    {
      label: 'Total Appointments',
      data: [30, 35, 12, 23],
      backgroundColor: [
        '#66C1EE',
        '#6F7DF5',
        '#FD964B',
        '#2DC19D',
      ],
      borderColor: [
        '#66C1EE',
        '#6F7DF5',
        '#FD964B',
        '#2DC19D',
      ],
      borderWidth: 1,
    },
  ],
};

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
              <div className={`${styles.dashboardCardContent} ${styles.cashflowAnalyticsWrapper}`}>
                <div className={styles.cashflowAnalyticsWallet}>
                  <div className={styles.cashflowAnalyticsEarned}>
                    <p>Total Earned : </p>
                    <p className={styles.cashflowAnalyticsEarnedValue}>£7,812</p>
                  </div>
                  <button className={`btn btn-lg btn-babyblue-20 ${styles.cashflowAnalyticsButton}`}>View Wallet</button>
                </div>
                <div className={styles.cashflowAnalyticsChart}>
                  <div className={styles.cashflowAnalyticsChartHeader}>
                    <div className={styles.cashflowAnalyticsChartDropwdown}>
                      <p>Period</p>
                      <DropdownButton id="dropdown-basic-button" className={styles.cashflowAnalyticsChartToggle} title="This Month">
                        <Dropdown.Item value="a" href="#">Action</Dropdown.Item>
                        <Dropdown.Item href="#">Another action</Dropdown.Item>
                        <Dropdown.Item href="#">Something else</Dropdown.Item>
                      </DropdownButton>
                    </div>
                    <div className={styles.cashflowAnalyticsChartDropwdown}>
                      <p>Payment Type</p>
                      <DropdownButton id="dropdown-basic-button" className={styles.cashflowAnalyticsChartToggle} title="All">
                        <Dropdown.Item href="#">Action</Dropdown.Item>
                        <Dropdown.Item href="#">Another action</Dropdown.Item>
                        <Dropdown.Item href="#">Something else</Dropdown.Item>
                      </DropdownButton>
                    </div>
                  </div>
                  <Line options={optionsCashflowAnalytics} data={dataCashflowAnalytics} height={212} className={styles.cashflowAnalyticsChartContent} />
                  <div className={styles.cashflowAnalyticsChartType}>
                    <div className={styles.cashflowAnalyticsChartItem1}>
                      <div className={styles.cashflowAnalyticsChartItemRounded1}></div>
                      <p className={styles.cashflowAnalyticsChartItem1}>Apple Pay</p>
                    </div>
                    <div className={styles.cashflowAnalyticsChartItem2}>
                      <div className={styles.cashflowAnalyticsChartItemRounded2}></div>
                      <p className={styles.cashflowAnalyticsChartItem2}>Google Pay</p>
                    </div>
                    <div className={styles.cashflowAnalyticsChartItem3}>
                      <div className={styles.cashflowAnalyticsChartItemRounded3}></div>
                      <p className={styles.cashflowAnalyticsChartItem3}>Credit Card</p>
                    </div>
                    <div className={styles.cashflowAnalyticsChartItem4}>
                      <div className={styles.cashflowAnalyticsChartItemRounded4}></div>
                      <p className={styles.cashflowAnalyticsChartItem4}>Cash</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>           
            <div className={`${styles.dashboardCard} ${styles.appointmentAnalytics}`}>  
              <p className={styles.dashboardCardTitle}>Appointment Analytics</p>
              <div className={`${styles.dashboardCardContent} ${styles.appointmentAnalyticsWrapper}`}>
                <div className={styles.appointmentAnalyticsWallet}>
                  <div className={styles.appointmentAnalyticsEarned}>
                    <p>Total Appointments : </p>
                    <p className={styles.appointmentAnalyticsEarnedValue}>54</p>
                  </div>
                </div>
                <div className={styles.appointmentAnalyticsChart}>
                  <div className={styles.appointmentAnalyticsChartHeader}>
                    <div className={styles.appointmentAnalyticsChartDropwdown}>
                      <p>Period</p>
                      <DropdownButton id="dropdown-basic-button" className={styles.appointmentAnalyticsChartToggle} title="This Month">
                        <Dropdown.Item value="a" href="#">Action</Dropdown.Item>
                        <Dropdown.Item href="#">Another action</Dropdown.Item>
                        <Dropdown.Item href="#">Something else</Dropdown.Item>
                      </DropdownButton>
                    </div>
                    <div className={styles.appointmentAnalyticsChartDropwdown}>
                      <p>Payment Type</p>
                      <DropdownButton id="dropdown-basic-button" className={styles.appointmentAnalyticsChartToggle} title="All">
                        <Dropdown.Item href="#">Action</Dropdown.Item>
                        <Dropdown.Item href="#">Another action</Dropdown.Item>
                        <Dropdown.Item href="#">Something else</Dropdown.Item>
                      </DropdownButton>
                    </div>
                  </div>
                  <Bar options={optionsAppointmentAnalytics} data={dataAppointmentAnalytics} height={212} className={styles.appointmentAnalyticsChartContent} />
                </div>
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
                <div className={styles.servicePopularityChart}>
                  <div className={styles.servicePopularityChartHeader}>
                    <div className={styles.servicePopularityChartDropwdown}>
                      <p>Period</p>
                      <DropdownButton id="dropdown-basic-button" className={styles.servicePopularityChartToggle} title="This Month">
                        <Dropdown.Item value="a" href="#">Action</Dropdown.Item>
                        <Dropdown.Item href="#">Another action</Dropdown.Item>
                        <Dropdown.Item href="#">Something else</Dropdown.Item>
                      </DropdownButton>
                    </div>
                    <div className={styles.servicePopularityChartDropwdown}>
                      <p>Payment Type</p>
                      <DropdownButton id="dropdown-basic-button" className={styles.servicePopularityChartToggle} title="All">
                        <Dropdown.Item href="#">Action</Dropdown.Item>
                        <Dropdown.Item href="#">Another action</Dropdown.Item>
                        <Dropdown.Item href="#">Something else</Dropdown.Item>
                      </DropdownButton>
                    </div>
                  </div>
                  <div className={styles.servicePopularityChartWrapper}>
                    <div className={styles.servicePopularityChartWrapperChart}>
                      <Doughnut data={dataServicePopularity} options={optionsServicePopularity} height={190} className={styles.servicePopularityChartContent} />
                      <div className={styles.servicePopularityChartContentBox}>
                        <p className={styles.servicePopularityChartContentTitle}>26</p>
                        <p className={styles.servicePopularityChartContentSubitle}>Total Services</p>
                      </div>                      
                    </div>  
                    <div className={styles.servicePopularityChartWrapperList}>
                      <div className={`${styles.servicePopularityChartWrapperListItem} ${styles.babyblue}`}>
                        <p className={styles.servicePopularityChartWrapperListItemName}>
                          <span className={styles.servicePopularityChartWrapperListItemDots}></span>Wax
                        </p>
                        <span className={styles.divider}></span>
                        <p className={styles.servicePopularityChartWrapperListItemValue}>42%</p>
                      </div>  
                      <div className={`${styles.servicePopularityChartWrapperListItem} ${styles.blue}`}>
                        <p className={styles.servicePopularityChartWrapperListItemName}>
                          <span className={styles.servicePopularityChartWrapperListItemDots}></span>Hair Cut
                        </p>
                        <span className={styles.divider}></span>
                        <p className={styles.servicePopularityChartWrapperListItemValue}>14%</p>
                      </div>  
                      <div className={`${styles.servicePopularityChartWrapperListItem} ${styles.orange}`}>
                        <p className={styles.servicePopularityChartWrapperListItemName}>
                          <span className={styles.servicePopularityChartWrapperListItemDots}></span>Spa
                        </p>
                        <span className={styles.divider}></span>
                        <p className={styles.servicePopularityChartWrapperListItemValue}>21%</p>
                      </div>  
                      <div className={`${styles.servicePopularityChartWrapperListItem} ${styles.aquamarine}`}>
                        <p className={styles.servicePopularityChartWrapperListItemName}>
                          <span className={styles.servicePopularityChartWrapperListItemDots}></span>Beauty
                        </p>
                        <span className={styles.divider}></span>
                        <p className={styles.servicePopularityChartWrapperListItemValue}>9%</p>
                      </div>  
                    </div>                  
                  </div>
                </div>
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