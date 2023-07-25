'use client'

import React, { useState, useEffect, useRef } from "react"
import InnerLayout from '../../components/layout'
import { Button, Container, Row, Col, Tab, Tabs, Nav, Modal } from 'react-bootstrap'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'

//DatePicker
import { DateRange } from 'react-date-range';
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

  //for modal pop up 
  const [ModalDatePicker, setModalDatePicker] = useState(false);
  const handleModalDatePickerClose = () => setModalDatePicker(false);
  const handleModalDatePickerShow = () => setModalDatePicker(true);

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
        <div className={`${styles.booking} ${styles.bookingServiceProvider}`}>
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
                  <Link href="#" className={`${styles.bookingHeaderFilterItem}`}>
                    <IconRows className={`svgr-icon ${styles.bookingHeaderFilterItemIcon} ${styles.IconRows}`} />  
                    <span className={styles.bookingHeaderFilterItemLabel}>View as list</span>            
                  </Link>
                  <Link href="#" className={`${styles.bookingHeaderFilterItem}`}>
                    <IconFilter className={`svgr-icon ${styles.bookingHeaderFilterItemIcon} ${styles.IconFilter}`} />  
                    <span className={styles.bookingHeaderFilterItemLabel}>Filter</span>            
                  </Link>
                </div>
              </div>
            </div>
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
                <div className={`${styles.bookingBodyDateTableContentWrapper}`}>
                  {[...Array(24)].map((_, index) => {
                    const hour = index.toString().padStart(2, '0') + ':00';
                    const className = `${styles.bookingBodyDateTableContentGroups} ${styles[`bookingBodyDateTableContentGroups${index.toString().padStart(2, '0')}`]}`;
                    
                    //Hour 10
                    if (index === 10) {
                      return (
                        <div className={className} key={hour}>
                          <div className={`${styles.bookingBodyDateTableContentItem}`}>
                            <p className={`${styles.bookingBodyDateTableContentItemHour}`}>{hour}</p>
                          </div>
                          <div className={`${styles.bookingBodyDateTableContentItem} ${styles.bookingBodyDateTableContentItem24}`}>
                            <div className={`${styles.bookingBodyDateTableContentItemDetails} ${styles.babyblue}`} data-start-minute="29" style={{ height: `${(calculateDuration('10.00', '11.30') / 60) * 102}px`, marginTop: `${(1 / 60) * 102}px`}}>                
                              <Image className={`${styles.bookingBodyDateTableContentItemDetailsBackground}`} src={PatternSlash} placeholder='empty' alt='' />
                              <div className={`${styles.bookingClient}`}>
                                <Image className={`${styles.bookingClientProfile}`} src={ProfileBookingSP1} placeholder='empty' alt='' />
                                <p className={`${styles.bookingClientName}`}>Annethesia</p>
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
                                <p className={`${styles.bookingClientName}`}>Rebecca</p>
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
                        </div>
                      );
                    }
                    //Hour 11
                    if (index === 11) {
                      return (
                        <div className={className} key={hour}>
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
                        </div>
                      );
                    }
                    
                    //Hour 12
                    if (index === 12) {
                      return (
                        <div className={className} key={hour}>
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
                        </div>
                      );
                    }

                    return (
                      <div className={className} key={hour}>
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
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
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
    </InnerLayout>
  )
}

export default Page