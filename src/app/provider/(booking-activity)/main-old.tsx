'use client'

import React, { useState, useEffect, useRef } from "react"
import { Button, Container, Row, Col, Tab, Tabs, Nav, Modal } from 'react-bootstrap'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'
import { useSearchParams } from "next/navigation"

//DatePicker
import { Calendar, DateRange, DateRangeProps } from 'react-date-range';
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

import IconHaircut from '@/assets/images/icons/IconHaircut.svg'
import IconNails from '@/assets/images/icons/IconNails.svg'
import IconWaxing from '@/assets/images/icons/IconWaxing.svg'
import IconBeauty from '@/assets/images/icons/IconBeauty.svg'
import IconBarbershop from '@/assets/images/icons/IconBarbershop.svg'
import IconEyebrows from '@/assets/images/icons/IconEyebrows.svg'
import IconMassage from '@/assets/images/icons/IconMassage.svg'
import IconGym from '@/assets/images/icons/IconGym.svg'
import IconCheck from '@/assets/images/icons/IconCheck.svg'
import IllustrationDateEmpty from '@/assets/images/icons/IllustrationDateEmpty.svg'

import moment from "moment"
import { Session } from "next-auth"
import { callAPI } from "@/lib/axiosHelper"
import useFetch from "@/hooks/useFetch"

interface Props {
  session: Session
}

const Page = ({ session }: Props) => {
  //fetch state
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')
  const [data, setData] = useState<any[]>([])

  //handle 'empty' query string
  const searchParams = useSearchParams()
  const [isEmpty, setIsEmpty] = useState(!!(searchParams && (searchParams.get('empty') || '') == 'true'));

  //for datepicker
  const [date, setDate] = useState<Date>(new Date());
  const [temporaryDate, setTemporaryDate] = useState<Date>(new Date());

  const day = date.toLocaleString('default', { day: 'numeric' });
  const month = date.toLocaleString('default', { month: 'long' });
  const year = date.getFullYear();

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
  const handleModalDatePickerClose = () => {
    setModalDatePicker(false)

    if (!moment(temporaryDate).isSame(date)) {
      setTemporaryDate(date)
    }
  }
  const handleModalDatePickerShow = () => setModalDatePicker(true);

  //for modal pop up Filter
  const [ModalFilter, setModalFilter] = useState(false);
  const handleModalFilterClose = () => setModalFilter(false);
  const handleModalFilterShow = () => setModalFilter(true);

  //for modal pop up Filter Services
  const [ModalFilterServices, setModalFilterServices] = useState(false);
  const handleModalFilterServicesClose = () => setModalFilterServices(false);
  const handleModalFilterServicesShow = () => setModalFilterServices(true);

  //for modal pop up Filter Employee
  const [ModalFilterEmployee, setModalFilterEmployee] = useState(false);
  const handleModalFilterEmployeeClose = () => setModalFilterEmployee(false);
  const handleModalFilterEmployeeShow = () => setModalFilterEmployee(true);

  //for modal pop up booking detail
  const [ModalBookingDetail, setModalBookingDetail] = useState(false);
  const handleModalBookingDetailClose = () => setModalBookingDetail(false);
  const handleModalBookingDetailShow = () => setModalBookingDetail(true);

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

  //use effect to scroll hour now
  useEffect(() => {
    const currentHourMinus1 = currentHour - 1;
    const currentHourElement = document.getElementById(`hour${currentHourMinus1}`);
    if (currentHourElement) {
      const wrapper = document.getElementById(`bookingDateTableView`);
      if (wrapper) {
        const targetScrollTop = currentHourElement.offsetTop - wrapper.offsetTop;
        const duration = 500; // milliseconds
        let start: number | null = null;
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

  //for update line hour now every minute
  useEffect(() => {
    const intervalId = setInterval(() => {
      const now = new Date();
      const currentHour = now.getHours();
      const currentMinute = now.getMinutes();
      setBookingNowTimeValue(`${currentHour.toString().padStart(2, '0')}:${currentMinute.toString().padStart(2, '0')}`);
    }, 60000); // update every minute

    return () => clearInterval(intervalId);
  }, []);


  // for checkbox inside modal
  // for the checkbox value of service
  const [filterServices, setFilterServices] = useState({
    HairCut: false,
    Waxing: false,
    Nails: false,
    Beauty: false,
    Barbershop: false,
    Eyebrows: false,
    Massage: false,
    Gym: false
  });

  // for the checkbox value of employee
  const [filterEmployee, setFilterEmployee] = useState({
    Anneth: false,
    Angelia: false,
    Amelia: false,
    Chyntia: false,
    Rebecca: false,
    JamieWelson: false,
    MandyPierce: false,
  });

  const { error: filtersError, ok: filtersOK, data: filtersData, loading: filtersLoading } = useFetch('/partner-homepage/filters', 'POST', { id_partner: session.user.id }, true)

  // Fetch the data on date changes
  useEffect(() => {
    (async () => {
      // Reset the error message
      setError('')

      // Prepare our payload
      const payload = {
        id_partner: session.user.id,
        start_date: moment(date).format('YYYY-MM-DD'),
        end_date: moment(date).format('YYYY-MM-DD'),
        // "id_partner_service": [
        //   1,
        //   2,
        //   3
        // ],
        // "id_staff": [
        //   1,
        //   2,
        //   3
        // ]
      }

      // Enable our loading indicator
      setLoading(true)

      // Let's hit the API
      const { status, data: result, ok, error } = await callAPI('/partner-homepage/booking', 'POST', payload, true)

      // Disable our loading indicator
      setLoading(false)

      // You just need the 'ok' indicator to detect is it success or not
      if (ok && result?.length >= 0) {
        setData(result)
      } else {
        // Set our error state
        setError(error || 'Unknown error')
      }
    })()
  }, [date])



  return (
    <>
      {/* Start of : Booking Section Service Provider */}
      <div className={`${styles.booking} ${styles.bookingServiceProvider} ${showDateTable ? styles.bookingServiceProviderDateTable : styles.bookingServiceList}`}>
        <div className={`${styles.bookingWrapper}`}>
          <div className={`${styles.bookingHeader}`}>
            <div className={`${styles.bookingHeaderLeft}`}>
              <Link href="#" className={`${styles.bookingHeaderMonthYear}`} onClick={(e) => { e.preventDefault(); handleModalDatePickerShow(); }}>
                <p className={`${styles.bookingHeaderMonthYearValue}`}><span className={styles.year}>{day}</span> {month} <span className={styles.year}>{year}</span></p>
                <CaretDown className={`svgr-icon ${styles.bookingHeaderMonthYearSrc} ${styles.CaretDown}`} />
              </Link>
              {!isEmpty && (
                <div className={styles.bookingHeaderLeftFilter}>
                  <Link href="#" className={`${styles.bookingHeaderFilterItem} ${styles.bookingHeaderFilterClear}`}>Clear Filter</Link>
                  <Link href="#" className={styles.bookingHeaderFilterItem}>
                    Waxing
                    <IconXMark className={`svgr-icon ${styles.bookingHeaderFilterItemDelete} ${styles.IconXMark}`} />
                  </Link>
                  <Link href="#" className={styles.bookingHeaderFilterItem}>
                    Angelia
                    <IconXMark className={`svgr-icon ${styles.bookingHeaderFilterItemDelete} ${styles.IconXMark}`} />
                  </Link>
                </div>
              )}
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
                <Link href="#" className={`${styles.bookingHeaderFilterItem}`} onClick={(e) => { e.preventDefault(); handleModalFilterShow(); }}>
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
                {Array.from({ length: 3 }, (_, number) => {
                  const newDate = new Date()
                  newDate.setDate(date.getDate() - (3 - number))

                  return (
                    <div
                      key={`prev-day-${number}`}
                      className={`${styles.bookingBodyDateTableHeaderItem}`}
                    >
                      <div
                        onClick={() => !loading && setDate(newDate)}
                        style={{ cursor: loading ? 'default' : 'pointer' }}
                      >
                        <p className={`${styles.bookingBodyDateTableHeaderItemDateNumber}`}>{newDate.toLocaleString('default', { day: '2-digit' })}</p>
                        <p className={`${styles.bookingBodyDateTableHeaderItemDateDay}`}>{newDate.toLocaleString('default', { weekday: 'short' })}</p>
                      </div>
                    </div>
                  )
                })}
                <div className={`${styles.bookingBodyDateTableHeaderItem} ${styles.active}`}>
                  <p className={`${styles.bookingBodyDateTableHeaderItemDateNumber}`}>{date.toLocaleString('default', { day: '2-digit' })}</p>
                  <p className={`${styles.bookingBodyDateTableHeaderItemDateDay}`}>{date.toLocaleString('default', { weekday: 'short' })}</p>
                </div>
                {Array.from({ length: 3 }, (_, number) => {
                  const newDate = new Date()
                  newDate.setDate(date.getDate() + (number + 1))

                  return (
                    <div
                      key={`next-day-${number}`}
                      className={`${styles.bookingBodyDateTableHeaderItem}`}
                    >
                      <div
                        onClick={() => !loading && setDate(newDate)}
                        style={{ cursor: loading ? 'default' : 'pointer' }}
                      >
                        <p className={`${styles.bookingBodyDateTableHeaderItemDateNumber}`}>{newDate.toLocaleString('default', { day: '2-digit' })}</p>
                        <p className={`${styles.bookingBodyDateTableHeaderItemDateDay}`}>{newDate.toLocaleString('default', { weekday: 'short' })}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
              <div className={`${styles.bookingBodyDateTableContent}`}>
                {/* Is loading for table view */}
                {(loading || filtersLoading) ? (
                  <>
                    <div className={`${styles.bookingBodyDateTableContentWrapper}`} id="bookingDateTableView">
                      {[...Array(24)].map((_, index) => {
                        const hour = index.toString().padStart(2, '0') + ':00';
                        const className = `${styles.bookingBodyDateTableContentGroups} ${styles[`bookingBodyDateTableContentGroups${index.toString().padStart(2, '0')}`]}`;
                        const isCurrentHour = index === new Date().getHours();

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
                              <div className={`${styles.bookingNowTime}`} style={{ marginTop: `${(currentMinute / 60) * 102}px` }}>
                                <p className={styles.bookingNowTimeValue}>{bookingNowTimeValue}</p>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                    <div className={`${styles.bookingBodyDateTableContentEmpty}`}>
                      <IllustrationDateEmpty className={`svgr-icon ${styles.bookingBodyDateTableContentEmptyIllustration} ${styles.IllustrationDateEmpty}`} />
                      <div className={`${styles.bookingBodyDateTableContentEmptyContent}`}>
                        <h4 className={`${styles.bookingBodyDateTableContentEmptyContentTitle}`}>Hang tight, we're getting your upcoming bookings</h4>
                        <p className={`${styles.bookingBodyDateTableContentEmptyContentSubtitle}`}>Stay tuned, your upcoming bookings are just around the digital corner!</p>
                      </div>
                    </div>
                  </>
                ) : ((error || filtersError) ? (
                  <>
                    <div className={`${styles.bookingBodyDateTableContentWrapper}`} id="bookingDateTableView">
                      {[...Array(24)].map((_, index) => {
                        const hour = index.toString().padStart(2, '0') + ':00';
                        const className = `${styles.bookingBodyDateTableContentGroups} ${styles[`bookingBodyDateTableContentGroups${index.toString().padStart(2, '0')}`]}`;
                        const isCurrentHour = index === new Date().getHours();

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
                              <div className={`${styles.bookingNowTime}`} style={{ marginTop: `${(currentMinute / 60) * 102}px` }}>
                                <p className={styles.bookingNowTimeValue}>{bookingNowTimeValue}</p>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                    <div className={`${styles.bookingBodyDateTableContentEmpty}`}>
                      <IllustrationDateEmpty className={`svgr-icon ${styles.bookingBodyDateTableContentEmptyIllustration} ${styles.IllustrationDateEmpty}`} />
                      <div className={`${styles.bookingBodyDateTableContentEmptyContent}`}>
                        <h4 className={`${styles.bookingBodyDateTableContentEmptyContentTitle}`}>Oops, we hit a snag! Unable to fetch your upcoming bookings at the moment.</h4>
                        <p className={`${styles.bookingBodyDateTableContentEmptyContentSubtitle}`}>Don't worry, our team is on it. Please try refreshing the page, and we'll have your bookings back on track soon!</p>
                      </div>
                    </div>
                  </>
                ) : (
                  data.length ? (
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
                                <div onClick={(e) => { e.preventDefault(); handleModalBookingDetailShow(); }} className={`${styles.bookingBodyDateTableContentItemDetails} ${styles.babyblue}`} data-start-minute="29" style={{ height: `${(calculateDuration('10.00', '11.30') / 60) * 102}px`, marginTop: `${(1 / 60) * 102}px` }}>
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
                                <div onClick={(e) => { e.preventDefault(); handleModalBookingDetailShow(); }} className={`${styles.bookingBodyDateTableContentItemDetails} ${styles.blue}`} data-start-minute="29" style={{ height: `${(calculateDuration('10.29', '12.24') / 60) * 102}px`, marginTop: `${(29 / 60) * 102}px` }}>
                                  <Image className={`${styles.bookingBodyDateTableContentItemDetailsBackground}`} src={PatternSlash} placeholder='empty' alt='' />
                                  <div className={`${styles.bookingClient}`}>
                                    <Image className={`${styles.bookingClientProfile}`} src={ProfileBookingSP4} placeholder='empty' alt='' />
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
                                <div onClick={(e) => { e.preventDefault(); handleModalBookingDetailShow(); }} className={`${styles.bookingBodyDateTableContentItemDetails} ${styles.babyblue}`} data-start-minute="43" style={{ height: `${(calculateDuration('10.00', '11.30') / 60) * 102}px`, marginTop: `${(1 / 60) * 102}px` }}>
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
                                <div className={`${styles.bookingNowTime}`} style={{ marginTop: `${(currentMinute / 60) * 102}px` }}>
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
                                <div onClick={(e) => { e.preventDefault(); handleModalBookingDetailShow(); }} className={`${styles.bookingBodyDateTableContentItemDetails} ${styles.green}`} data-start-minute="29" style={{ height: `${(calculateDuration('11.30', '13.30') / 60) * 102}px`, marginTop: `${(30 / 60) * 102}px` }}>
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
                                <div onClick={(e) => { e.preventDefault(); handleModalBookingDetailShow(); }} className={`${styles.bookingBodyDateTableContentItemDetails} ${styles.red}`} data-start-minute="29" style={{ height: `${(calculateDuration('11.45', '12.59') / 60) * 102}px`, marginTop: `${(45 / 60) * 102}px` }}>
                                  <Image className={`${styles.bookingBodyDateTableContentItemDetailsBackground}`} src={PatternSlash} placeholder='empty' alt='' />
                                  <div className={`${styles.bookingClient}`}>
                                    <Image className={`${styles.bookingClientProfile}`} src={ProfileBookingSP7} placeholder='empty' alt='' />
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
                                <div className={`${styles.bookingNowTime}`} style={{ marginTop: `${(currentMinute / 60) * 102}px` }}>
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
                                <div onClick={(e) => { e.preventDefault(); handleModalBookingDetailShow(); }} className={`${styles.bookingBodyDateTableContentItemDetails} ${styles.green}`} data-start-minute="29" style={{ height: `${(calculateDuration('12.29', '14.15') / 60) * 102}px`, marginTop: `${(29 / 60) * 102}px` }}>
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
                                <div onClick={(e) => { e.preventDefault(); handleModalBookingDetailShow(); }} className={`${styles.bookingBodyDateTableContentItemDetails} ${styles.orange}`} data-start-minute="43" style={{ height: `${(calculateDuration('12.43', '14.15') / 60) * 102}px`, marginTop: `${(43 / 60) * 102}px` }}>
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
                                <div className={`${styles.bookingNowTime}`} style={{ marginTop: `${(currentMinute / 60) * 102}px` }}>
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
                              <div className={`${styles.bookingNowTime}`} style={{ marginTop: `${(currentMinute / 60) * 102}px` }}>
                                <p className={styles.bookingNowTimeValue}>{bookingNowTimeValue}</p>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <>
                      {/* Is empty for table view */}
                      <div className={`${styles.bookingBodyDateTableContentWrapper}`} id="bookingDateTableView">
                        {[...Array(24)].map((_, index) => {
                          const hour = index.toString().padStart(2, '0') + ':00';
                          const className = `${styles.bookingBodyDateTableContentGroups} ${styles[`bookingBodyDateTableContentGroups${index.toString().padStart(2, '0')}`]}`;
                          const isCurrentHour = index === new Date().getHours();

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
                                <div className={`${styles.bookingNowTime}`} style={{ marginTop: `${(currentMinute / 60) * 102}px` }}>
                                  <p className={styles.bookingNowTimeValue}>{bookingNowTimeValue}</p>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                      <div className={`${styles.bookingBodyDateTableContentEmpty}`}>
                        <IllustrationDateEmpty className={`svgr-icon ${styles.bookingBodyDateTableContentEmptyIllustration} ${styles.IllustrationDateEmpty}`} />
                        <div className={`${styles.bookingBodyDateTableContentEmptyContent}`}>
                          <h4 className={`${styles.bookingBodyDateTableContentEmptyContentTitle}`}>You don’t have any upcoming bookings</h4>
                          <p className={`${styles.bookingBodyDateTableContentEmptyContentSubtitle}`}>Have fun making some! Any booking you make will show up here</p>
                        </div>
                        <Button href="#" variant="dark" className={`${styles.bookingBodyDateTableContentEmptyButton}`}>Invite Clients</Button>
                      </div>
                    </>
                  )))}
              </div>
            </div>
          ) : (
            <div className={`${styles.bookingBodyListView}`}>
              {/* Is empty for list view */}
              {isEmpty && (
                <div className={`${styles.bookingBodyListViewEmpty}`}>
                  <IllustrationDateEmpty className={`svgr-icon ${styles.bookingBodyListViewEmptyIllustration} ${styles.IllustrationDateEmpty}`} />
                  <div className={`${styles.bookingBodyListViewEmptyContent}`}>
                    <h4 className={`${styles.bookingBodyListViewEmptyContentTitle}`}>You don’t have any upcoming bookings</h4>
                    <p className={`${styles.bookingBodyListViewEmptyContentSubtitle}`}>Have fun making some! Any booking you make will show up here</p>
                  </div>
                  <Button href="#" variant="dark" className={`${styles.bookingBodyListViewEmptyButton}`}>Invite Clients</Button>
                </div>
              )}

              {/* Is not empty for list view */}
              {!isEmpty && (
                <div className={`${styles.bookingBodyListViewWrapper}`}>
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
          )}
        </div>
      </div>
      {/* End of : Booking Section Service Provider */}

      {/* Start Of : Modal Rescheduled  */}
      <Modal show={ModalDatePicker} onHide={handleModalDatePickerClose} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.modalDatePicker}`}
        contentClassName={`${styles.modalDatePickerContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.modalDatePickerWrapper}`}>
          <div className={styles.modalHeader}>
            <h4>Calendar</h4>
            <button className={styles.modalClose} onClick={() => { handleModalDatePickerClose() }}>
              <IconXMark className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentDatePicker} ${"modalContentDate"}`}>
              <Calendar
                months={1}
                direction="horizontal"
                date={temporaryDate}
                onChange={date => setTemporaryDate(date)}
              />
              <Button href="#" variant="dark" onClick={() => {
                setDate(temporaryDate)
                handleModalDatePickerClose()
              }} className={`${styles.rescheduleSubmit}`}>Save Changes</Button>
            </div>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Rescheduled  */}

      {/* Start Of : Modal Filter  */}
      <Modal show={ModalFilter} onHide={handleModalFilterClose} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.modalFilter}`}
        contentClassName={`${styles.modalFilterContainer}`}
        filterServices={filterServices} setFilterServices={setFilterServices}
        filterEmployee={filterEmployee} setFilterEmployee={setFilterEmployee} >
        <div className={`${styles.modalWrapper} ${styles.modalFilterWrapper}`}>
          <div className={styles.modalHeader}>
            <h4>Filter</h4>
            <button className={styles.modalClose} onClick={() => { handleModalFilterClose() }}>
              <IconXMark className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentFilter}`}>
              <div className={`${styles.filterGroups}`}>
                <div className={`${styles.filterItems}`}>
                  <div className={`${styles.filterItemsHeader}`}>
                    <p className={styles.filterItemsHeaderTitle}>Service</p>
                    <Link href="#" className={styles.filterItemsHeaderLink} onClick={(e) => { e.preventDefault(); handleModalFilterClose(); handleModalFilterServicesShow(); }}>View All</Link>
                  </div>
                  <div className={`${styles.filterItemsContent} ${styles.filterServices}`}>
                    <div className={`${styles.filterServicesItems}`}>
                      <input type="checkbox" name="filterServicesInput" id="ServiceHairCut" value="HairCut" className={styles.filterServicesInput} checked={filterServices.HairCut} onChange={(e) => setFilterServices({ ...filterServices, HairCut: e.target.checked })} /><label htmlFor="ServiceHairCut" className={styles.filterServicesLabel}>Hair Cut</label>
                    </div>
                    <div className={`${styles.filterServicesItems}`}>
                      <input type="checkbox" name="filterServicesInput" id="ServiceWaxing" value="Waxing" className={styles.filterServicesInput} checked={filterServices.Waxing} onChange={(e) => setFilterServices({ ...filterServices, Waxing: e.target.checked })} /><label htmlFor="ServiceWaxing" className={styles.filterServicesLabel}>Waxing</label>
                    </div>
                    <div className={`${styles.filterServicesItems}`}>
                      <input type="checkbox" name="filterServicesInput" id="ServiceNails" value="Nails" className={styles.filterServicesInput} checked={filterServices.Nails} onChange={(e) => setFilterServices({ ...filterServices, Nails: e.target.checked })} /><label htmlFor="ServiceNails" className={styles.filterServicesLabel}>Nails</label>
                    </div>
                    <div className={`${styles.filterServicesItems}`}>
                      <input type="checkbox" name="filterServicesInput" id="ServiceBeauty" value="Beauty" className={styles.filterServicesInput} checked={filterServices.Beauty} onChange={(e) => setFilterServices({ ...filterServices, Beauty: e.target.checked })} /><label htmlFor="ServiceBeauty" className={styles.filterServicesLabel}>Beauty</label>
                    </div>
                    <div className={`${styles.filterServicesItems}`}>
                      <input type="checkbox" name="filterServicesInput" id="ServiceBarbershop" value="Barbershop" className={styles.filterServicesInput} checked={filterServices.Barbershop} onChange={(e) => setFilterServices({ ...filterServices, Barbershop: e.target.checked })} /><label htmlFor="ServiceBarbershop" className={styles.filterServicesLabel}>Barbershop</label>
                    </div>
                    <div className={`${styles.filterServicesItems}`}>
                      <input type="checkbox" name="filterServicesInput" id="ServiceEyebrows" value="Eyebrows" className={styles.filterServicesInput} checked={filterServices.Eyebrows} onChange={(e) => setFilterServices({ ...filterServices, Eyebrows: e.target.checked })} /><label htmlFor="ServiceEyebrows" className={styles.filterServicesLabel}>Eyebrows</label>
                    </div>
                    <div className={`${styles.filterServicesItems}`}>
                      <input type="checkbox" name="filterServicesInput" id="ServiceMassage" value="Massage" className={styles.filterServicesInput} checked={filterServices.Massage} onChange={(e) => setFilterServices({ ...filterServices, Massage: e.target.checked })} /><label htmlFor="ServiceMassage" className={styles.filterServicesLabel}>Massage</label>
                    </div>
                  </div>
                </div>
                <div className={`${styles.filterItems}`}>
                  <div className={`${styles.filterItemsHeader}`}>
                    <p className={styles.filterItemsHeaderTitle}>Employee</p>
                    <Link href="#" className={styles.filterItemsHeaderLink} onClick={(e) => { e.preventDefault(); handleModalFilterClose(); handleModalFilterEmployeeShow(); }}>View All</Link>
                  </div>
                  <div className={`${styles.filterItemsContent} ${styles.filterEmployee}`}>
                    <div className={`${styles.filterEmployeeItems}`}>
                      <input type="checkbox" name="filterEmployeeInput" id="EmployeeAnneth" value="Anneth" className={styles.filterEmployeeInput} checked={filterEmployee.Anneth} onChange={(e) => setFilterEmployee({ ...filterEmployee, Anneth: e.target.checked })} />
                      <label htmlFor="EmployeeAnneth" className={styles.filterEmployeeLabel}>
                        <Image className={`${styles.filterEmployeeProfile}`} src={ProfileBookingSP1} placeholder='empty' alt='' />Anneth
                      </label>
                    </div>
                    <div className={`${styles.filterEmployeeItems}`}>
                      <input type="checkbox" name="filterEmployeeInput" id="EmployeeAngelia" value="Angelia" className={styles.filterEmployeeInput} checked={filterEmployee.Angelia} onChange={(e) => setFilterEmployee({ ...filterEmployee, Angelia: e.target.checked })} />
                      <label htmlFor="EmployeeAngelia" className={styles.filterEmployeeLabel}>
                        <Image className={`${styles.filterEmployeeProfile}`} src={ProfileBookingSP7} placeholder='empty' alt='' />Angelia
                      </label>
                    </div>
                    <div className={`${styles.filterEmployeeItems}`}>
                      <input type="checkbox" name="filterEmployeeInput" id="EmployeeAmelia" value="Amelia" className={styles.filterEmployeeInput} checked={filterEmployee.Amelia} onChange={(e) => setFilterEmployee({ ...filterEmployee, Amelia: e.target.checked })} />
                      <label htmlFor="EmployeeAmelia" className={styles.filterEmployeeLabel}>
                        <Image className={`${styles.filterEmployeeProfile}`} src={ProfileBookingSP2} placeholder='empty' alt='' />Amelia
                      </label>
                    </div>
                  </div>
                </div>
              </div>
              <Button href="#" variant="dark" onClick={() => { handleModalFilterClose() }} className={`${styles.rescheduleSubmit}`}>Apply</Button>
            </div>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Filter  */}

      {/* Start Of : Modal Filter Services */}
      <Modal show={ModalFilterServices} onHide={handleModalFilterServicesClose} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.modalFilterServices}`}
        contentClassName={`${styles.modalFilterServicesContainer}`}
        filterServices={filterServices} setFilterServices={setFilterServices} >
        <div className={`${styles.modalWrapper} ${styles.modalFilterServicesWrapper}`}>
          <div className={styles.modalHeader}>
            <div className={styles.modalHeaderTitle}>
              <ArrowLeft className={`svgr-icon ${styles.modalHeaderTitleBack} ${styles.ArrowLeft}`} onClick={() => { handleModalFilterServicesClose(); handleModalFilterShow(); }} />
              <h4>Service</h4>
            </div>
            <button className={styles.modalClose} onClick={() => { handleModalFilterServicesClose() }}>
              <IconXMark className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentFilterServices}`}>
              <div className={`${styles.filterServicesGroups}`}>
                <div className={`${styles.filterServicesItems}`}>
                  <input type="checkbox" name="filterServicesInput" id="ServiceHairCut" value="HairCut" className={styles.filterServicesInput} checked={filterServices.HairCut} onChange={(e) => setFilterServices({ ...filterServices, HairCut: e.target.checked })} />
                  <label htmlFor="ServiceHairCut" className={styles.filterServicesLabel}>
                    <span className={styles.filterEmployeeLabelBox}>
                      <IconHaircut className={`svgr-icon ${styles.filterEmployeeLabelIcon} ${styles.IconHaircut}`} />
                      Hair Cut
                    </span>
                    <span className={styles.checkBox}>
                      <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} />
                    </span>
                  </label>
                </div>
                <div className={`${styles.filterServicesItems}`}>
                  <input type="checkbox" name="filterServicesInput" id="ServiceWaxing" value="Waxing" className={styles.filterServicesInput} checked={filterServices.Waxing} onChange={(e) => setFilterServices({ ...filterServices, Waxing: e.target.checked })} />
                  <label htmlFor="ServiceWaxing" className={styles.filterServicesLabel}>
                    <span className={styles.filterEmployeeLabelBox}>
                      <IconWaxing className={`svgr-icon ${styles.filterEmployeeLabelIcon} ${styles.IconWaxing}`} />
                      Waxing
                    </span>
                    <span className={styles.checkBox}>
                      <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} />
                    </span>
                  </label>
                </div>
                <div className={`${styles.filterServicesItems}`}>
                  <input type="checkbox" name="filterServicesInput" id="ServiceNails" value="Nails" className={styles.filterServicesInput} checked={filterServices.Nails} onChange={(e) => setFilterServices({ ...filterServices, Nails: e.target.checked })} />
                  <label htmlFor="ServiceNails" className={styles.filterServicesLabel}>
                    <span className={styles.filterEmployeeLabelBox}>
                      <IconNails className={`svgr-icon ${styles.filterEmployeeLabelIcon} ${styles.IconNails}`} />
                      Nails
                    </span>
                    <span className={styles.checkBox}>
                      <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} />
                    </span>
                  </label>
                </div>
                <div className={`${styles.filterServicesItems}`}>
                  <input type="checkbox" name="filterServicesInput" id="ServiceBeauty" value="Beauty" className={styles.filterServicesInput} checked={filterServices.Beauty} onChange={(e) => setFilterServices({ ...filterServices, Beauty: e.target.checked })} />
                  <label htmlFor="ServiceBeauty" className={styles.filterServicesLabel}>
                    <span className={styles.filterEmployeeLabelBox}>
                      <IconBeauty className={`svgr-icon ${styles.filterEmployeeLabelIcon} ${styles.IconBeauty}`} />
                      Beauty
                    </span>
                    <span className={styles.checkBox}>
                      <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} />
                    </span>
                  </label>
                </div>
                <div className={`${styles.filterServicesItems}`}>
                  <input type="checkbox" name="filterServicesInput" id="ServiceBarbershop" value="Barbershop" className={styles.filterServicesInput} checked={filterServices.Barbershop} onChange={(e) => setFilterServices({ ...filterServices, Barbershop: e.target.checked })} />
                  <label htmlFor="ServiceBarbershop" className={styles.filterServicesLabel}>
                    <span className={styles.filterEmployeeLabelBox}>
                      <IconBarbershop className={`svgr-icon ${styles.filterEmployeeLabelIcon} ${styles.IconBarbershop}`} />
                      Barbershop
                    </span>
                    <span className={styles.checkBox}>
                      <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} />
                    </span>
                  </label>
                </div>
                <div className={`${styles.filterServicesItems}`}>
                  <input type="checkbox" name="filterServicesInput" id="ServiceEyebrows" value="Eyebrows" className={styles.filterServicesInput} checked={filterServices.Eyebrows} onChange={(e) => setFilterServices({ ...filterServices, Eyebrows: e.target.checked })} />
                  <label htmlFor="ServiceEyebrows" className={styles.filterServicesLabel}>
                    <span className={styles.filterEmployeeLabelBox}>
                      <IconEyebrows className={`svgr-icon ${styles.filterEmployeeLabelIcon} ${styles.IconEyebrows}`} />
                      Eyebrows
                    </span>
                    <span className={styles.checkBox}>
                      <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} />
                    </span>
                  </label>
                </div>
                <div className={`${styles.filterServicesItems}`}>
                  <input type="checkbox" name="filterServicesInput" id="ServiceMassage" value="Massage" className={styles.filterServicesInput} checked={filterServices.Massage} onChange={(e) => setFilterServices({ ...filterServices, Massage: e.target.checked })} />
                  <label htmlFor="ServiceMassage" className={styles.filterServicesLabel}>
                    <span className={styles.filterEmployeeLabelBox}>
                      <IconMassage className={`svgr-icon ${styles.filterEmployeeLabelIcon} ${styles.IconMassage}`} />
                      Massage
                    </span>
                    <span className={styles.checkBox}>
                      <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} />
                    </span>
                  </label>
                </div>
                <div className={`${styles.filterServicesItems}`}>
                  <input type="checkbox" name="filterServicesInput" id="ServiceGym" value="Gym" className={styles.filterServicesInput} checked={filterServices.Gym} onChange={(e) => setFilterServices({ ...filterServices, Gym: e.target.checked })} />
                  <label htmlFor="ServiceGym" className={styles.filterServicesLabel}>
                    <span className={styles.filterEmployeeLabelBox}>
                      <IconGym className={`svgr-icon ${styles.filterEmployeeLabelIcon} ${styles.IconGym}`} />
                      Gym
                    </span>
                    <span className={styles.checkBox}>
                      <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} />
                    </span>
                  </label>
                </div>
              </div>
              <Button href="#" variant="dark" onClick={() => { handleModalFilterServicesClose(); handleModalFilterShow(); }} className={`${styles.rescheduleSubmit}`}>Apply</Button>
            </div>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Filter Services */}

      {/* Start Of : Modal Filter Employee */}
      <Modal show={ModalFilterEmployee} onHide={handleModalFilterEmployeeClose} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.modalFilterEmployee}`}
        contentClassName={`${styles.modalFilterEmployeeContainer}`}
        filterEmployee={filterEmployee} setFilterEmployee={setFilterEmployee} >
        <div className={`${styles.modalWrapper} ${styles.modalFilterEmployeeWrapper}`}>
          <div className={styles.modalHeader}>
            <div className={styles.modalHeaderTitle}>
              <ArrowLeft className={`svgr-icon ${styles.modalHeaderTitleBack} ${styles.ArrowLeft}`} onClick={() => { handleModalFilterEmployeeClose(); handleModalFilterShow(); }} />
              <h4>Employee</h4>
            </div>
            <button className={styles.modalClose} onClick={() => { handleModalFilterEmployeeClose() }}>
              <IconXMark className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentFilterEmployee}`}>
              <div className={`${styles.filterEmployeeGroups}`}>
                <div className={`${styles.filterEmployeeItems}`}>
                  <input type="checkbox" name="filterEmployeeInput" id="EmployeeAnneth" value="Anneth" className={styles.filterEmployeeInput} checked={filterEmployee.Anneth} onChange={(e) => setFilterEmployee({ ...filterEmployee, Anneth: e.target.checked })} />
                  <label htmlFor="EmployeeAnneth" className={styles.filterEmployeeLabel}>
                    <span className={styles.filterEmployeeLabelBox}>
                      <Image className={`${styles.filterEmployeeLabelProfile}`} src={ProfileBookingSP1} placeholder='empty' alt='' />
                      Anneth
                    </span>
                    <span className={styles.checkBox}>
                      <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} />
                    </span>
                  </label>
                </div>
                <div className={`${styles.filterEmployeeItems}`}>
                  <input type="checkbox" name="filterEmployeeInput" id="EmployeeAngelia" value="Angelia" className={styles.filterEmployeeInput} checked={filterEmployee.Angelia} onChange={(e) => setFilterEmployee({ ...filterEmployee, Angelia: e.target.checked })} />
                  <label htmlFor="EmployeeAngelia" className={styles.filterEmployeeLabel}>
                    <span className={styles.filterEmployeeLabelBox}>
                      <Image className={`${styles.filterEmployeeLabelProfile}`} src={ProfileBookingSP7} placeholder='empty' alt='' />
                      Angelia
                    </span>
                    <span className={styles.checkBox}>
                      <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} />
                    </span>
                  </label>
                </div>
                <div className={`${styles.filterEmployeeItems}`}>
                  <input type="checkbox" name="filterEmployeeInput" id="EmployeeAmelia" value="Amelia" className={styles.filterEmployeeInput} checked={filterEmployee.Amelia} onChange={(e) => setFilterEmployee({ ...filterEmployee, Amelia: e.target.checked })} />
                  <label htmlFor="EmployeeAmelia" className={styles.filterEmployeeLabel}>
                    <span className={styles.filterEmployeeLabelBox}>
                      <Image className={`${styles.filterEmployeeLabelProfile}`} src={ProfileBookingSP2} placeholder='empty' alt='' />
                      Amelia
                    </span>
                    <span className={styles.checkBox}>
                      <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} />
                    </span>
                  </label>
                </div>
                <div className={`${styles.filterEmployeeItems}`}>
                  <input type="checkbox" name="filterEmployeeInput" id="EmployeeChyntia" value="Chyntia" className={styles.filterEmployeeInput} checked={filterEmployee.Chyntia} onChange={(e) => setFilterEmployee({ ...filterEmployee, Chyntia: e.target.checked })} />
                  <label htmlFor="EmployeeChyntia" className={styles.filterEmployeeLabel}>
                    <span className={styles.filterEmployeeLabelBox}>
                      <Image className={`${styles.filterEmployeeLabelProfile}`} src={ProfileBookingSP3} placeholder='empty' alt='' />
                      Chyntia
                    </span>
                    <span className={styles.checkBox}>
                      <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} />
                    </span>
                  </label>
                </div>
                <div className={`${styles.filterEmployeeItems}`}>
                  <input type="checkbox" name="filterEmployeeInput" id="EmployeeRebecca" value="Rebecca" className={styles.filterEmployeeInput} checked={filterEmployee.Rebecca} onChange={(e) => setFilterEmployee({ ...filterEmployee, Rebecca: e.target.checked })} />
                  <label htmlFor="EmployeeRebecca" className={styles.filterEmployeeLabel}>
                    <span className={styles.filterEmployeeLabelBox}>
                      <Image className={`${styles.filterEmployeeLabelProfile}`} src={ProfileBookingSP4} placeholder='empty' alt='' />
                      Rebecca
                    </span>
                    <span className={styles.checkBox}>
                      <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} />
                    </span>
                  </label>
                </div>
                <div className={`${styles.filterEmployeeItems}`}>
                  <input type="checkbox" name="filterEmployeeInput" id="EmployeeJamieWelson" value="JamieWelson" className={styles.filterEmployeeInput} checked={filterEmployee.JamieWelson} onChange={(e) => setFilterEmployee({ ...filterEmployee, JamieWelson: e.target.checked })} />
                  <label htmlFor="EmployeeJamieWelson" className={styles.filterEmployeeLabel}>
                    <span className={styles.filterEmployeeLabelBox}>
                      <Image className={`${styles.filterEmployeeLabelProfile}`} src={ProfileBookingSP5} placeholder='empty' alt='' />
                      Jamie Welson
                    </span>
                    <span className={styles.checkBox}>
                      <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} />
                    </span>
                  </label>
                </div>
                <div className={`${styles.filterEmployeeItems}`}>
                  <input type="checkbox" name="filterEmployeeInput" id="EmployeeMandyPierce" value="MandyPierce" className={styles.filterEmployeeInput} checked={filterEmployee.MandyPierce} onChange={(e) => setFilterEmployee({ ...filterEmployee, MandyPierce: e.target.checked })} />
                  <label htmlFor="EmployeeMandyPierce" className={styles.filterEmployeeLabel}>
                    <span className={styles.filterEmployeeLabelBox}>
                      <Image className={`${styles.filterEmployeeLabelProfile}`} src={ProfileBookingSP6} placeholder='empty' alt='' />
                      Mandy Pierce
                    </span>
                    <span className={styles.checkBox}>
                      <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} />
                    </span>
                  </label>
                </div>
              </div>
              <Button href="#" variant="dark" onClick={() => { handleModalFilterEmployeeClose(); handleModalFilterShow(); }} className={`${styles.rescheduleSubmit}`}>Apply</Button>
            </div>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Filter Employee */}

      {/* Start Of : Modal Booking Detail */}
      <Modal show={ModalBookingDetail} onHide={handleModalBookingDetailClose} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.modalBookingDetail}`}
        contentClassName={`${styles.modalBookingDetailContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.modalBookingDetailWrapper}`}>
          <div className={styles.modalHeader}>
            <div className={styles.modalHeaderTitle}>
              <h4>Booking Details</h4>
            </div>
            <button className={styles.modalClose} onClick={() => { handleModalBookingDetailClose() }}>
              <IconXMark className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentBookingDetail}`}>
              <div className={styles.bookingDetailProfile}>
                <div className={styles.bookingDetailProfileHeader}>
                  <p className={styles.bookingDetailProfileDate}>Today, 24 March 2023</p>
                  <p className={`${styles.bookingDetailProfileLabel} ${styles.confrimed}`}>Confrimed</p>
                </div>
                <div className={styles.bookingDetailProfileBody}>
                  <div className={styles.bookingDetailProfileBodyLeft}>
                    <Image className={`${styles.bookingDetailProfileBodyLeftProfile}`} src={ProfileBookingSP1} placeholder='empty' alt='' />
                  </div>
                  <div className={styles.bookingDetailProfileBodyRight}>
                    <p className={styles.bookingDetailProfileBodyRightName}>Anneth Rebecca</p>
                    <p className={styles.bookingDetailProfileBodyRightContact}>+1 134 151 515 1513</p>
                  </div>
                </div>
              </div>
              <div className={styles.bookingDetailClient}>
                <div className={styles.bookingDetailClientItem}>
                  <p className={styles.bookingDetailClientItemHead}>Client</p>
                  <p className={styles.bookingDetailClientItemContent}>Anneth Rebecca</p>
                </div>
                <div className={styles.bookingDetailClientItem}>
                  <p className={styles.bookingDetailClientItemHead}>Duration</p>
                  <p className={styles.bookingDetailClientItemContent}>1 hours</p>
                </div>
              </div>
              <div className={styles.divider}></div>
              <div className={styles.bookingServicesGroups}>
                <div className={`${styles.bookingServicesItem}`}>
                  <div className={styles.bookingServicesLeft}>
                    <p className={styles.bookingServicesName}>Blow Dry</p>
                    <p className={styles.bookingServicesDuration}>10.00-11.30 <span className={styles.divider}></span> 1hr</p>
                  </div>
                  <div className={styles.bookingServicesRight}>
                    <div className={styles.bookingServicesPriceWrapper}>
                      <p className={styles.bookingServicesPrice}>£45.00</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles.bookingNotes}>
                <p className={styles.bookingNotesDetail}>A beauty salon is a business that deals with cosmetic, facial, and hair care for both men and women.</p>
              </div>
              <div className={styles.divider}></div>
              <div className={styles.bookingDetailFooter}>
                <Link href="#" className={`${styles.bookingDetailFooterLink} ${styles.bookingDetailCancel}`}>
                  <span>
                    <IconXMark className={`svgr-icon ${styles.bookingDetailFooterLinkIcon} ${styles.IconXMark}`} />
                  </span>
                  <p className={styles.bookingDetailFooterLinkText}>Cancel</p>
                </Link>
                <Link href="#" className={`${styles.bookingDetailFooterLink} ${styles.bookingDetailReschedule}`}>
                  <span>
                    <IconDateBlank className={`svgr-icon ${styles.bookingDetailFooterLinkIcon} ${styles.IconDateBlank}`} />
                  </span>
                  <p className={styles.bookingDetailFooterLinkText}>Reschedule</p>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Booking Detail */}
    </>
  )
}

export default Page