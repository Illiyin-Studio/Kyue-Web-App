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
import ArrowLeft from '@/assets/images/icons/ArrowLeft.svg'

import IconHaircut from '@/assets/images/icons/IconHaircut.svg'
import IconNails from '@/assets/images/icons/IconNails.svg'
import IconWaxing from '@/assets/images/icons/IconWaxing.svg'
import IconBeauty from '@/assets/images/icons/IconBeauty.svg'
import IconBarbershop from '@/assets/images/icons/IconBarbershop.svg'
import IconEyebrows from '@/assets/images/icons/IconEyebrows.svg'
import IconMassage from '@/assets/images/icons/IconMassage.svg'
import IconGym from '@/assets/images/icons/IconGym.svg'
import IconCheck from '@/assets/images/icons/IconCheck.svg'

const Page = () => {
  //for datepick to choose month and year
  const [startDate, setStartDate] = useState(new Date());

  //function to calculate duration of service
  function calculateDuration(start: string, end: string): number {
    const [startHour, startMinute] = start.split('.').map(Number);
    const [endHour, endMinute] = end.split('.').map(Number);
    const startMinutes = startHour * 60 + startMinute;
    const endMinutes = endHour * 60 + endMinute;
    return endMinutes - startMinutes;
  }

  //for modal pop up Date Picker
  const [ModalDatePicker, setModalDatePicker] = useState(false);
  const handleModalDatePickerClose = () => setModalDatePicker(false);
  const handleModalDatePickerShow = () => setModalDatePicker(true);

  //for modal pop up Filter
  const [ModalFilter, setModalFilter] = useState(false);
  const handleModalFilterClose = () => setModalFilter(false);
  const handleModalFilterShow = () => setModalFilter(true);

  //for modal pop up Filter
  const [ModalFilterServices, setModalFilterServices] = useState(false);
  const handleModalFilterServicesClose = () => setModalFilterServices(false);
  const handleModalFilterServicesShow = () => setModalFilterServices(true);

  //for datepicker
  const [selectedDate, setSelectedDate] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: 'selection'
    }
  ]);

  const month = selectedDate[0].startDate.toLocaleString('default', { month: 'long' });
  const year = selectedDate[0].startDate.getFullYear();

  //Toggle View List And Date Table 
  const [showDateTable, setShowDateTable] = useState(true);
  const [viewListText, setViewListText] = useState('View as list');
  const toggleView = () => {
    setShowDateTable(!showDateTable);
    setViewListText(showDateTable ? 'View as date table' : 'View as list');
  };

  //scroll to hour now
  const [bookingNowTimeValue, setBookingNowTimeValue] = useState('');
  const hourRef = useRef(null);
  const now = new Date();
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();

  useEffect(() => {
    const currentHourMinus1 = currentHour - 1;
    const currentHourElement = document.getElementById(`hour${currentHourMinus1}`);
    if (currentHourElement) {
      const wrapper = document.getElementById(`bookingDateTableView`);
      if (wrapper) {
        const targetScrollTop = currentHourElement.offsetTop - wrapper.offsetTop;
        const duration = 500; // milliseconds
        let start:number | null = null;
        const step = (timestamp: number) => {
          if (!start) start = timestamp;
          const progress = timestamp - start;
          const percent = Math.min(progress / duration, 1);
          wrapper.scrollTop = wrapper.scrollTop + (targetScrollTop - wrapper.scrollTop) * percent;
          if (progress < duration) {
            window.requestAnimationFrame(step);
          }
        };
        window.requestAnimationFrame(step);
      }
    }
    setBookingNowTimeValue(`${currentHour.toString().padStart(2, '0')}:${currentMinute.toString().padStart(2, '0')}`);
    console.log('currentHour ', bookingNowTimeValue);
  }, []);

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
            <Link href="#" className={`${styles.sidebarMenuItem} ${styles.active}`}>
              <IconDateBlank className={`svgr-icon ${styles.sidebarMenuItemSrc} ${styles.IconDateBlank}`} />   
              <span className={styles.sidebarMenuItemLabel}>Booking</span>
            </Link>
            <Link href="#" className={styles.sidebarMenuItem}>
              <IconActivity className={`svgr-icon ${styles.sidebarMenuItemSrc} ${styles.IconActivity}`} />  
              <span className={styles.sidebarMenuItemLabel}>Activity</span>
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
                <h3  className={styles.headerTitle}>Booking Activity</h3>
                <p className={styles.headerSubtitle}>You have 5 bookings today</p>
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
        <div className={`${styles.booking} ${styles.bookingServiceProvider} ${showDateTable ? styles.bookingServiceProviderDateTable:styles.bookingServiceList}`}>
          <div className={`${styles.bookingWrapper}`}>
            <div className={`${styles.bookingHeader}`}>
              <div className={`${styles.bookingHeaderLeft}`}>
                <Link href="#" className={`${styles.bookingHeaderMonthYear}`} onClick={(e) =>{e.preventDefault(); handleModalDatePickerShow();}}>
                  <p className={`${styles.bookingHeaderMonthYearValue}`}>{month} <span className={styles.year}>{year}</span></p>
                  <CaretDown className={`svgr-icon ${styles.bookingHeaderMonthYearSrc} ${styles.CaretDown}`} />
                </Link>
              </div>
              <div className={`${styles.bookingHeaderDateFilter}`}>
                <div className={`${styles.bookingHeaderDateDayPick}`}>
                  <Link href="#">
                    <CaretLeft className={`svgr-icon ${styles.bookingHeaderDateDayPickSrc} ${styles.CaretLeft}`} />
                  </Link>
                  <p className={styles.bookingHeaderDateDayPickValue}>Today</p>
                  <Link href="#">
                    <CaretRight className={`svgr-icon ${styles.bookingHeaderDateDayPickSrc} ${styles.CaretRight}`} />
                  </Link>
                </div>
                <div className={`${styles.bookingHeaderFilter}`}>
                  <Link href="#" className={`${styles.bookingHeaderFilterItem} ${styles.viewList}`} onClick={toggleView}>
                    <IconRows className={`svgr-icon ${styles.bookingHeaderFilterItemIcon} ${styles.IconRows}`} /> 
                    <span className={styles.bookingHeaderFilterItemLabel}>{viewListText}</span>                 
                  </Link>
                  <Link href="#" className={`${styles.bookingHeaderFilterItem}`} onClick={(e) =>{e.preventDefault(); handleModalFilterShow();}}>
                    <IconFilter className={`svgr-icon ${styles.bookingHeaderFilterItemIcon} ${styles.IconFilter}`} />  
                    <span className={styles.bookingHeaderFilterItemLabel}>Filter</span>            
                  </Link>
                </div>
              </div>
            </div>
            
            {showDateTable ? (
              <div className={`${styles.bookingBodyDateTable}`}>
                <div className={`${styles.bookingBodyDateTableHeader}`}>
                  <div className={`${styles.bookingBodyDateTableHeaderItem}`}>
                  </div>
                  <div className={`${styles.bookingBodyDateTableHeaderItem}`}>
                    <p className={`${styles.bookingBodyDateTableHeaderItemDateNumber}`}>24</p>
                    <p className={`${styles.bookingBodyDateTableHeaderItemDateDay}`}>Mon</p>
                  </div>
                  <div className={`${styles.bookingBodyDateTableHeaderItem}`}>
                    <p className={`${styles.bookingBodyDateTableHeaderItemDateNumber}`}>25</p>
                    <p className={`${styles.bookingBodyDateTableHeaderItemDateDay}`}>Tue</p>
                  </div>
                  <div className={`${styles.bookingBodyDateTableHeaderItem}`}>
                    <p className={`${styles.bookingBodyDateTableHeaderItemDateNumber}`}>26</p>
                    <p className={`${styles.bookingBodyDateTableHeaderItemDateDay}`}>Wed</p>
                  </div>
                  <div className={`${styles.bookingBodyDateTableHeaderItem} ${styles.active}`}>
                    <p className={`${styles.bookingBodyDateTableHeaderItemDateNumber}`}>27</p>
                    <p className={`${styles.bookingBodyDateTableHeaderItemDateDay}`}>Thu</p>
                  </div>
                  <div className={`${styles.bookingBodyDateTableHeaderItem}`}>
                    <p className={`${styles.bookingBodyDateTableHeaderItemDateNumber}`}>28</p>
                    <p className={`${styles.bookingBodyDateTableHeaderItemDateDay}`}>Fri</p>
                  </div>
                  <div className={`${styles.bookingBodyDateTableHeaderItem}`}>
                    <p className={`${styles.bookingBodyDateTableHeaderItemDateNumber}`}>29</p>
                    <p className={`${styles.bookingBodyDateTableHeaderItemDateValue}`}>Sat</p>
                  </div>
                  <div className={`${styles.bookingBodyDateTableHeaderItem}`}>
                    <p className={`${styles.bookingBodyDateTableHeaderItemDateNumber}`}>30</p>
                    <p className={`${styles.bookingBodyDateTableHeaderItemDateValue}`}>Sun</p>
                  </div>
                </div>
                <div className={`${styles.bookingBodyDateTableContent}`}>
                  <div className={`${styles.bookingBodyDateTableContentWrapper}`} id="bookingDateTableView">
                    {[...Array(24)].map((_, index) => {
                      const hour = index.toString().padStart(2, '0') + ':00';
                      const className = `${styles.bookingBodyDateTableContentGroups} ${styles[`bookingBodyDateTableContentGroups${index.toString().padStart(2, '0')}`]}`;
                      const isCurrentHour = index === new Date().getHours();
                      
                      //Hour 10
                      if (index === 10) {
                        return (
                          <div className={className} key={hour} id={`hour${index}`} ref={index === new Date().getHours() ? hourRef : null}>
                            <div className={`${styles.bookingBodyDateTableContentItem}`}>
                              <p className={`${styles.bookingBodyDateTableContentItemHour}`}>{hour}</p>
                            </div>
                            <div className={`${styles.bookingBodyDateTableContentItem} ${styles.bookingBodyDateTableContentItem24}`}>
                              <div className={`${styles.bookingBodyDateTableContentItemDetails} ${styles.babyblue}`} data-start-minute="29" style={{ height: `${(calculateDuration('10.00', '11.30') / 60) * 102}px`, marginTop: `${(1 / 60) * 102}px`}}>                
                                <Image className={`${styles.bookingBodyDateTableContentItemDetailsBackground}`} src={PatternSlash} placeholder='empty' alt='' />
                                <div className={`${styles.bookingClient}`}>
                                  <Image className={`${styles.bookingClientProfile}`} src={ProfileBookingSP1} placeholder='empty' alt='' />
                                  <p className={`${styles.bookingClientName}`}>Anneth Rebecca</p>
                                  <Link href="#" className={`${styles.bookingDetail}`}>
                                    <DotsThreeOutline className={`svgr-icon ${styles.bookingDetailIcon} ${styles.DotsThreeOutline}`} />
                                  </Link>
                                </div>
                                <div className={`${styles.bookingServices}`}>
                                  <p className={`${styles.bookingServicesName}`}>Hair Cut</p>
                                  <span className={styles.divider}></span>
                                  <p className={`${styles.bookingServicesDuration}`}>10.00-11.30</p>
                                </div>                              
                              </div>
                            </div>
                            <div className={`${styles.bookingBodyDateTableContentItem} ${styles.bookingBodyDateTableContentItem25}`}>
                            </div>
                            <div className={`${styles.bookingBodyDateTableContentItem} ${styles.bookingBodyDateTableContentItem26}`}>
                              <div className={`${styles.bookingBodyDateTableContentItemDetails} ${styles.blue}`} data-start-minute="29" style={{ height: `${(calculateDuration('10.29', '12.24') / 60) * 102}px`, marginTop: `${(29 / 60) * 102}px`}}>                
                                <Image className={`${styles.bookingBodyDateTableContentItemDetailsBackground}`} src={PatternSlash} placeholder='empty' alt='' />
                                <div className={`${styles.bookingClient}`}>
                                  <Image className={`${styles.bookingClientProfile}`} src={ProfileBookingSP1} placeholder='empty' alt='' />
                                  <p className={`${styles.bookingClientName}`}>Rebecca Anneth</p>
                                  <Link href="#" className={`${styles.bookingDetail}`}>
                                    <DotsThreeOutline className={`svgr-icon ${styles.bookingDetailIcon} ${styles.DotsThreeOutline}`} />
                                  </Link>
                                </div>
                                <div className={`${styles.bookingServices}`}>
                                  <p className={`${styles.bookingServicesName}`}>Spa</p>
                                  <span className={styles.divider}></span>
                                  <p className={`${styles.bookingServicesDuration}`}>10.29-12.24</p>
                                </div>                              
                              </div>
                            </div>
                            <div className={`${styles.bookingBodyDateTableContentItem} ${styles.bookingBodyDateTableContentItem27}`}>
                            </div>
                            <div className={`${styles.bookingBodyDateTableContentItem} ${styles.bookingBodyDateTableContentItem28}`}>
                              <div className={`${styles.bookingBodyDateTableContentItemDetails} ${styles.babyblue}`} data-start-minute="43" style={{ height: `${(calculateDuration('10.00', '11.30') / 60) * 102}px`, marginTop: `${(1 / 60) * 102}px`}}>                
                                <Image className={`${styles.bookingBodyDateTableContentItemDetailsBackground}`} src={PatternSlash} placeholder='empty' alt='' />
                                <div className={`${styles.bookingClient}`}>
                                  <Image className={`${styles.bookingClientProfile}`} src={ProfileBookingSP6} placeholder='empty' alt='' />
                                  <p className={`${styles.bookingClientName}`}>Mandy Pierce</p>
                                  <Link href="#" className={`${styles.bookingDetail}`}>
                                    <DotsThreeOutline className={`svgr-icon ${styles.bookingDetailIcon} ${styles.DotsThreeOutline}`} />
                                  </Link>
                                </div>  
                                <div className={`${styles.bookingServices}`}>
                                  <p className={`${styles.bookingServicesName}`}>Hair Cut</p>
                                  <span className={styles.divider}></span>
                                  <p className={`${styles.bookingServicesDuration}`}>10.00-11.30</p>
                                </div>              
                              </div>
                            </div>
                            <div className={`${styles.bookingBodyDateTableContentItem} ${styles.bookingBodyDateTableContentItem29}`}>
                            </div>
                            <div className={`${styles.bookingBodyDateTableContentItem} ${styles.bookingBodyDateTableContentItem30}`}>
                            </div>
                            {isCurrentHour && (
                              <div className={`${styles.bookingNowTime}`} style={{ marginTop: `${(currentMinute / 60) * 102}px`}}>
                                <p className={styles.bookingNowTimeValue}>{bookingNowTimeValue}</p>
                              </div>
                            )}
                          </div>
                        );
                      }
                      //Hour 11
                      if (index === 11) {
                        return (
                          <div className={className} key={hour} id={`hour${index}`} ref={index === new Date().getHours() ? hourRef : null}>
                            <div className={`${styles.bookingBodyDateTableContentItem}`}>
                              <p className={`${styles.bookingBodyDateTableContentItemHour}`}>{hour}</p>
                            </div>
                            <div className={`${styles.bookingBodyDateTableContentItem} ${styles.bookingBodyDateTableContentItem24}`}>
                            </div>
                            <div className={`${styles.bookingBodyDateTableContentItem} ${styles.bookingBodyDateTableContentItem25}`}>
                              <div className={`${styles.bookingBodyDateTableContentItemDetails} ${styles.green}`} data-start-minute="29" style={{ height: `${(calculateDuration('11.30', '13.30') / 60) * 102}px`, marginTop: `${(30 / 60) * 102}px`}}>                
                                <Image className={`${styles.bookingBodyDateTableContentItemDetailsBackground}`} src={PatternSlash} placeholder='empty' alt='' />
                                <div className={`${styles.bookingClient}`}>
                                  <Image className={`${styles.bookingClientProfile}`} src={ProfileBookingSP3} placeholder='empty' alt='' />
                                  <p className={`${styles.bookingClientName}`}>Chyntia</p>
                                  <Link href="#" className={`${styles.bookingDetail}`}>
                                    <DotsThreeOutline className={`svgr-icon ${styles.bookingDetailIcon} ${styles.DotsThreeOutline}`} />
                                  </Link>
                                </div>
                                <div className={`${styles.bookingServices}`}>
                                  <p className={`${styles.bookingServicesName}`}>spa</p>
                                  <span className={styles.divider}></span>
                                  <p className={`${styles.bookingServicesDuration}`}>11.30-13.30</p>
                                </div>                              
                              </div>
                            </div>
                            <div className={`${styles.bookingBodyDateTableContentItem} ${styles.bookingBodyDateTableContentItem26}`}>
                            </div>
                            <div className={`${styles.bookingBodyDateTableContentItem} ${styles.bookingBodyDateTableContentItem27}`}>
                            </div>
                            <div className={`${styles.bookingBodyDateTableContentItem} ${styles.bookingBodyDateTableContentItem28}`}>
                            </div>
                            <div className={`${styles.bookingBodyDateTableContentItem} ${styles.bookingBodyDateTableContentItem29}`}>
                              <div className={`${styles.bookingBodyDateTableContentItemDetails} ${styles.red}`} data-start-minute="29" style={{ height: `${(calculateDuration('11.45', '12.59') / 60) * 102}px`, marginTop: `${(45 / 60) * 102}px`}}>                
                                <Image className={`${styles.bookingBodyDateTableContentItemDetailsBackground}`} src={PatternSlash} placeholder='empty' alt='' />
                                <div className={`${styles.bookingClient}`}>
                                  <Image className={`${styles.bookingClientProfile}`} src={ProfileBookingSP3} placeholder='empty' alt='' />
                                  <p className={`${styles.bookingClientName}`}>Annabella</p>
                                  <Link href="#" className={`${styles.bookingDetail}`}>
                                    <DotsThreeOutline className={`svgr-icon ${styles.bookingDetailIcon} ${styles.DotsThreeOutline}`} />
                                  </Link>
                                </div>
                                <div className={`${styles.bookingServices}`}>
                                  <p className={`${styles.bookingServicesName}`}>Hair Cut</p>
                                  <span className={styles.divider}></span>
                                  <p className={`${styles.bookingServicesDuration}`}>11.45-12.59</p>
                                </div>                              
                              </div>
                            </div>
                            <div className={`${styles.bookingBodyDateTableContentItem} ${styles.bookingBodyDateTableContentItem30}`}>
                            </div>
                            {isCurrentHour && (
                              <div className={`${styles.bookingNowTime}`} style={{ marginTop: `${(currentMinute / 60) * 102}px`}}>
                                <p className={styles.bookingNowTimeValue}>{bookingNowTimeValue}</p>
                              </div>
                            )}
                          </div>
                        );
                      }
                      
                      //Hour 12
                      if (index === 12) {
                        return (
                          <div className={className} key={hour} id={`hour${index}`} ref={index === new Date().getHours() ? hourRef : null}>
                            <div className={`${styles.bookingBodyDateTableContentItem}`}>
                              <p className={`${styles.bookingBodyDateTableContentItemHour}`}>{hour}</p>
                            </div>
                            <div className={`${styles.bookingBodyDateTableContentItem} ${styles.bookingBodyDateTableContentItem24}`}>
                              <div className={`${styles.bookingBodyDateTableContentItemDetails} ${styles.green}`} data-start-minute="29" style={{ height: `${(calculateDuration('12.29', '14.15') / 60) * 102}px`, marginTop: `${(29 / 60) * 102}px`}}>                
                                <Image className={`${styles.bookingBodyDateTableContentItemDetailsBackground}`} src={PatternSlash} placeholder='empty' alt='' />
                                <div className={`${styles.bookingClient}`}>
                                  <Image className={`${styles.bookingClientProfile}`} src={ProfileBookingSP2} placeholder='empty' alt='' />
                                  <p className={`${styles.bookingClientName}`}>Amelia</p>
                                  <Link href="#" className={`${styles.bookingDetail}`}>
                                    <DotsThreeOutline className={`svgr-icon ${styles.bookingDetailIcon} ${styles.DotsThreeOutline}`} />
                                  </Link>
                                </div>
                                <div className={`${styles.bookingServices}`}>
                                  <p className={`${styles.bookingServicesName}`}>spa</p>
                                  <span className={styles.divider}></span>
                                  <p className={`${styles.bookingServicesDuration}`}>12.29-14.15</p>
                                </div>                              
                              </div>
                            </div>
                            <div className={`${styles.bookingBodyDateTableContentItem} ${styles.bookingBodyDateTableContentItem25}`}>
                            </div>
                            <div className={`${styles.bookingBodyDateTableContentItem} ${styles.bookingBodyDateTableContentItem26}`}>
                            </div>
                            <div className={`${styles.bookingBodyDateTableContentItem} ${styles.bookingBodyDateTableContentItem27}`}>
                              <div className={`${styles.bookingBodyDateTableContentItemDetails} ${styles.orange}`} data-start-minute="43" style={{ height: `${(calculateDuration('12.43', '14.15') / 60) * 102}px`, marginTop: `${(43 / 60) * 102}px`}}>                
                                <Image className={`${styles.bookingBodyDateTableContentItemDetailsBackground}`} src={PatternSlash} placeholder='empty' alt='' />
                                <div className={`${styles.bookingClient}`}>
                                  <Image className={`${styles.bookingClientProfile}`} src={ProfileBookingSP5} placeholder='empty' alt='' />
                                  <p className={`${styles.bookingClientName}`}>Jamie Welson</p>
                                  <Link href="#" className={`${styles.bookingDetail}`}>
                                    <DotsThreeOutline className={`svgr-icon ${styles.bookingDetailIcon} ${styles.DotsThreeOutline}`} />
                                  </Link>
                                </div>  
                                <div className={`${styles.bookingServices}`}>
                                  <p className={`${styles.bookingServicesName}`}>spa</p>
                                  <span className={styles.divider}></span>
                                  <p className={`${styles.bookingServicesDuration}`}>12.29-14.15</p>
                                </div>              
                              </div>
                            </div>
                            <div className={`${styles.bookingBodyDateTableContentItem} ${styles.bookingBodyDateTableContentItem28}`}>
                            </div>
                            <div className={`${styles.bookingBodyDateTableContentItem} ${styles.bookingBodyDateTableContentItem29}`}>
                            </div>
                            <div className={`${styles.bookingBodyDateTableContentItem} ${styles.bookingBodyDateTableContentItem30}`}>
                            </div>
                            {isCurrentHour && (
                              <div className={`${styles.bookingNowTime}`} style={{ marginTop: `${(currentMinute / 60) * 102}px`}}>
                                <p className={styles.bookingNowTimeValue}>{bookingNowTimeValue}</p>
                              </div>
                            )}
                          </div>
                        );
                      }

                      return (
                        <div className={className} key={hour} id={`hour${index}`} ref={index === new Date().getHours() ? hourRef : null}>
                          <div className={`${styles.bookingBodyDateTableContentItem}`}>
                            <p className={`${styles.bookingBodyDateTableContentItemHour}`}>{hour}</p>
                          </div>
                          <div className={`${styles.bookingBodyDateTableContentItem} ${styles.bookingBodyDateTableContentItem24}`}>
                          </div>
                          <div className={`${styles.bookingBodyDateTableContentItem} ${styles.bookingBodyDateTableContentItem25}`}>
                          </div>
                          <div className={`${styles.bookingBodyDateTableContentItem} ${styles.bookingBodyDateTableContentItem26}`}>
                          </div>
                          <div className={`${styles.bookingBodyDateTableContentItem} ${styles.bookingBodyDateTableContentItem27}`}>
                          </div>
                          <div className={`${styles.bookingBodyDateTableContentItem} ${styles.bookingBodyDateTableContentItem28}`}>
                          </div>
                          <div className={`${styles.bookingBodyDateTableContentItem} ${styles.bookingBodyDateTableContentItem29}`}>
                          </div>
                          <div className={`${styles.bookingBodyDateTableContentItem} ${styles.bookingBodyDateTableContentItem30}`}>
                          </div>
                          {isCurrentHour && (
                            <div className={`${styles.bookingNowTime}`} style={{ marginTop: `${(currentMinute / 60) * 102}px`}}>
                              <p className={styles.bookingNowTimeValue}>{bookingNowTimeValue}</p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : (
              <div className={`${styles.bookingBodyListView}`}>
                <div className={`${styles.bookingBodyListViewItem} ${styles.babyblue}`}>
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
                <div className={`${styles.bookingBodyListViewItem} ${styles.orange}`}>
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
                <div className={`${styles.bookingBodyListViewItem} ${styles.green}`}>
                  <div className={`${styles.bookingClientWrapper}`}>
                    <div className={`${styles.bookingClient}`}>
                      <Image className={`${styles.bookingClientProfile}`} src={ProfileBookingSP2} placeholder='empty' alt='' />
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
                <div className={`${styles.bookingBodyListViewItem} ${styles.babyblue}`}>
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
                <div className={`${styles.bookingBodyListViewItem} ${styles.red}`}>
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
                <div className={`${styles.bookingBodyListViewItem} ${styles.blue}`}>
                  <div className={`${styles.bookingClientWrapper}`}>
                    <div className={`${styles.bookingClient}`}>
                      <Image className={`${styles.bookingClientProfile}`} src={ProfileBookingSP2} placeholder='empty' alt='' />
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
                <div className={`${styles.bookingBodyListViewItem} ${styles.babyblue}`}>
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
                <div className={`${styles.bookingBodyListViewItem} ${styles.green}`}>
                  <div className={`${styles.bookingClientWrapper}`}>
                    <div className={`${styles.bookingClient}`}>
                      <Image className={`${styles.bookingClientProfile}`} src={ProfileBookingSP2} placeholder='empty' alt='' />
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
                <div className={`${styles.bookingBodyListViewItem} ${styles.orange}`}>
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
            )}
          </div>
        </div>
        {/* End of : Booking Section Service Provider */}
      </section>
      {/* End of : Layout Service Provider */}

      {/* Start Of : Modal Rescheduled  */}
      <Modal show={ModalDatePicker} onHide={handleModalDatePickerClose} animation={true} centered={true} 
        dialogClassName={`${styles.modalBootstrap} ${styles.modalDatePicker}`}
        contentClassName={`${styles.modalDatePickerContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.modalDatePickerWrapper}`}>
          <div className={styles.modalHeader}>
            <h4>Calendar</h4>
            <button className={styles.modalClose} onClick={() =>{handleModalDatePickerClose()}}>
              <IconXMark24x24 className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark24x24}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentDatePicker} ${"modalContentDate"}`}>
              <DateRange
                editableDateInputs={true}
                onChange={item => setSelectedDate([{
                  startDate: item.selection.startDate || new Date(),
                  endDate: item.selection.endDate || new Date(),
                  key: 'selection'
                }])}
                moveRangeOnFirstSelection={false}
                ranges={selectedDate.map(date => ({
                  startDate: date.startDate || new Date(),
                  endDate: date.endDate,
                  key: 'selection'
                }))}
              />
              <Button href="#" variant="dark" onClick={() =>{handleModalDatePickerClose()}} className={`${styles.rescheduleSubmit}`}>Save Changes</Button>
            </div>
          </div>
        </div>        
      </Modal>
      {/* End Of : Modal Rescheduled  */}
      
      {/* Start Of : Modal Filter  */}
      <Modal show={ModalFilter} onHide={handleModalFilterClose} animation={true} centered={true} 
        dialogClassName={`${styles.modalBootstrap} ${styles.modalFilter}`}
        contentClassName={`${styles.modalFilterContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.modalFilterWrapper}`}>
          <div className={styles.modalHeader}>
            <h4>Filter</h4>
            <button className={styles.modalClose} onClick={() =>{handleModalFilterClose()}}>
              <IconXMark24x24 className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark24x24}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentFilter}`}>
              <div className={`${styles.filterGroups}`}>
                <div className={`${styles.filterItems}`}>
                  <div className={`${styles.filterItemsHeader}`}>
                    <p className={styles.filterItemsHeaderTitle}>Service</p>
                    <Link href="#" className={styles.filterItemsHeaderLink} onClick={(e) =>{e.preventDefault(); handleModalFilterClose(); handleModalFilterServicesShow();}}>View All</Link>
                  </div>                  
                  <div className={`${styles.filterItemsContent} ${styles.filterServices}`}>
                    <div className={`${styles.filterServicesItems}`}>
                      <input type="checkbox" name="filterServicesInput" id="ServiceHair" value="Hair" className={styles.filterServicesInput}/><label htmlFor="ServiceHair" className={styles.filterServicesLabel}>Hair</label>
                    </div>
                    <div className={`${styles.filterServicesItems}`}>
                      <input type="checkbox" name="filterServicesInput" id="ServiceWaxing" value="Waxing" className={styles.filterServicesInput}/><label htmlFor="ServiceWaxing" className={styles.filterServicesLabel}>Waxing</label>
                    </div>
                    <div className={`${styles.filterServicesItems}`}>
                      <input type="checkbox" name="filterServicesInput" id="ServiceNails" value="Nails" className={styles.filterServicesInput}/><label htmlFor="ServiceNails" className={styles.filterServicesLabel}>Nails</label>
                    </div>
                    <div className={`${styles.filterServicesItems}`}>
                      <input type="checkbox" name="filterServicesInput" id="ServiceBeauty" value="Beauty" className={styles.filterServicesInput}/><label htmlFor="ServiceBeauty" className={styles.filterServicesLabel}>Beauty</label>
                    </div>
                    <div className={`${styles.filterServicesItems}`}>
                      <input type="checkbox" name="filterServicesInput" id="ServiceBarbershop" value="Barbershop" className={styles.filterServicesInput}/><label htmlFor="ServiceBarbershop" className={styles.filterServicesLabel}>Barbershop</label>
                    </div>
                    <div className={`${styles.filterServicesItems}`}>
                      <input type="checkbox" name="filterServicesInput" id="ServiceEyebrows" value="Eyebrows" className={styles.filterServicesInput}/><label htmlFor="ServiceEyebrows" className={styles.filterServicesLabel}>Eyebrows</label>
                    </div>
                    <div className={`${styles.filterServicesItems}`}>
                      <input type="checkbox" name="filterServicesInput" id="ServiceMassage" value="Massage" className={styles.filterServicesInput}/><label htmlFor="ServiceMassage" className={styles.filterServicesLabel}>Massage</label>
                    </div>
                  </div>
                </div>
                <div className={`${styles.filterItems}`}>
                  <div className={`${styles.filterItemsHeader}`}>
                    <p className={styles.filterItemsHeaderTitle}>Employee</p>
                    <Link href="#" className={styles.filterItemsHeaderLink}>View All</Link>
                  </div>                  
                  <div className={`${styles.filterItemsContent} ${styles.filterEmployee}`}>
                    <div className={`${styles.filterEmployeeItems}`}>
                      <input type="checkbox" name="filterEmployeeInput" id="EmployeeAnneth" value="Anneth" className={styles.filterEmployeeInput}/>
                      <label htmlFor="EmployeeAnneth" className={styles.filterEmployeeLabel}>
                        <Image className={`${styles.filterEmployeeProfile}`} src={ProfileBookingSP1} placeholder='empty' alt='' />Anneth
                      </label>
                    </div>
                    <div className={`${styles.filterEmployeeItems}`}>
                      <input type="checkbox" name="filterEmployeeInput" id="EmployeeAngelia" value="Angelia" className={styles.filterEmployeeInput}/>
                      <label htmlFor="EmployeeAngelia" className={styles.filterEmployeeLabel}>
                        <Image className={`${styles.filterEmployeeProfile}`} src={ProfileBookingSP7} placeholder='empty' alt='' />Angelia
                      </label>
                    </div>
                    <div className={`${styles.filterEmployeeItems}`}>
                      <input type="checkbox" name="filterEmployeeInput" id="EmployeeAmelia" value="Amelia" className={styles.filterEmployeeInput}/>
                      <label htmlFor="EmployeeAmelia" className={styles.filterEmployeeLabel}>
                        <Image className={`${styles.filterEmployeeProfile}`} src={ProfileBookingSP2} placeholder='empty' alt='' />Amelia
                      </label>
                    </div>
                  </div>                  
                </div>
              </div>
              <Button href="#" variant="dark" onClick={() =>{handleModalFilterClose()}} className={`${styles.rescheduleSubmit}`}>Apply</Button>
            </div>
          </div>
        </div>        
      </Modal>
      {/* End Of : Modal Filter  */}
      
      {/* Start Of : Modal Filter Services */}
      <Modal show={ModalFilterServices} onHide={handleModalFilterServicesClose} animation={true} centered={true} 
        dialogClassName={`${styles.modalBootstrap} ${styles.modalFilterServices}`}
        contentClassName={`${styles.modalFilterServicesContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.modalFilterServicesWrapper}`}>
          <div className={styles.modalHeader}>
            <div className={styles.modalHeaderTitle}>
              <ArrowLeft className={`svgr-icon ${styles.modalHeaderTitleBack} ${styles.ArrowLeft}`}  onClick={() =>{handleModalFilterServicesClose(); handleModalFilterShow();}}/>
              <h4>Service</h4>
            </div>
            <button className={styles.modalClose} onClick={() =>{handleModalFilterServicesClose()}}>
              <IconXMark24x24 className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark24x24}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentFilterServices}`}>
              <div className={`${styles.filterServicesGroups}`}>
                <div className={`${styles.filterServicesItems}`}>
                  <input type="checkbox" name="filterServicesInput" id="ServiceHairCut" value="HairCut" className={styles.filterServicesInput}/>
                  <label htmlFor="ServiceHairCut" className={styles.filterServicesLabel}>
                    <span className={styles.filterEmployeeLabelBox}>
                      <IconHaircut className={`svgr-icon ${styles.filterEmployeeLabelIcon} ${styles.IconHaircut}`}/>
                      Hair Cut
                    </span>                    
                    <span className={styles.checkBox}>
                      <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`}/>
                    </span>
                  </label>
                </div>
                <div className={`${styles.filterServicesItems}`}>
                  <input type="checkbox" name="filterServicesInput" id="ServiceWaxing" value="Waxing" className={styles.filterServicesInput}/>
                  <label htmlFor="ServiceWaxing" className={styles.filterServicesLabel}>
                    <span className={styles.filterEmployeeLabelBox}>
                      <IconWaxing className={`svgr-icon ${styles.filterEmployeeLabelIcon} ${styles.IconWaxing}`}/>
                      Waxing
                    </span>                                             
                    <span className={styles.checkBox}>
                      <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`}/>
                    </span>                    
                  </label>
                </div>
                <div className={`${styles.filterServicesItems}`}>
                  <input type="checkbox" name="filterServicesInput" id="ServiceNails" value="Nails" className={styles.filterServicesInput}/>
                  <label htmlFor="ServiceNails" className={styles.filterServicesLabel}>
                    <span className={styles.filterEmployeeLabelBox}>
                      <IconNails className={`svgr-icon ${styles.filterEmployeeLabelIcon} ${styles.IconNails}`}/>
                      Nails
                    </span>                       
                    <span className={styles.checkBox}>
                      <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`}/>
                    </span>                    
                  </label>
                </div>
                <div className={`${styles.filterServicesItems}`}>
                  <input type="checkbox" name="filterServicesInput" id="ServiceBeauty" value="Beauty" className={styles.filterServicesInput}/>
                  <label htmlFor="ServiceBeauty" className={styles.filterServicesLabel}>
                    <span className={styles.filterEmployeeLabelBox}>
                      <IconBeauty className={`svgr-icon ${styles.filterEmployeeLabelIcon} ${styles.IconBeauty}`}/>
                      Beauty
                    </span>                                        
                    <span className={styles.checkBox}>
                      <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`}/>
                    </span>                    
                  </label>
                </div>
                <div className={`${styles.filterServicesItems}`}>
                  <input type="checkbox" name="filterServicesInput" id="ServiceBarbershop" value="Barbershop" className={styles.filterServicesInput}/>
                  <label htmlFor="ServiceBarbershop" className={styles.filterServicesLabel}>
                    <span className={styles.filterEmployeeLabelBox}>
                      <IconBarbershop className={`svgr-icon ${styles.filterEmployeeLabelIcon} ${styles.IconBarbershop}`}/>
                      Barbershop
                    </span>                                        
                    <span className={styles.checkBox}>
                      <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`}/>
                    </span>                    
                  </label>
                </div>
                <div className={`${styles.filterServicesItems}`}>
                  <input type="checkbox" name="filterServicesInput" id="ServiceEyebrows" value="Eyebrows" className={styles.filterServicesInput}/>
                  <label htmlFor="ServiceEyebrows" className={styles.filterServicesLabel}>
                    <span className={styles.filterEmployeeLabelBox}>
                      <IconEyebrows className={`svgr-icon ${styles.filterEmployeeLabelIcon} ${styles.IconEyebrows}`}/>
                      Eyebrows
                    </span>                                        
                    <span className={styles.checkBox}>
                      <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`}/>
                    </span>                    
                  </label>
                </div>
                <div className={`${styles.filterServicesItems}`}>
                  <input type="checkbox" name="filterServicesInput" id="ServiceMassage" value="Massage" className={styles.filterServicesInput}/>
                  <label htmlFor="ServiceMassage" className={styles.filterServicesLabel}>
                    <span className={styles.filterEmployeeLabelBox}>
                      <IconMassage className={`svgr-icon ${styles.filterEmployeeLabelIcon} ${styles.IconMassage}`}/>
                      Massage
                    </span>                                        
                    <span className={styles.checkBox}>
                      <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`}/>
                    </span>                    
                  </label>                  
                </div>
                <div className={`${styles.filterServicesItems}`}>
                  <input type="checkbox" name="filterServicesInput" id="ServiceGym" value="Gym" className={styles.filterServicesInput}/>
                  <label htmlFor="ServiceGym" className={styles.filterServicesLabel}>
                    <span className={styles.filterEmployeeLabelBox}>
                      <IconGym className={`svgr-icon ${styles.filterEmployeeLabelIcon} ${styles.IconGym}`}/>
                      Gym
                    </span>                                        
                    <span className={styles.checkBox}>
                      <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`}/>
                    </span>                    
                  </label>                  
                </div>
              </div>
              <Button href="#" variant="dark" onClick={() =>{handleModalFilterServicesClose(); handleModalFilterShow();}} className={`${styles.rescheduleSubmit}`}>Apply</Button>
            </div>
          </div>
        </div>        
      </Modal>
      {/* End Of : Modal Filter Services */}
    </InnerLayout>
  )
}

export default Page