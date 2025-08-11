'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Button, Container, Row, Col, Tab, Tabs, Nav, Modal } from 'react-bootstrap';
import Image, { StaticImageData } from 'next/image';
import Link from 'next/link';

// Needed for modal display
import { useRouter } from 'next/navigation';
import { useSearchParams } from 'next/navigation';

//DatePicker
import { Calendar, DateRange, DateRangeProps, Range } from 'react-date-range';
import 'react-date-range/dist/styles.css'; // main style file
import 'react-date-range/dist/theme/default.css'; // theme css file

import styles from './page.module.scss';
import IconDateBlank from '@/assets/images/icons/IconDateBlank.svg';
import CaretDown from '@/assets/images/icons/CaretDown.svg';
import IconRows from '@/assets/images/icons/IconRows.svg';
import IconFilter from '@/assets/images/icons/IconFilter.svg';
import PatternSlash from '@/assets/images/illustration/PatternSlash.png';
import DotsThreeOutline from '@/assets/images/icons/DotsThreeOutline.svg';
import ProfileBookingSP1 from '@/assets/images/illustration/profile-booking-service-provider-1.png';
import IconXMark from '@/assets/images/icons/icon-x-mark.svg';
import ArrowLeft from '@/assets/images/icons/ArrowLeft.svg';

import IconCheck from '@/assets/images/icons/IconCheck.svg';
import IllustrationDateEmpty from '@/assets/images/icons/IllustrationDateEmpty.svg';

import defaultProfileImage from '@/assets/images/default-profile.jpg';
import moment from 'moment';
import { Session } from 'next-auth';
import { callAPI } from '@/lib/axiosHelper';
import useFetch from '@/hooks/useFetch';
import { BookingItem } from './types';

interface Props {
  session: Session;
}

interface FiltersData {
  partner_service: {
    id_partner_service: number;
    name_service: string;
  }[];
  staff: {
    id_staff: number;
    name: string;
    email: string;
    star_rating?: number;
    profile_icon?: string;
  }[];
}

const BOOKING_STATUS = ['Waiting Payment', 'Need Acc From Partner', 'Accepted ', 'Completed', 'Cancelled'];
const BOOKING_STATUS_STYLE = ['unknown', 'pending', 'accepted ', 'completed', 'cancelled'];

const Page = ({ session }: Props) => {
  // Mapping selected date
  const getMappedSelectedDate: (selectedDate: Range) => Date[] = (selectedDate) => {
    const dates: Date[] = [];

    const currDate = moment(selectedDate.startDate || new Date()).startOf('day');
    const lastDate = moment(selectedDate.endDate || new Date()).startOf('day');

    dates.push(currDate.clone().toDate());

    while (currDate.add(1, 'days').diff(lastDate) < 0) {
      dates.push(currDate.clone().toDate());
    }

    dates.push(lastDate.clone().toDate());

    return dates;
  };

  //fetch state
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [data, setData] = useState<BookingItem[]>([]);

  // modal for completing profile
  const [isSignUp, setIsSignUp] = useState<boolean>(false);
  const searchParams = useSearchParams();
  const router = useRouter();

  //for datepicker
  const initialSelectedDate: Date = new Date();
  const initialSelectedDateRange: Range = {
    startDate: moment(initialSelectedDate).startOf('isoWeek').toDate(),
    endDate: moment(initialSelectedDate).endOf('isoWeek').toDate(),
  };
  const [selectedDate, setSelectedDate] = useState<Date>(initialSelectedDate);
  const [selectedDateRange, setSelectedDateRange] = useState<Range>(initialSelectedDateRange);
  const [temporarySelectedDate, setTemporarySelectedDate] = useState<Date>(initialSelectedDate);
  const [mappedSelectedDate, setMappedSelectedDate] = useState<Date[]>(getMappedSelectedDate(initialSelectedDateRange));

  useEffect(() => {
    const selectedDateRange: Range = {
      startDate: moment(selectedDate).startOf('isoWeek').toDate(),
      endDate: moment(selectedDate).endOf('isoWeek').toDate(),
    };

    setSelectedDateRange(selectedDateRange);
    setMappedSelectedDate(getMappedSelectedDate(selectedDateRange));
    setTemporarySelectedDate(selectedDate);

    setFilterServices([]);
    setFilterEmployee([]);
  }, [selectedDate]);

  //function to calculate duration of service
  function calculateDuration(start: string, end: string): number {
    const [startHour, startMinute] = start.split('.').map(Number);
    const [endHour, endMinute] = end.split('.').map(Number);
    const startMinutes = startHour * 60 + startMinute;
    const endMinutes = endHour * 60 + endMinute;
    return endMinutes - startMinutes;
  }

  // modal for completing profile
  useEffect(() => {
    const signupParam = searchParams.get('signup');
    if (signupParam === 'true') {
      setIsSignUp(true);
    }
  }, [searchParams]);

  //for modal pop up Date Picker
  const [ModalDatePicker, setModalDatePicker] = useState(false);
  const handleModalDatePickerClose = () => {
    setModalDatePicker(false);

    if (!moment(temporarySelectedDate).isSame(selectedDate)) {
      setTemporarySelectedDate(selectedDate);
    }
  };
  const handleModalDatePickerShow = () => setModalDatePicker(true);

  //for modal pop up Filter
  const [ModalFilter, setModalFilter] = useState(false);
  const handleModalFilterClose = () => {
    setModalFilter(false);

    if (!(filterServices.every((val) => temporaryFilterServices.includes(val)) && temporaryFilterServices.every((val) => filterServices.includes(val)))) {
      setTemporaryFilterServices(filterServices);
    }

    if (!(filterEmployee.every((val) => temporaryFilterEmployee.includes(val)) && temporaryFilterEmployee.every((val) => filterEmployee.includes(val)))) {
      setTemporaryFilterEmployee(filterEmployee);
    }
  };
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
  const [modalBookingDetailData, setModalBookingDetailData] = useState<any>();
  const handleModalBookingDetailClose = () => setModalBookingDetail(false);
  const handleModalBookingDetailShow = (data: any) => {
    setModalBookingDetailData(data);
    setModalBookingDetail(true);
  };

  //Toggle View List And Date Table
  const [showDateTable, setShowDateTable] = useState(true);
  const toggleView = () => {
    setShowDateTable(!showDateTable);
  };

  //scroll to hour now
  const [bookingNowTimeValue, setBookingNowTimeValue] = useState('');
  const hourRef = useRef(null);
  const now = new Date();
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();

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
  const [filterServices, setFilterServices] = useState<number[]>([]);
  const [temporaryFilterServices, setTemporaryFilterServices] = useState<number[]>([]);
  useEffect(() => {
    setTemporaryFilterServices(filterServices);
  }, [filterServices]);

  // for the checkbox value of employee
  const [filterEmployee, setFilterEmployee] = useState<number[]>([]);
  const [temporaryFilterEmployee, setTemporaryFilterEmployee] = useState<number[]>([]);
  useEffect(() => {
    setTemporaryFilterEmployee(filterEmployee);
  }, [filterEmployee]);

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
  }, [mappedSelectedDate, showDateTable, filterEmployee, filterServices]);

  // Handle refresh bookings
  const refreshBookings = async () => {
  // Reset the error message
  setError('');

  // Prepare our payload (assuming same as initial fetch)
  const payload = {
    id_partner: session.user.id,
    start_date: moment(selectedDateRange.startDate).format('YYYY-MM-DD'),
    end_date: moment(selectedDateRange.endDate).format('YYYY-MM-DD'),
  };

  // Enable loading indicator if needed
  setLoading(true);

  // Fetch updated data
  const { status, data: result, ok, error } = await callAPI('/partner-homepage/booking', 'POST', payload, true);

  // Disable loading
  setLoading(false);

    if (ok && result?.length >= 0) {
      setData(result as BookingItem[]); // Update global data
    } else {
      setError(error || 'Unknown error');
      setData([]);
    }
  };

  // Handle update booking status
  const [loadingUpdateBookingStatus, setLoadingUpdateBookingStatus] = useState<boolean>(false);
  const handleUpdateBookingStatus = async (id_booking: number, status: 'confirm' | 'completed' | 'cancel') => {
    // Reset the error message
    setError('');

    // Prepare our payload
    const payload = {
      id_booking,
    };

    // Enable our loading indicator
    setLoadingUpdateBookingStatus(true);

    // Let's hit the API
    const { ok, error } = await callAPI('/partner-homepage/' + status, 'POST', payload, true);

    // You just need the 'ok' indicator to detect is it success or not
    if (ok) {
      setModalBookingDetailData((prevState: any) => ({ ...prevState, status: status === 'confirm' ? 2 : status === 'completed' ? 3 : 4 }));
      await refreshBookings();
    } else {
      // Set our error state
      setError(error || 'Unknown error');
    }

    // Disable our loading indicator
    setLoadingUpdateBookingStatus(false);
  };

  // Fetch data for employee and service filter
  const { loading: filtersLoading, data: filtersData, error: filtersError }: { loading: boolean; data: FiltersData; ok: boolean; error: string } = useFetch('/partner-homepage/filters', 'POST', { id_partner: session.user.id }, true);

  // Fetch the data on date changes
  useEffect(() => {
    (async () => {
      // Reset the error message
      setError('');

      // Prepare our payload
      const payload = {
        id_partner: session.user.id,
        start_date: moment(selectedDateRange.startDate).format('YYYY-MM-DD'),
        end_date: moment(selectedDateRange.endDate).format('YYYY-MM-DD'),
      };

      // Enable our loading indicator
      setLoading(true);

      // Let's hit the API
      const { status, data: result, ok, error } = await callAPI('/partner-homepage/booking', 'POST', payload, true);

      // Disable our loading indicator
      setLoading(false);

      // You just need the 'ok' indicator to detect is it success or not
      if (ok && result?.length >= 0) {
        setData(result as BookingItem[]);
      } else {
        // Set our error state
        setError(error || 'Unknown error');

        // Reset data
        setData([]);
      }
    })();
  }, [selectedDateRange]);

  // Filtered data from employee and service filter
  const filteredData = data
    .filter((item) => (filterServices.length ? !!item?.many_booking_service?.filter((service: any) => filterServices.includes(service?.id_partner_service))?.length : true))
    .filter((item) => (filterEmployee.length ? filterEmployee.includes(item?.staff?.id_staff) : true));

  return (
    <>
      {/* Start of : Booking Section Service Provider */}
      <div className={`${styles.booking} ${styles.bookingServiceProvider} ${showDateTable ? styles.bookingServiceProviderDateTable : styles.bookingServiceList}`}>
        <div className={`${styles.bookingWrapper}`}>
          <div className={`${styles.bookingHeader}`}>
            <div className={`${styles.bookingHeaderLeft}`}>
              <Link
                href='#'
                className={`${styles.bookingHeaderMonthYear}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleModalDatePickerShow();
                }}>
                {(() => {
                  const startDate = {
                    day: (selectedDateRange.startDate || new Date()).toLocaleString('default', { day: 'numeric' }),
                    month: (selectedDateRange.startDate || new Date()).toLocaleString('default', { month: 'short' }),
                    year: (selectedDateRange.startDate || new Date()).getFullYear(),
                  };

                  const endDate = {
                    day: (selectedDateRange.endDate || new Date()).toLocaleString('default', { day: 'numeric' }),
                    month: (selectedDateRange.endDate || new Date()).toLocaleString('default', { month: 'short' }),
                    year: (selectedDateRange.endDate || new Date()).getFullYear(),
                  };

                  return (
                    <p className={`${styles.bookingHeaderMonthYearValue}`}>
                      {startDate.day} {startDate.month} {startDate.year} <span className={styles.year}>-</span> {endDate.day} {endDate.month} {endDate.year}
                    </p>
                  );
                })()}
                <CaretDown className={`svgr-icon ${styles.bookingHeaderMonthYearSrc} ${styles.CaretDown}`} />
              </Link>
              {!!(filterServices.length || filterEmployee.length) && filtersData?.partner_service && filtersData?.staff && (
                <div className={styles.bookingHeaderLeftFilter}>
                  <Button
                    onClick={() => {
                      setFilterServices([]);
                      setFilterEmployee([]);
                    }}
                    type='button'
                    variant=''
                    className={`${styles.bookingHeaderFilterItem} ${styles.bookingHeaderFilterClear}`}>
                    Clear Filter
                  </Button>
                  {filterServices.map((id) => {
                    const service = filtersData.partner_service.find((service) => service.id_partner_service === id);
                    return (
                      service && (
                        <div key={`selected-filter-service-${id}`} className={styles.bookingHeaderFilterItem}>
                          {service.name_service}
                          <div
                            onClick={() => {
                              setFilterServices((prevState) => prevState.filter((value) => value !== service.id_partner_service));
                            }}>
                            <IconXMark className={`svgr-icon ${styles.bookingHeaderFilterItemDelete} ${styles.IconXMark}`} />
                          </div>
                        </div>
                      )
                    );
                  })}
                  {filterEmployee.map((id) => {
                    const staff = filtersData.staff.find((staff) => staff.id_staff === id);
                    return (
                      staff && (
                        <div key={`selected-filter-employee-${id}`} className={styles.bookingHeaderFilterItem}>
                          {staff.name}
                          <div
                            onClick={() => {
                              setFilterEmployee((prevState) => prevState.filter((value) => value !== staff.id_staff));
                            }}>
                            <IconXMark className={`svgr-icon ${styles.bookingHeaderFilterItemDelete} ${styles.IconXMark}`} />
                          </div>
                        </div>
                      )
                    );
                  })}
                </div>
              )}
            </div>
            <div className={`${styles.bookingHeaderDateFilter}`}>
              <div className={`${styles.bookingHeaderFilter}`}>
                <Button type='button' variant='' className={`${styles.bookingHeaderFilterItem} ${styles.viewList}`} onClick={toggleView}>
                  {showDateTable ? <IconRows className={`svgr-icon ${styles.bookingHeaderFilterItemIcon} ${styles.IconRows}`} /> : <IconDateBlank className={`svgr-icon ${styles.bookingHeaderFilterItemIcon} ${styles.IconRows}`} />}
                  <span className={styles.bookingHeaderFilterItemLabel}>{showDateTable ? 'View as list' : 'View as data table'}</span>
                </Button>
                <Button
                  disabled={loading || !data.length || !(filtersData?.partner_service && filtersData?.staff)}
                  type='button'
                  variant=''
                  className={`${styles.bookingHeaderFilterItem}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleModalFilterShow();
                  }}>
                  <IconFilter className={`svgr-icon ${styles.bookingHeaderFilterItemIcon} ${styles.IconFilter}`} />
                  <span className={styles.bookingHeaderFilterItemLabel}>Filter</span>
                </Button>
              </div>
            </div>
          </div>

          {showDateTable ? (
            <div className={`${styles.bookingBodyDateTableScrollable}`}>
              <div className={`${styles.bookingBodyDateTable}`}>
                <div className={`${styles.bookingBodyDateTableHeader}`}>
                  <div className={`${styles.bookingBodyDateTableHeaderItem}`}></div>
                  {!!mappedSelectedDate.length ? (
                    mappedSelectedDate.map((date, index) => {
                      return (
                        <div key={`header-day-${index}`} className={`${styles.bookingBodyDateTableHeaderItem} ${moment(date).isSame(new Date(), 'day') ? styles.active : ''}`}>
                          <p className={`${styles.bookingBodyDateTableHeaderItemDateNumber}`}>{date.toLocaleString('default', { day: '2-digit' })}</p>
                          <p className={`${styles.bookingBodyDateTableHeaderItemDateDay}`}>{date.toLocaleString('default', { weekday: 'short' })}</p>
                        </div>
                      );
                    })
                  ) : (
                    <div className={`${styles.bookingBodyDateTableHeaderItem}`}></div>
                  )}
                </div>
                <div className={`${styles.bookingBodyDateTableContent}`}>
                  {loading || filtersLoading ? (
                    <>
                      {/* Is loading for table view */}
                      <div className={`${styles.bookingBodyDateTableContentWrapper}`} id='bookingDateTableView'>
                        {[...Array(24)].map((_, index) => {
                          const hour = index.toString().padStart(2, '0') + ':00';
                          const className = `${styles.bookingBodyDateTableContentGroups} ${styles[`bookingBodyDateTableContentGroups${index.toString().padStart(2, '0')}`]}`;
                          const isCurrentHour = index === new Date().getHours();

                          return (
                            <div className={className} key={hour} id={`hour${index}`} ref={index === new Date().getHours() ? hourRef : null}>
                              <div className={`${styles.bookingBodyDateTableContentItem}`}>
                                <p className={`${styles.bookingBodyDateTableContentItemHour}`}>{hour}</p>
                              </div>
                              {mappedSelectedDate.map((date, dateIndex) => (
                                <div key={`activity-${index}-${dateIndex}`} className={`${styles.bookingBodyDateTableContentItem}`} />
                              ))}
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
                  ) : error || filtersError ? (
                    <>
                      {/* Is error for table view */}
                      <div className={`${styles.bookingBodyDateTableContentWrapper}`} id='bookingDateTableView'>
                        {[...Array(24)].map((_, index) => {
                          const hour = index.toString().padStart(2, '0') + ':00';
                          const className = `${styles.bookingBodyDateTableContentGroups} ${styles[`bookingBodyDateTableContentGroups${index.toString().padStart(2, '0')}`]}`;
                          const isCurrentHour = index === new Date().getHours();

                          return (
                            <div className={className} key={hour} id={`hour${index}`} ref={index === new Date().getHours() ? hourRef : null}>
                              <div className={`${styles.bookingBodyDateTableContentItem}`}>
                                <p className={`${styles.bookingBodyDateTableContentItemHour}`}>{hour}</p>
                              </div>
                              {mappedSelectedDate.map((date, dateIndex) => (
                                <div key={`activity-${index}-${dateIndex}`} className={`${styles.bookingBodyDateTableContentItem}`} />
                              ))}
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
                          <h4 className={`${styles.bookingBodyDateTableContentEmptyContentTitle}`}>Oops, we hit a snag! Unable to fetch your upcoming bookings at the moment</h4>
                          <p className={`${styles.bookingBodyDateTableContentEmptyContentSubtitle}`}>Don't worry, our team is on it. Please try refreshing the page, and we'll have your bookings back on track soon!</p>
                        </div>
                      </div>
                    </>
                  ) : !!data.length ? (
                    !!filteredData.length ? (
                      <>
                        {/* Is data loaded for table view */}
                        <div className={`${styles.bookingBodyDateTableContentWrapper}`} id='bookingDateTableView'>
                          {[...Array(24)].map((_, index) => {
                            const hour = index.toString().padStart(2, '0') + ':00';
                            const className = `${styles.bookingBodyDateTableContentGroups} ${styles[`bookingBodyDateTableContentGroups${index.toString().padStart(2, '0')}`]}`;
                            const isCurrentHour = index === new Date().getHours();
                            const colorStyles = [styles.green, styles.orange, styles.babyblue, styles.blue, styles.red];

                            return (
                              <div className={className} key={hour} id={`hour${index}`} ref={index === new Date().getHours() ? hourRef : null}>
                                <div className={`${styles.bookingBodyDateTableContentItem}`}>
                                  <p className={`${styles.bookingBodyDateTableContentItemHour}`}>{hour}</p>
                                </div>
                                {mappedSelectedDate.map((date, dateIndex) => {
                                  const dataInThisDate = filteredData.filter((item) => moment(item?.datetime).isSame(date, 'day') && moment(item?.datetime).hour() == index);
                                  const startColorStylesIndex = dateIndex % colorStyles.length;

                                  return (
                                    <div key={`activity-${index}-${dateIndex}`} className={`${styles.bookingBodyDateTableContentItem}`}>
                                      {dataInThisDate.map((item, activityIndex) => (
                                        <div
                                          key={`activity-${index}-${dateIndex}-${activityIndex}`}
                                          onClick={(e) => {
                                            e.preventDefault();
                                            handleModalBookingDetailShow(item);
                                          }}
                                          className={`${styles.bookingBodyDateTableContentItemDetails} ${colorStyles[(activityIndex + startColorStylesIndex) % colorStyles.length]}`}
                                          style={{
                                            height: `${(calculateDuration(moment(item?.datetime).format('HH.mm'), moment(item?.end_datetime).format('HH.mm')) / 60) * 102}px`,
                                            marginTop: `${((moment(item?.end_datetime).minute() || 1) / 60) * 102}px`,
                                            overflowY: 'auto',
                                          }}>
                                          <Image className={`${styles.bookingBodyDateTableContentItemDetailsBackground}`} src={PatternSlash} placeholder='empty' alt='' style={{ width: '100%', height: '100%' }} />
                                          <div className={`${styles.bookingClient}`}>
                                            <Image className={`${styles.bookingClientProfile}`} src={item?.customer?.profile_icon || defaultProfileImage} width={300} height={300} placeholder='empty' alt={item?.customer?.fullname} />
                                            <p className={`${styles.bookingClientName}`} style={{ textTransform: 'capitalize' }}>
                                              {item?.customer?.fullname || 'Anonymous'}
                                            </p>
                                            <Link href='#' className={`${styles.bookingDetail}`}>
                                              <DotsThreeOutline className={`svgr-icon ${styles.bookingDetailIcon} ${styles.DotsThreeOutline}`} />
                                            </Link>
                                          </div>
                                          <div>
                                            {!!item?.many_booking_service?.length &&
                                              item.many_booking_service.map((service: any, serviceIndex: number) => (
                                                <div key={`activity-${index}-${dateIndex}-${activityIndex}-${serviceIndex}`} className={`${styles.bookingServices}`}>
                                                  <p className={`${styles.bookingServicesName}`}>{service?.one_partner_service?.name_service || 'Unknown Service'}</p>
                                                  <span className={styles.divider}></span>
                                                  <p className={`${styles.bookingServicesDuration}`}>{service?.range_time || '-'}</p>
                                                </div>
                                              ))}
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  );
                                })}
                                {isCurrentHour && (
                                  <div className={`${styles.bookingNowTime}`} style={{ marginTop: `${(currentMinute / 60) * 102}px` }}>
                                    <p className={styles.bookingNowTimeValue}>{bookingNowTimeValue}</p>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </>
                    ) : (
                      <>
                        {/* Is filtered data empty */}
                        <div className={`${styles.bookingBodyDateTableContentWrapper}`} id='bookingDateTableView'>
                          {[...Array(24)].map((_, index) => {
                            const hour = index.toString().padStart(2, '0') + ':00';
                            const className = `${styles.bookingBodyDateTableContentGroups} ${styles[`bookingBodyDateTableContentGroups${index.toString().padStart(2, '0')}`]}`;
                            const isCurrentHour = index === new Date().getHours();

                            return (
                              <div className={className} key={hour} id={`hour${index}`} ref={index === new Date().getHours() ? hourRef : null}>
                                <div className={`${styles.bookingBodyDateTableContentItem}`}>
                                  <p className={`${styles.bookingBodyDateTableContentItemHour}`}>{hour}</p>
                                </div>
                                {mappedSelectedDate.map((date, dateIndex) => (
                                  <div key={`activity-${index}-${dateIndex}`} className={`${styles.bookingBodyDateTableContentItem}`} />
                                ))}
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
                            <h4 className={`${styles.bookingBodyDateTableContentEmptyContentTitle}`}>Oops! No Results Found</h4>
                            <p className={`${styles.bookingBodyDateTableContentEmptyContentSubtitle}`}>No matching bookings found. Please refine your filters or try a different search.</p>
                          </div>
                        </div>
                      </>
                    )
                  ) : (
                    <>
                      {/* Is empty for table view */}
                      <div className={`${styles.bookingBodyDateTableContentWrapper}`} id='bookingDateTableView'>
                        {[...Array(24)].map((_, index) => {
                          const hour = index.toString().padStart(2, '0') + ':00';
                          const className = `${styles.bookingBodyDateTableContentGroups} ${styles[`bookingBodyDateTableContentGroups${index.toString().padStart(2, '0')}`]}`;
                          const isCurrentHour = index === new Date().getHours();

                          return (
                            <div className={className} key={hour} id={`hour${index}`} ref={index === new Date().getHours() ? hourRef : null}>
                              <div className={`${styles.bookingBodyDateTableContentItem}`}>
                                <p className={`${styles.bookingBodyDateTableContentItemHour}`}>{hour}</p>
                              </div>
                              {mappedSelectedDate.map((date, dateIndex) => (
                                <div key={`activity-${index}-${dateIndex}`} className={`${styles.bookingBodyDateTableContentItem}`} />
                              ))}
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
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className={`${styles.bookingBodyListView}`}>
              {loading || filtersLoading ? (
                <>
                  {/* Is loading for list view */}
                  <div className={`${styles.bookingBodyListViewEmpty}`}>
                    <IllustrationDateEmpty className={`svgr-icon ${styles.bookingBodyListViewEmptyIllustration} ${styles.IllustrationDateEmpty}`} />
                    <div className={`${styles.bookingBodyListViewEmptyContent}`}>
                      <h4 className={`${styles.bookingBodyListViewEmptyContentTitle}`}>Hang tight, we're getting your upcoming bookings</h4>
                      <p className={`${styles.bookingBodyListViewEmptyContentSubtitle}`}>Stay tuned, your upcoming bookings are just around the digital corner!</p>
                    </div>
                  </div>
                </>
              ) : error || filtersError ? (
                <>
                  {/* Is error for list view */}
                  <div className={`${styles.bookingBodyListViewEmpty}`}>
                    <IllustrationDateEmpty className={`svgr-icon ${styles.bookingBodyListViewEmptyIllustration} ${styles.IllustrationDateEmpty}`} />
                    <div className={`${styles.bookingBodyListViewEmptyContent}`}>
                      <h4 className={`${styles.bookingBodyListViewEmptyContentTitle}`}>Oops, we hit a snag! Unable to fetch your upcoming bookings at the moment</h4>
                      <p className={`${styles.bookingBodyListViewEmptyContentSubtitle}`}>Don't worry, our team is on it. Please try refreshing the page, and we'll have your bookings back on track soon!</p>
                    </div>
                  </div>
                </>
              ) : !!data.length ? (
                !!filteredData.length ? (
                  <>
                    {/* Is data loaded for list view */}
                    <div className={`${styles.bookingBodyListViewWrapper}`}>
                      {filteredData.map((item, index) => {
                        const colorStyles = [styles.green, styles.orange, styles.babyblue, styles.blue, styles.red];

                        const colorStylesIndex = index % colorStyles.length;

                        return (
                          <div
                            key={`list-view-activity-${index}`}
                            onClick={(e) => {
                              e.preventDefault();
                              handleModalBookingDetailShow(item);
                            }}
                            className={`${styles.bookingBodyListViewItem} ${colorStyles[colorStylesIndex]}`}
                            style={{ cursor: 'pointer' }}>
                            <div className={`${styles.bookingClientWrapper}`}>
                              <div className={`${styles.bookingClient}`}>
                                <Image className={`${styles.bookingClientProfile}`} src={item?.customer?.profile_icon || defaultProfileImage} width={300} height={300} placeholder='empty' alt={item?.customer?.fullname} />
                                <p className={`${styles.bookingClientName}`} style={{ textTransform: 'capitalize' }}>
                                  {item?.customer?.fullname || 'Anonymous'}
                                </p>
                              </div>
                              <div>
                                {!!item?.many_booking_service?.length &&
                                  item.many_booking_service.map((service: any, serviceIndex: number) => (
                                    <div key={`list-view-activity-${index}-${serviceIndex}`} className={`${styles.bookingServices}`}>
                                      <p className={`${styles.bookingServicesName}`}>{service?.one_partner_service?.name_service || 'Unknown Service'}</p>
                                      <span className={styles.divider}></span>
                                      <p className={`${styles.bookingServicesDuration}`}>{service?.range_time || '-'}</p>
                                    </div>
                                  ))}
                              </div>
                              {item?.datetime && (
                                <div className={`${styles.bookingClient}`}>
                                  <div className={`${styles.bookingClientName}`}>Scheduled for {moment(item.datetime).format('MMM D, YYYY')}</div>
                                </div>
                              )}
                            </div>
                            <div className={`${styles.bookingClientStatus}`}>
                              <p className={`${styles.bookingClientStatusLabel} ${styles[BOOKING_STATUS_STYLE[item?.status || 0]]}`}>{BOOKING_STATUS[item?.status || 0]}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </>
                ) : (
                  <>
                    {/* Is filtered data empty */}
                    <div className={`${styles.bookingBodyListViewEmpty}`}>
                      <IllustrationDateEmpty className={`svgr-icon ${styles.bookingBodyListViewEmptyIllustration} ${styles.IllustrationDateEmpty}`} />
                      <div className={`${styles.bookingBodyListViewEmptyContent}`}>
                        <h4 className={`${styles.bookingBodyListViewEmptyContentTitle}`}>Oops! No Results Found</h4>
                        <p className={`${styles.bookingBodyListViewEmptyContentSubtitle}`}>No matching bookings found. Please refine your filters or try a different search.</p>
                      </div>
                    </div>
                  </>
                )
              ) : (
                <>
                  {/* Is empty for list view */}
                  <div className={`${styles.bookingBodyListViewEmpty}`}>
                    <IllustrationDateEmpty className={`svgr-icon ${styles.bookingBodyListViewEmptyIllustration} ${styles.IllustrationDateEmpty}`} />
                    <div className={`${styles.bookingBodyListViewEmptyContent}`}>
                      <h4 className={`${styles.bookingBodyListViewEmptyContentTitle}`}>You don’t have any upcoming bookings</h4>
                      <p className={`${styles.bookingBodyListViewEmptyContentSubtitle}`}>Have fun making some! Any booking you make will show up here</p>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
      {/* End of : Booking Section Service Provider */}

      {/* Start Of : Modal Complete Profile */}
      {isSignUp && (
        <Modal show={isSignUp} animation={true} centered={true} dialogClassName={`${styles.modalBootstrap}`}>
          <div className={`${styles.modalWrapper} ${styles.modalSignUp}`}>
            <div className={styles.modalHeader}>
              <h4>Welcome to Kyue!</h4>
            </div>
            <div className={styles.modalContent}>
              <p>Get the most out of your account by completing your profile. Just a few details will unlock personalized features and recommendations. Let's go!</p>
              <Button
                href='#'
                variant='dark'
                onClick={() => {
                  router.push('/provider/settings');
                }}
                className={`${styles.rescheduleSubmit}`}>
                Complete my profile
              </Button>
            </div>
          </div>
        </Modal>
      )}
      {/* End Of : Modal Complete Profile */}

      {/* Start Of : Modal Datepicker  */}
      <Modal show={ModalDatePicker} onHide={handleModalDatePickerClose} animation={true} centered={true} dialogClassName={`${styles.modalBootstrap} ${styles.modalDatePicker}`} contentClassName={`${styles.modalDatePickerContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.modalDatePickerWrapper}`}>
          <div className={styles.modalHeader}>
            <h4>Calendar</h4>
            <button
              className={styles.modalClose}
              onClick={() => {
                handleModalDatePickerClose();
              }}>
              <IconXMark className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentDatePicker} ${'modalContentDate customWeekPicker'}`}>
              <Calendar
                editableDateInputs={true}
                date={temporarySelectedDate}
                onChange={(date) => {
                  setTemporarySelectedDate(date);
                }}
                weekStartsOn={1}
                dayContentRenderer={(date) =>
                  moment(date).isSame(temporarySelectedDate, 'isoWeek') ? (
                    <>
                      <span className='rdrInRange' style={{ color: 'rgb(61, 145, 255)', display: 'block' }} />
                      <span style={{ color: 'rgba(255, 255, 255, 0.85)', position: 'relative', zIndex: 1 }}>{moment(date).format('D')}</span>
                    </>
                  ) : (
                    <span style={{ position: 'relative', zIndex: 1 }}>{moment(date).format('D')}</span>
                  )
                }
              />
              <Button
                href='#'
                variant='dark'
                onClick={() => {
                  setSelectedDate(temporarySelectedDate);
                  handleModalDatePickerClose();
                }}
                className={`${styles.rescheduleSubmit}`}>
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Datepicker  */}

      {/* Start Of : Modal Filter  */}
      {!!data.length && filtersData?.partner_service && filtersData?.staff && (
        <Modal
          show={ModalFilter}
          onHide={handleModalFilterClose}
          animation={true}
          centered={true}
          dialogClassName={`${styles.modalBootstrap} ${styles.modalFilter}`}
          contentClassName={`${styles.modalFilterContainer}`}
          filterServices={filterServices}
          setFilterServices={setFilterServices}
          filterEmployee={filterEmployee}
          setFilterEmployee={setFilterEmployee}>
          <div className={`${styles.modalWrapper} ${styles.modalFilterWrapper}`}>
            <div className={styles.modalHeader}>
              <h4>Filter</h4>
              <button
                className={styles.modalClose}
                onClick={() => {
                  handleModalFilterClose();
                }}>
                <IconXMark className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark}`} />
              </button>
            </div>
            <div className={styles.modalContent}>
              <div className={`${styles.modalContentFilter}`}>
                <div className={`${styles.filterGroups}`}>
                  <div className={`${styles.filterItems}`}>
                    <div className={`${styles.filterItemsHeader}`}>
                      <p className={styles.filterItemsHeaderTitle}>Service</p>
                      <Link
                        href='#'
                        className={styles.filterItemsHeaderLink}
                        onClick={(e) => {
                          e.preventDefault();
                          setModalFilter(false);
                          handleModalFilterServicesShow();
                        }}>
                        View All
                      </Link>
                    </div>
                    <div className={`${styles.filterItemsContent} ${styles.filterServices}`}>
                      {filtersData.partner_service.map(
                        ({ id_partner_service, name_service }, index: number) =>
                          index < 6 && (
                            <div key={`filter-service-${index}`} className={`${styles.filterServicesItems}`}>
                              <input
                                id={`filter-service-${index}`}
                                type='checkbox'
                                name='filter-by-service'
                                className={styles.filterServicesInput}
                                checked={temporaryFilterServices.includes(id_partner_service)}
                                onChange={(e) => {
                                  if (e.target.checked) {
                                    if (!temporaryFilterServices.includes(id_partner_service)) setTemporaryFilterServices((prevState) => [...prevState, id_partner_service]);
                                  } else {
                                    setTemporaryFilterServices((prevState) => prevState.filter((value) => value !== id_partner_service));
                                  }
                                }}
                              />
                              <label htmlFor={`filter-service-${index}`} className={styles.filterServicesLabel}>
                                {name_service}
                              </label>
                            </div>
                          )
                      )}
                    </div>
                  </div>
                  <div className={`${styles.filterItems}`}>
                    <div className={`${styles.filterItemsHeader}`}>
                      <p className={styles.filterItemsHeaderTitle}>Employee</p>
                      <Link
                        href='#'
                        className={styles.filterItemsHeaderLink}
                        onClick={(e) => {
                          e.preventDefault();
                          setModalFilter(false);
                          handleModalFilterEmployeeShow();
                        }}>
                        View All
                      </Link>
                    </div>
                    <div className={`${styles.filterItemsContent} ${styles.filterEmployee}`}>
                      {filtersData.staff.map(
                        ({ id_staff, name, profile_icon }, index: number) =>
                          index < 3 && (
                            <div key={`filter-employee-${index}`} className={`${styles.filterEmployeeItems}`}>
                              <input
                                id={`filter-employee-${index}`}
                                type='checkbox'
                                name='filter-by-employee'
                                className={styles.filterEmployeeInput}
                                checked={temporaryFilterEmployee.includes(id_staff)}
                                onChange={(e) => {
                                  if (e.target.checked) {
                                    if (!temporaryFilterEmployee.includes(id_staff)) setTemporaryFilterEmployee((prevState) => [...prevState, id_staff]);
                                  } else {
                                    setTemporaryFilterEmployee((prevState) => prevState.filter((value) => value !== id_staff));
                                  }
                                }}
                              />
                              <label htmlFor={`filter-employee-${index}`} className={styles.filterEmployeeLabel}>
                                <Image className={`${styles.filterEmployeeProfile}`} src={profile_icon || defaultProfileImage} width={300} height={300} placeholder='empty' alt={name} />
                                {name}
                              </label>
                            </div>
                          )
                      )}
                    </div>
                  </div>
                </div>
                <Button
                  type='button'
                  variant='dark'
                  onClick={() => {
                    setModalFilter(false);

                    setFilterServices(temporaryFilterServices);
                    setFilterEmployee(temporaryFilterEmployee);
                  }}
                  className={`${styles.rescheduleSubmit}`}>
                  Apply
                </Button>
              </div>
            </div>
          </div>
        </Modal>
      )}
      {/* End Of : Modal Filter  */}

      {/* Start Of : Modal Filter Services */}
      {!!data.length && filtersData?.partner_service && (
        <Modal
          show={ModalFilterServices}
          onHide={handleModalFilterServicesClose}
          animation={true}
          centered={true}
          dialogClassName={`${styles.modalBootstrap} ${styles.modalFilterServices}`}
          contentClassName={`${styles.modalFilterServicesContainer}`}
          filterServices={filterServices}
          setFilterServices={setFilterServices}>
          <div className={`${styles.modalWrapper} ${styles.modalFilterServicesWrapper}`}>
            <div className={styles.modalHeader}>
              <div className={styles.modalHeaderTitle}>
                <ArrowLeft
                  className={`svgr-icon ${styles.modalHeaderTitleBack} ${styles.ArrowLeft}`}
                  onClick={() => {
                    handleModalFilterServicesClose();
                    handleModalFilterShow();
                  }}
                />
                <h4>Service</h4>
              </div>
              <button
                className={styles.modalClose}
                onClick={() => {
                  handleModalFilterServicesClose();
                }}>
                <IconXMark className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark}`} />
              </button>
            </div>
            <div className={styles.modalContent}>
              <div className={`${styles.modalContentFilterServices}`}>
                <div className={`${styles.filterServicesGroups}`}>
                  {filtersData.partner_service.map(({ id_partner_service, name_service }, index: number) => (
                    <div key={`filter-service-${index}`} className={`${styles.filterServicesItems}`}>
                      <input
                        id={`filter-service-${index}`}
                        type='checkbox'
                        name='filter-by-service'
                        className={styles.filterServicesInput}
                        checked={temporaryFilterServices.includes(id_partner_service)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            if (!temporaryFilterServices.includes(id_partner_service)) setTemporaryFilterServices((prevState) => [...prevState, id_partner_service]);
                          } else {
                            setTemporaryFilterServices((prevState) => prevState.filter((value) => value !== id_partner_service));
                          }
                        }}
                      />
                      <label htmlFor={`filter-service-${index}`} className={styles.filterServicesLabel}>
                        <span className={styles.filterEmployeeLabelBox}>{name_service}</span>
                        <span className={styles.checkBox}>
                          <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} />
                        </span>
                      </label>
                    </div>
                  ))}
                </div>
                <Button
                  type='button'
                  variant='dark'
                  onClick={() => {
                    setFilterServices(temporaryFilterServices);

                    handleModalFilterServicesClose();
                    handleModalFilterShow();
                  }}
                  className={`${styles.rescheduleSubmit}`}>
                  Apply
                </Button>
              </div>
            </div>
          </div>
        </Modal>
      )}
      {/* End Of : Modal Filter Services */}

      {/* Start Of : Modal Filter Employee */}
      {!!data.length && filtersData?.staff && (
        <Modal
          show={ModalFilterEmployee}
          onHide={handleModalFilterEmployeeClose}
          animation={true}
          centered={true}
          dialogClassName={`${styles.modalBootstrap} ${styles.modalFilterEmployee}`}
          contentClassName={`${styles.modalFilterEmployeeContainer}`}
          filterEmployee={filterEmployee}
          setFilterEmployee={setFilterEmployee}>
          <div className={`${styles.modalWrapper} ${styles.modalFilterEmployeeWrapper}`}>
            <div className={styles.modalHeader}>
              <div className={styles.modalHeaderTitle}>
                <ArrowLeft
                  className={`svgr-icon ${styles.modalHeaderTitleBack} ${styles.ArrowLeft}`}
                  onClick={() => {
                    handleModalFilterEmployeeClose();
                    handleModalFilterShow();
                  }}
                />
                <h4>Employee</h4>
              </div>
              <button
                className={styles.modalClose}
                onClick={() => {
                  handleModalFilterEmployeeClose();
                }}>
                <IconXMark className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark}`} />
              </button>
            </div>
            <div className={styles.modalContent}>
              <div className={`${styles.modalContentFilterEmployee}`}>
                <div className={`${styles.filterEmployeeGroups}`}>
                  {filtersData.staff.map(({ id_staff, name, profile_icon }, index: number) => (
                    <div key={`filter-employee-${index}`} className={`${styles.filterEmployeeItems}`}>
                      <input
                        id={`filter-employee-${index}`}
                        type='checkbox'
                        name='filter-by-employee'
                        className={styles.filterEmployeeInput}
                        checked={temporaryFilterEmployee.includes(id_staff)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            if (!temporaryFilterEmployee.includes(id_staff)) setTemporaryFilterEmployee((prevState) => [...prevState, id_staff]);
                          } else {
                            setTemporaryFilterEmployee((prevState) => prevState.filter((value) => value !== id_staff));
                          }
                        }}
                      />
                      <label htmlFor={`filter-employee-${index}`} className={styles.filterEmployeeLabel}>
                        <span className={styles.filterEmployeeLabelBox}>
                          <Image className={`${styles.filterEmployeeLabelProfile}`} src={profile_icon || defaultProfileImage} width={300} height={300} placeholder='empty' alt={name} />
                          {name}
                        </span>
                        <span className={styles.checkBox}>
                          <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} />
                        </span>
                      </label>
                    </div>
                  ))}
                </div>
                <Button
                  type='button'
                  variant='dark'
                  onClick={() => {
                    setFilterEmployee(temporaryFilterEmployee);

                    handleModalFilterEmployeeClose();
                    handleModalFilterShow();
                  }}
                  className={`${styles.rescheduleSubmit}`}>
                  Apply
                </Button>
              </div>
            </div>
          </div>
        </Modal>
      )}
      {/* End Of : Modal Filter Employee */}

      {/* Start Of : Modal Booking Detail */}
      {!!modalBookingDetailData && (
        <Modal
          show={ModalBookingDetail}
          onHide={handleModalBookingDetailClose}
          animation={true}
          centered={true}
          dialogClassName={`${styles.modalBootstrap} ${styles.modalBookingDetail}`}
          contentClassName={`${styles.modalBookingDetailContainer}`}>
          <div className={`${styles.modalWrapper} ${styles.modalBookingDetailWrapper}`}>
            <div className={styles.modalHeader}>
              <div className={styles.modalHeaderTitle}>
                <h4>Booking Details</h4>
              </div>
              <button
                className={styles.modalClose}
                onClick={() => {
                  handleModalBookingDetailClose();
                }}>
                <IconXMark className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark}`} />
              </button>
            </div>
            <div className={styles.modalContent}>
              <div className={`${styles.modalContentBookingDetail}`}>
                <div className={styles.bookingDetailProfile}>
                  <div className={styles.bookingDetailProfileHeader}>
                    <p className={styles.bookingDetailProfileDate}>{moment(modalBookingDetailData?.datetime).format('dddd, DD MMMM YYYY')}</p>
                    <p className={`${styles.bookingDetailProfileLabel} ${styles[BOOKING_STATUS_STYLE[modalBookingDetailData?.status || 0]]}`}>{BOOKING_STATUS[modalBookingDetailData?.status || 0]}</p>
                  </div>
                  <div className={styles.bookingDetailProfileBody}>
                    <div className={styles.bookingDetailProfileBodyLeft}>
                      <Image
                        className={`${styles.bookingDetailProfileBodyLeftProfile}`}
                        src={modalBookingDetailData?.customer?.profile_icon || defaultProfileImage}
                        width={300}
                        height={300}
                        placeholder='empty'
                        alt={modalBookingDetailData?.customer?.fullname || ''}
                      />
                    </div>
                    <div className={styles.bookingDetailProfileBodyRight}>
                      <p className={styles.bookingDetailProfileBodyRightName} style={{ textTransform: 'capitalize' }}>
                        {modalBookingDetailData?.customer?.fullname}
                      </p>
                      <p className={styles.bookingDetailProfileBodyRightContact}>{modalBookingDetailData?.customer?.phone}</p>
                    </div>
                  </div>
                </div>
                <div className={styles.bookingDetailClient}>
                  <div className={styles.bookingDetailClientItem}>
                    <p className={styles.bookingDetailClientItemHead}>Client</p>
                    <p className={styles.bookingDetailClientItemContent}>{modalBookingDetailData?.customer?.fullname}</p>
                  </div>
                  {!!modalBookingDetailData?.many_booking_service?.length && (
                    <div className={styles.bookingDetailClientItem}>
                      <p className={styles.bookingDetailClientItemHead}>Duration (Total)</p>
                      <p className={styles.bookingDetailClientItemContent}>
                        {modalBookingDetailData?.many_booking_service.reduce(function (acc: number, service: any) {
                          return acc + parseFloat(service?.one_partner_service?.duration || '0');
                        }, 0)}{' '}
                        minutes
                      </p>
                    </div>
                  )}
                </div>
                <div className={styles.bookingDetailClient}>
                  <div className={styles.bookingDetailClientItem}>
                    <p className={styles.bookingDetailClientItemHead}>Payment Method</p>
                    <p className={styles.bookingDetailClientItemContent}>
                      {modalBookingDetailData?.payment_type == 1 ? 'Credit Card' : modalBookingDetailData?.payment_type == 2 ? 'Apple Pay' : modalBookingDetailData?.payment_type == 3 ? 'Google Pay' : 'Pay in Cash'}
                    </p>
                  </div>
                </div>
                <div className={styles.divider}></div>
                <div className={styles.bookingServicesGroups}>
                  {!!modalBookingDetailData?.many_booking_service?.length &&
                    modalBookingDetailData?.many_booking_service.map((service: any, index: number) => (
                      <div key={`booking-details-service-${index}`} className={`${styles.bookingServicesItem}`}>
                        <div className={styles.bookingServicesLeft}>
                          <p className={styles.bookingServicesName}>{service?.one_partner_service?.name_service || 'Unkown Service'}</p>
                          <p className={styles.bookingServicesDuration}>
                            {service?.range_time || '-'} <span className={styles.divider}></span> {service?.one_partner_service?.duration || '0'}m
                          </p>
                        </div>
                        <div className={styles.bookingServicesRight}>
                          <div className={styles.bookingServicesPriceWrapper}>
                            <p className={styles.bookingServicesPrice}>£{parseFloat(service?.one_partner_service?.price || 0).toFixed(2)}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  {!!(modalBookingDetailData?.total_discount > 0) && (
                    <div className={`${styles.bookingServicesItem}`}>
                      <div className={styles.bookingServicesLeft}>
                        <p className={styles.bookingServicesName}>Discount</p>
                      </div>
                      <div className={styles.bookingServicesRight}>
                        <div className={styles.bookingServicesPriceWrapper}>
                          <p className={styles.bookingServicesPrice}>-£{parseFloat(modalBookingDetailData?.total_discount || 0).toFixed(2)}</p>
                        </div>
                      </div>
                    </div>
                  )}
                  {!!(modalBookingDetailData?.many_booking_service?.length > 1) && (
                    <div className={`${styles.bookingServicesItem}`}>
                      <div className={styles.bookingServicesLeft}>
                        <p className={styles.bookingServicesName}>Total</p>
                      </div>
                      <div className={styles.bookingServicesRight}>
                        <div className={styles.bookingServicesPriceWrapper}>
                          <p className={styles.bookingServicesPrice}>£{parseFloat(modalBookingDetailData?.total_payment || 0).toFixed(2)}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                {!!modalBookingDetailData?.comment && (
                  <div className={styles.bookingNotes}>
                    <p className={styles.bookingNotesDetail}>{modalBookingDetailData.comment}</p>
                  </div>
                )}
                {(modalBookingDetailData?.status === 0 || modalBookingDetailData?.status === 1 || modalBookingDetailData?.status === 2) && (
                  <>
                    <div className={styles.divider}></div>
                    <div className={styles.bookingDetailFooter}>
                      {modalBookingDetailData?.status === 0 && (
                        <>
                          <Button
                            disabled={loadingUpdateBookingStatus}
                            onClick={() => modalBookingDetailData?.id_booking && handleUpdateBookingStatus(modalBookingDetailData.id_booking, 'cancel')}
                            type='button'
                            variant=''
                            className={`${styles.bookingDetailFooterLink} ${styles.bookingDetailCancel}`}>
                            <span>
                              <IconXMark className={`svgr-icon ${styles.bookingDetailFooterLinkIcon} ${styles.IconXMark}`} />
                            </span>
                            <p className={styles.bookingDetailFooterLinkText}>Cancel</p>
                          </Button>
                        </>
                      )}
                      {modalBookingDetailData?.status === 1 && (
                        <>
                          <Button
                            disabled={loadingUpdateBookingStatus}
                            onClick={() => modalBookingDetailData?.id_booking && handleUpdateBookingStatus(modalBookingDetailData.id_booking, 'confirm')}
                            type='button'
                            variant=''
                            className={`${styles.bookingDetailFooterLink} ${styles.bookingDetailAcceptOrConfirm}`}>
                            <span>
                              <IconCheck className={`svgr-icon ${styles.bookingDetailFooterLinkIcon} ${styles.IconDateBlank}`} />
                            </span>
                            <p className={styles.bookingDetailFooterLinkText}>Accept</p>
                          </Button>
                        </>
                      )}
                      {modalBookingDetailData?.status === 2 && (
                        <>
                          <Button
                            disabled={loadingUpdateBookingStatus}
                            onClick={() => modalBookingDetailData?.id_booking && handleUpdateBookingStatus(modalBookingDetailData.id_booking, 'completed')}
                            type='button'
                            variant=''
                            className={`${styles.bookingDetailFooterLink} ${styles.bookingDetailAcceptOrConfirm}`}>
                            <span>
                              <IconCheck className={`svgr-icon ${styles.bookingDetailFooterLinkIcon} ${styles.IconDateBlank}`} />
                            </span>
                            <p className={styles.bookingDetailFooterLinkText}>Complete</p>
                          </Button>
                        </>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </Modal>
      )}
      {/* End Of : Modal Booking Detail */}
    </>
  );
};

export default Page;
