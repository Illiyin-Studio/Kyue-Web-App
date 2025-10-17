'use client'

import React, { useState, useEffect, useRef, forwardRef, useImperativeHandle } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Button, Container, Row, Col, Tab, Tabs, Nav, Badge, Modal } from 'react-bootstrap'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'
import 'react-datepicker/dist/react-datepicker.css'
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

import { Calendar } from 'react-date-range'
import 'react-date-range/dist/styles.css' // main style file
import 'react-date-range/dist/theme/default.css' // theme css file

import styles from './page.module.scss'
import IconXMark from '@/assets/images/icons/x-mark-20x20.svg'
import IconXMark24x24 from '@/assets/images/icons/x-mark-24x24.svg'
import IconApplePay from '@/assets/images/icons/icon-apple-pay-20x20.svg'
import IconMoney from '@/assets/images/icons/icon-money-24x24.svg'
import IconDownload from '@/assets/images/icons/icon-download-simple.svg'
import IconTrash from '@/assets/images/icons/icon-trash-20x20.svg'
import IconWarning from '@/assets/images/icons/icon-warning-20x20.svg'
import IconStar from '@/assets/images/icons/icon-star.svg'
import IconStar32 from '@/assets/images/icons/icon-star-32.svg'
import IconPlus from '@/assets/images/icons/icon-plus.svg'
import IconXDelete from '@/assets/images/icons/icon-x-mark.svg'
import IllustrationEmptyDate from '@/assets/images/icons/icon-date-success.svg'
import IconMorning from '@/assets/images/icons/icon-morning.svg'
import IconAfternoon from '@/assets/images/icons/icon-afternoon.svg'
import IconEvening from '@/assets/images/icons/icon-evening.svg'
import IconChevronLeft from '@/assets/images/icons/CaretLeft.svg'
import IconChevronRight from '@/assets/images/icons/CaretRight.svg'
import { useSession } from 'next-auth/react'
import { callAPI } from '@/lib/axiosHelper'
import moment from 'moment'
import BookingItem from './components/bookingItem/index'

const Page = () => {
  //handle 'empty' query string
  const searchParams = useSearchParams()
  const [isEmpty, setIsEmpty] = useState(!!(searchParams && (searchParams.get('empty') || '') == 'true'))

  // For date & time picker
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined)
  const [selectedTime, setSelectedTime] = useState('')
  const handleDateChange = (item: Date) => {
    setSelectedDate(item)
    setSelectedTime('')
  }

  const handleTimeChange = (event: React.MouseEvent<HTMLInputElement, MouseEvent>) => {
    const selectedTime = event.currentTarget.value.slice(-5)
    setSelectedTime(selectedTime)
  }
  const formatDate = (date: Date): string => {
    const options: Intl.DateTimeFormatOptions = {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }
    const formattedDate = date.toLocaleDateString(undefined, options)
    const [month, day, year] = formattedDate.split(' ')
    return `${day} ${month} ${year}`
  }

  //Active NavTab
  const [activeTab, setActiveTab] = useState('upcoming')
  const handleTabChange = (eventKey: any) => {
    setActiveTab(eventKey)
  }

  // Active Date Tab
  const [activeDateTab, setActiveDateTab] = useState('morning')
  const handleDateTabChange = (eventKey: any) => {
    setActiveDateTab(eventKey)
  }

  //text area count char
  const [text, setText] = useState('')
  const [count, setCount] = useState(0)
  const handleChange = (event: any) => {
    const { value } = event.target
    setText(value)
    setCount(value.length)
  }

  // function for reset modal state
  const resetRescheduleModal = () => {
    setText('')
    setCount(0)
    setSelectedDate(undefined)
    setSelectedTime('')
    setActiveDateTab('morning')
    setItemReschedule(null)
    setIdBookingModal(undefined)
    setError('')
  }

  //for modal pop up
  const [ModalRescheduled, setModalRescheduled] = useState(false)
  const [itemReschedule, setItemReschedule] = useState<any>(null)
  const handleModalRescheduledClose = () => {
    setModalRescheduled(false)
    resetRescheduleModal()
  }
  const handleModalRescheduledShow = (item: any) => {
    setItemReschedule(item)
    setIdBookingModal(item.id_booking)
    setModalRescheduled(true)
  }

  const [ModalCancel, setModalCancel] = useState(false)
  const [selectedItemCancel, setSelectedItemCancel] = useState<any>(null)
  const handleModalCancelClose = () => setModalCancel(false)
  const handleModalCancelShow = (partnerData: any) => {
    setIdBookingModal(partnerData?.id_booking)
    setSelectedItemCancel(partnerData)
    setModalCancel(true)
  }
  const [ModalDeveloped, setModalDeveloped] = useState(false)
  const handleModalDevelopedClose = () => setModalDeveloped(false)
  const handleModalDevelopedShow = () => {
    setModalDeveloped(true)
  }
  const handleModalRescheduledShowFromCancel = () => {
    setItemReschedule(selectedItemCancel)
    setIdBookingModal(selectedItemCancel?.id_booking)
    setModalRescheduled(true)
  }

  // Review Image Preview
  const [ModalImagePreview, setModalImagePreview] = useState(false)
  const [selectedImages, setSelectedImages] = useState<string[]>([])
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0)

  const handleModalImagePreviewClose = () => {
    setModalImagePreview(false)
    setSelectedImages([])
    setCurrentImageIndex(0)
  }

  const handleModalImagePreviewShow = (images: string[], selectedIndex: number = 0) => {
    setSelectedImages(images)
    setCurrentImageIndex(selectedIndex)
    setModalImagePreview(true)
  }

  const handlePreviousImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? selectedImages.length - 1 : prev - 1
    )
  }

  const handleNextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === selectedImages.length - 1 ? 0 : prev + 1
    )
  }

  const handleImageClick = (index: number) => {
    setCurrentImageIndex(index)
  }

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (ModalImagePreview) {
        switch (event.key) {
          case 'ArrowLeft':
            handlePreviousImage()
            break
          case 'ArrowRight':
            handleNextImage()
            break
          case 'Escape':
            handleModalImagePreviewClose()
            break
        }
      }
    }

    document.addEventListener('keydown', handleKeyPress)
    return () => {
      document.removeEventListener('keydown', handleKeyPress)
    }
  }, [ModalImagePreview, selectedImages])

  const [ModalReview, setModalReview] = useState(false)
  const handleModalReviewClose = () => setModalReview(false)
  const [dataPartnerModalReview, setDataPartnerModalReview] = useState<any>(null)
  const [idBookingModal, setIdBookingModal] = useState<number>()
  const handleModalReviewShow = (partnerData: any, idBooking: number) => {
    setActiveStar(0)
    setDataPartnerModalReview(partnerData)
    setIdBookingModal(idBooking)

    setModalReview(true)
  }

  const [ModalDate, setModalDate] = useState(false)
  const [ModalProfileImage, setModalProfileImage] = useState(false)
  const [selectedProfileData, setSelectedProfileData] = useState<any>(null)
  const handleModalProfileImageClose = () => {
    setModalProfileImage(false)
    setSelectedProfileData(null)
  }
  const handleModalProfileImageShow = (partnerData: any) => {
    setSelectedProfileData(partnerData)
    setModalProfileImage(true)
  }
  const handleModalDateClose = () => setModalDate(false)
  const handleModalDateShow = () => setModalDate(true)

  const generateTimeOptions = (startHour: any, endHour: any, interval: any) => {
    const options = []
    for (let hour = startHour; hour <= endHour; hour++) {
      for (let minute = 0; minute < 60; minute += interval) {
        const formattedHour = hour.toString().padStart(2, '0')
        const formattedMinute = minute.toString().padStart(2, '0')
        const time = `${formattedHour}:${formattedMinute}`
        options.push({ label: time, value: time })
      }
    }
    return options
  }

  const morningOptions = generateTimeOptions(7, 11, 15)
  const eveningOptions = generateTimeOptions(12, 17, 15)
  const nightOptions = generateTimeOptions(18, 22, 15)

  //For Review Star
  const [hoverStar, setHoverStar] = useState<number | null>(null)
  const [activeStar, setActiveStar] = useState<number | null>(0)

  const handleStarHover = (starNumber: number | null) => {
    if (starNumber !== null) {
      setHoverStar(starNumber) // Set the activeStar state when hovering
    } else {
      setHoverStar(null) // Clear the activeStar state when leaving
    }
  }

  const handleStarClick = (starNumber: number) => {
    setActiveStar(starNumber)
  }

  //Function Upload Image / Videos Preview
  const [files, setFiles] = useState<string[]>([])

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      Array.from(e.target.files).map(async (item: any, index: number) => {
        let reader = new FileReader()
        reader.readAsDataURL(item)
        reader.onload = () => {
          reader.result && setFiles((currentFiles) => [...currentFiles, reader.result as string])
        }
        reader.onerror = (error) => {
          console.log('Error: ', error)
        }
      })
    }
  }

  const handleRemoveFile = (fileIndex: number) => {
    const updatedFiles = [...files]
    updatedFiles.splice(fileIndex, 1)
    setFiles(updatedFiles)
  }

  //Active NavTab
  const router = useRouter()
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false)
  const [myBookings, setMyBookings] = useState<any>(null)
  const [upcomingEmpty, setUpcomingEmpty] = useState<boolean>(false)
  const [previousEmpty, setPreviousEmpty] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const { data: session, status } = useSession()

  // lazy and skeleton loading
  const [bookingsLoading, setBookingsLoading] = useState(false);

  useEffect(() => {
    if (status === 'authenticated') {
      setIsLoggedIn(true);
      const fetchBookings = async () => {
        setBookingsLoading(true);
        await retrieveMyBookings();
        setBookingsLoading(false);
      };
      fetchBookings();
    } else {
      router.replace('/');
    }
  }, [session]);

  const BookingItemSkeleton = () => {
    return (
      <div className={styles.myBookingsItem}>
        <div className={styles.myBookingsItemHeader}>
          <div className={styles.myBookingsItemHeaderLeft}>
            <Skeleton width={250} height={24} borderRadius="0.25rem" style={{ marginTop: '24px', marginLeft: '24px' }} />
            <Skeleton width={150} height={20} borderRadius="0.25rem" style={{  marginLeft: '24px' }} />
          </div>
        </div>
        <div className={styles.myBookingsItemContent}>
          <div className={styles.myBookingsItemContentLeft}>
            <div className={styles.checkoutContent}>
              <div className={styles.checkoutContentPlace}>
                <Skeleton width={825} height={96} borderRadius="0.25rem" style={{  marginLeft: '24px', marginTop: '48px' }}/>
              </div>
            </div>
            <div className={styles.checkoutServices}>
              <div className={styles.checkoutServicesItem}>
                <Skeleton width={150} height={16} borderRadius="0.25rem" style={{  marginLeft: '24px', marginTop: '20px' }}/>
                <Skeleton width={120} height={16} borderRadius="0.25rem" style={{  marginLeft: '24px' }}/>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const retrieveMyBookings = async () => {
    const payload = {
      id_customer: session?.user.id,
    }
    const { status, data: result, ok, error } = await callAPI('/my-booking/show', 'POST', payload, true)

    result.upcoming.length > 0 ? setUpcomingEmpty(false) : setUpcomingEmpty(true)
    result.previous.length > 0 ? setPreviousEmpty(false) : setPreviousEmpty(true)
    setMyBookings(result)
    console.log(result)
  }

  const durationFormatter = (input: number) => {
    const hours = Math.floor(input / 60)
    const minutes = input % 60

    let durationText
    input >= 60 ? (durationText = `${hours}hr`) : (durationText = '')
    if (minutes > 0) durationText += ` ${minutes}min`
    return durationText
  }

  const onSubmit = async (e: any) => {
    e.preventDefault()
    setError('')

    const payload = {
      id_booking: idBookingModal,
      id_customer: session?.user.id,
      star_rating: activeStar,
      comment: text,
      assets: files,
    }

    setLoading(true)

    const { status, data: result, ok, error } = await callAPI('/my-booking/leave-review', 'POST', payload, true)
    await retrieveMyBookings()

    setLoading(false)

    if (ok) {
      setModalReview(false)
      setFiles([])
      setText('')
      setCount(0)
      setActiveStar(0)
    }
  }

  const onSubmitReschedule = async (e: any) => {
    e.preventDefault()
    setError('')

    // Validation before submitting
    if (!selectedDate || !selectedTime) {
      setError('Please select both date and time')
      return
    }

    const date = moment(selectedDate).format('YYYY-MM-DD')
    const rescheduleDate = `${date} ${selectedTime}`

    const payload = {
      id_booking: idBookingModal,
      datetime: rescheduleDate,
      comment: text,
    }

    setLoading(true)

    try {
      const { status, data: result, ok, error } = await callAPI('/my-booking/reschedule', 'POST', payload, true)

      if (ok) {

        // reset all state
        setModalRescheduled(false)
        setText('')
        setCount(0)
        setSelectedDate(undefined)
        setSelectedTime('')
        setActiveDateTab('morning') // Reset tab default
        setItemReschedule(null) // Reset item
        setIdBookingModal(undefined) // Reset booking ID

        // Refresh data
        await retrieveMyBookings()

      } else {
        setError(error || 'Failed to reschedule booking')
      }
    } catch (error) {
      setError('An error occurred while rescheduling')
    } finally {
      setLoading(false)
    }
  }

  const onCancel = async (e: any) => {
    setError('')

    const payload = {
      id_booking: idBookingModal,
    }

    setLoading(true)

    const { status, data: result, ok, error } = await callAPI('/my-booking/cancel', 'POST', payload, true)
    await retrieveMyBookings()

    setLoading(false)

    if (ok) {
      setModalCancel(false)
    }
  }

  return (
    <>
      <div className={styles.myBookings}>
        <div className={styles.myBookingsHeader}>
          <h1 className={styles.myBookingsTitle}>My Bookings</h1>
        </div>
        <Tab.Container id='myBookingsTab' defaultActiveKey={activeTab} onSelect={handleTabChange}>
          <Row>
            <Col>
              <Nav variant='pills' className={`${styles.myBookingsNavHeader} ${'flex-column'}`}>
                <Nav.Item className={`${styles.myBookingsNavHeaderItem} ${activeTab === 'upcoming' ? styles.active : ''}`}>
                  <Nav.Link eventKey='upcoming' className={`${styles.myBookingsNavHeaderItemLink}`}>
                    Upcoming <span className={`${styles.myBookingsNavHeaderCount} ${styles.myBookingsNavHeaderCountUpcoming}`}>({myBookings?.upcoming.length ?? 0})</span>
                  </Nav.Link>
                </Nav.Item>
                <Nav.Item className={`${styles.myBookingsNavHeaderItem} ${activeTab === 'previous' ? styles.active : ''}`}>
                  <Nav.Link eventKey='previous' className={`${styles.myBookingsNavHeaderItemLink}`}>
                    Previous <span className={`${styles.myBookingsNavHeaderCount} ${styles.myBookingsNavHeaderCountUpcoming}`}>({myBookings?.previous.length ?? 0})</span>
                  </Nav.Link>
                </Nav.Item>
              </Nav>
            </Col>
          </Row>
          <Row>
            <Col>
              <Tab.Content className={styles.myBookingsTabContent}>
                <Tab.Pane className={`${styles.myBookingsTabPane} ${activeTab === 'upcoming' ? styles.active : ''}`} eventKey='upcoming'>
                  {bookingsLoading ? (
                    <>
                      <BookingItemSkeleton />
                    </>
                  ) : (
                    <>
                      {!upcomingEmpty && (
                        <div className={styles.myBookingsGroups}>
                          {myBookings?.upcoming.length > 0 &&
                            myBookings?.upcoming.map((item: any, index: number) => {
                              return (
                                <BookingItem
                                  item={item}
                                  handleModalCancelShow={(item) => {
                                    handleModalCancelShow(item)
                                  }}
                                  handleModalRescheduledShow={(item) => {
                                    handleModalRescheduledShow(item)
                                  }}
                                  handleModalProfileImageShow={(partnerData) => {
                                    handleModalProfileImageShow(partnerData)
                                  }}
                                  key={index}
                                />
                              )
                            })}
                        </div>
                      )}

                      {upcomingEmpty && (
                        <div className={styles.EmptyWrapper}>
                          <IllustrationEmptyDate className={`svgr-icon ${styles.EmptyWrapperSrc} ${styles.IllustrationEmptyDate}`} />
                          <div className={styles.emptyWrapperContent}>
                            <h4 className={styles.emptyWrapperContentTitle}>You don't have any upcoming bookings</h4>
                            <p className={styles.emptyWrapperContentSubtitle}>Have fun making some! Any booking you make will show up here</p>
                          </div>
                          <Button href='/search' variant='dark' className={styles.emptyWrapperButton}>
                            Search Service
                          </Button>
                        </div>
                      )}
                    </>
                  )}
                </Tab.Pane>
                <Tab.Pane className={`${styles.myBookingsTabPane} ${activeTab === 'previous' ? styles.active : ''}`} eventKey='previous'>
                  {bookingsLoading ? (
                    <>
                      <BookingItemSkeleton />
                    </>
                  ) : (
                    <>
                      {!previousEmpty && (
                        <div className={styles.myBookingsGroups}>
                          {myBookings?.previous.length > 0 &&
                            myBookings?.previous.map((item: any, index: number) => {
                              let datetimeCalendar: any = moment(item.datetime).calendar()
                              const duration = moment.duration(moment(item.end_datetime).diff(item.datetime)).asMinutes()
                              let mergedCalendar

                              if (datetimeCalendar.includes(' at ')) {
                                datetimeCalendar = datetimeCalendar.split(' at ')
                                let dateCalendar = moment(item.datetime).format('DD MMM YYYY')
                                mergedCalendar = `${datetimeCalendar[0] ?? '-'}, ${dateCalendar} at ${datetimeCalendar[1] ?? '-'}`
                              } else {
                                let dateCalendar = moment(item.datetime).format('DD MMM YYYY')
                                let timeCalendar = moment(item.datetime).format('HH:mm')
                                mergedCalendar = `${dateCalendar} at ${timeCalendar}`
                              }

                              return (
                                <div className={styles.myBookingsItem} key={index}>
                                  <div className={styles.myBookingsItemHeader}>
                                    <div className={styles.myBookingsItemHeaderLeft}>
                                      <div className={styles.myBookingsItemHeaderDate}>
                                        <p className={styles.myBookingsItemHeaderDateValue}>{mergedCalendar ?? '-'}</p>
                                      </div>
                                      <div className={styles.myBookingsItemHeaderBookingRef}>
                                        <p className={styles.myBookingsItemHeaderBookingRefLabel}>Booking Ref:</p>
                                        <p className={styles.myBookingsItemHeaderBookingRefValue}>#{item.booking_code}</p>
                                      </div>
                                    </div>
                                    {/* <div className={styles.myBookingsItemHeaderRight}>
                                      <Link href='#' className={`${styles.myBookingsItemHeaderLink} ${styles.myBookingsItemHeaderLinkReport}`} onClick={handleModalDevelopedShow}>
                                        <IconWarning className={`svgr-icon ${styles.myBookingsItemHeaderRightSrc} ${styles.IconWarning}`} />
                                      </Link>
                                      <Link href='#' className={`${styles.myBookingsItemHeaderLink} ${styles.myBookingsItemHeaderLinkDelete}`}>
                                        <IconTrash className={`svgr-icon ${styles.myBookingsItemHeaderRightSrc} ${styles.IconTrash}`} />
                                      </Link>
                                    </div> */}
                                  </div>
                                  <div className={styles.myBookingsItemDivider}></div>
                                  <div className={styles.myBookingsItemContent}>
                                    <div className={styles.myBookingsItemContentLeft}>
                                      <div className={styles.checkoutContent}>
                                        <div className={styles.checkoutContentPlace}>
                                          {item.partner.profile_icon !== null ? (
                                            <Image
                                              src={item.partner.profile_icon}
                                              width={100}
                                              height={100}
                                              alt="salon"
                                              className={styles.checkoutContentPlaceSrc}
                                              onClick={() => handleModalProfileImageShow(item.partner)}
                                              style={{ cursor: 'pointer' }}
                                            />
                                          ) : (
                                            <div
                                              className={styles.checkoutContentPlaceImageHandler}
                                              onClick={() => handleModalProfileImageShow(item.partner)}
                                              style={{ cursor: 'pointer' }}
                                            >
                                              <span>{item.partner.fullname.match(/\b(\w)/g)?.join('') ?? 'A'}</span>
                                            </div>
                                          )}

                                          <Link href={`/salon/${item.partner.uuid}`} className={styles.checkoutContentPlaceName}>
                                            {item.partner.company_name ?? '-'}
                                          </Link>
                                          <span className={`${styles.checkoutContentStatus} ${item.status === 3 ? styles.completed : styles.canceled}`}>{item.status === 3 ? 'Completed' : 'Canceled'}</span>
                                        </div>
                                        <div className={styles.checkoutContentStaffDuration}>
                                          <div className={styles.checkoutContentItem}>
                                            <p className={styles.checkoutContentItemTitle}>Specialist</p>
                                            <p className={styles.checkoutContentItemValue}>{item.staff.name ?? '-'}</p>
                                          </div>
                                          <div className={styles.checkoutContentItem}>
                                            <p className={styles.checkoutContentItemTitle}>Total Duration</p>
                                            <p className={styles.checkoutContentItemValue}>{durationFormatter(duration)}</p>
                                          </div>
                                        </div>
                                      </div>
                                      <div className={styles.checkoutServices}>
                                        {item.booking_service.map((item_service: any, index_service: number) => (
                                          <div className={styles.checkoutServicesItem} key={index_service}>
                                            <div className={styles.checkoutServicesItemName}>
                                              <p className={styles.checkoutServicesItemTitle}>{item_service.name_service}</p>
                                              <p className={styles.checkoutServicesItemDuration}>
                                                {item_service.range_time} <span className={styles.divider}></span> {durationFormatter(item_service.duration)}
                                              </p>
                                            </div>
                                            <div className={styles.checkoutServicesItemPrice}>
                                              <p className={styles.checkoutServicesItemPriceValue}>£{item_service.price.toFixed(2)}</p>
                                            </div>
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                    <div className={styles.myBookingsItemDivider}></div>
                                    <div className={styles.myBookingsItemContentTotal}>
                                      <div className={styles.myBookingsItemContentTotalContent}>
                                        <div className={styles.myBookingsItemContentTotalContentHeader}>
                                          <p className={styles.myBookingsItemContentTotalContentHeaderTitle}>Total</p>
                                          <p className={styles.myBookingsItemContentTotalContentHeaderValue}>£{item.total_payment.toFixed(2)}</p>
                                        </div>
                                        {item.status === 4 && (
                                          <>
                                            <Link href={item.payment_type == null ? `/salon/${item.partner.uuid}/book/checkout/${item.uuid}` : '#'} className={`${styles.myBookingsItemContentTotalButton} ${styles.myBookingsItemContentTotalButtonPaid}`}>
                                              {item.payment_type === 2 ? (
                                                <IconApplePay className={`svgr-icon ${styles.myBookingsItemContentTotalButtonIcon} ${styles.IconApplePay}`} />
                                              ) : (
                                                <IconMoney className={`svgr-icon ${styles.myBookingsItemContentTotalButtonIcon} ${styles.IconApplePay}`} />
                                              )}
                                              <p>
                                                {item.payment_type === 1
                                                  ? 'Paid with Credit Card'
                                                  : item.payment_type === 2
                                                    ? 'Paid with Apple Pay'
                                                    : item.payment_type === 3
                                                      ? 'Paid with Google Pay'
                                                      : item.payment_type === 4
                                                        ? 'Pay in Cash'
                                                        : 'Please select payment'}
                                              </p>
                                            </Link>
                                            <Link href='#' className={`${styles.myBookingsItemContentTotalButton} ${styles.myBookingsItemContentTotalButtonInvoice}`}>
                                              <IconDownload className={`svgr-icon ${styles.myBookingsItemContentTotalButtonIcon} ${styles.IconDownload}`} />
                                              <p>Get PDF Invoice</p>
                                            </Link>
                                          </>
                                        )}
                                      </div>
                                      <div className={styles.myBookingsItemContentTotalFooter}>
                                        <Link href={`/salon/${item.partner.uuid}/book`} className={styles.myBookingsItemContentTotalFooter}>
                                          <Button type='button' variant='dark'>
                                            Book Again
                                          </Button>
                                        </Link>
                                        {item.my_review === null && item.status !== 4 && (
                                          <Button
                                            type='button'
                                            variant='link'
                                            className={styles.myBookingsItemContentTotalFooterReview}
                                            onClick={(e) => {
                                              e.preventDefault()
                                              handleModalReviewShow(item.partner, item.id_booking)
                                            }}>
                                            Leave a Review
                                          </Button>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                  <div className={`${styles.myBookingsItemReview} ${item.my_review !== null ? '' : 'd-none'}`}>
                                    <p className={styles.myBookingsItemReviewTitle}>Your Review</p>
                                    <div className={styles.myBookingsItemReviewContent}>
                                      <div className={styles.myBookingsItemReviewContentHeader}>
                                        <div className={styles.myBookingsItemReviewContentHeaderImage}>
                                          {item.my_review !== null && item.my_review?.customer.profile_icon !== null ? (
                                            <Image
                                              src={item.my_review?.customer.profile_icon}
                                              className={styles.myBookingsItemReviewContentHeaderImageSrc}
                                              width={100}
                                              height={100}
                                              placeholder='empty'
                                              alt='Customer Profile'
                                              onClick={() => handleModalProfileImageShow(item.my_review.customer)}
                                              style={{ cursor: 'pointer' }}
                                            />
                                          ) : (
                                            <div
                                              className={styles.myBookingsItemReviewContentHeaderImageHandler}
                                              onClick={() => handleModalProfileImageShow(item.my_review?.customer)}
                                              style={{ cursor: 'pointer' }}
                                            >
                                              <span>{item.my_review?.customer.fullname.match(/\b(\w)/g)?.join('') ?? 'A'}</span>
                                            </div>
                                          )}
                                        </div>
                                        <div className={styles.myBookingsItemReviewContentHeaderProfileWrapper}>
                                          <p className={styles.myBookingsItemReviewContentHeaderProfileName}>{item.my_review?.customer.fullname ?? '-'}</p>
                                          <div className={styles.myBookingsItemReviewContentHeaderProfileRating}>
                                            <div className={styles.bookingRating}>
                                              {new Array(5).fill(0).map((value, index) => {
                                                if (index + 1 <= item.my_review?.star_rating) return <IconStar key={index} className={`svgr-icon ${styles.myBookingsItemReviewContentHeaderProfileRatingSrc} ${styles.IconStar}`} />
                                                else return <IconStar key={index} className={`svgr-icon ${styles.myBookingsItemReviewContentHeaderProfileRatingSrc} ${styles.IconStar} ${styles.disabled}`} />
                                              })}
                                            </div>
                                            <div className={styles.divider}></div>
                                            <p className={styles.ratingDates}>{moment(item.my_review?.created_at).format('MMM DD, YYYY')}</p>
                                          </div>
                                        </div>
                                      </div>
                                      <div className={styles.divider}></div>
                                      <div className={styles.myBookingsItemReviewContentBody}>{item.my_review?.comment ?? '-'}</div>
                                      <div className={styles.myBookingsItemReviewContentFilesWrapper}>
                                        <div className={styles.myBookingsItemReviewContentFilesGroup}>
                                          {item.my_review?.review_asset.map((assetItem: any, index: number) => {
                                            if (assetItem.asset_url.includes('png') || assetItem.asset_url.includes('jpg') || assetItem.asset_url.includes('jpeg') || assetItem.asset_url.includes('svg'))
                                              return (
                                                <div className={styles.myBookingsItemReviewContentFilesItem} key={index}>
                                                  <Image
                                                    className={styles.myBookingsItemReviewContentFilesItemSrc}
                                                    src={assetItem.asset_url}
                                                    placeholder='empty'
                                                    alt={`asset-comment-${index}`}
                                                    width={80}
                                                    height={80}
                                                    onClick={() => {
                                                      const imageUrls = item.my_review?.review_asset
                                                        .filter((asset: any) =>
                                                          asset.asset_url.includes('png') ||
                                                          asset.asset_url.includes('jpg') ||
                                                          asset.asset_url.includes('jpeg') ||
                                                          asset.asset_url.includes('webp') ||
                                                          asset.asset_url.includes('svg')
                                                        )
                                                        .map((asset: any) => asset.asset_url)
                                                      const imageIndex = imageUrls.findIndex((url: string) => url === assetItem.asset_url)
                                                      handleModalImagePreviewShow(imageUrls, imageIndex)
                                                    }}
                                                    style={{ cursor: 'pointer' }}
                                                  />
                                                </div>
                                              )
                                            else
                                              return (
                                                <div className={styles.myBookingsItemReviewContentFilesItem} key={index}>
                                                  <video className={styles.myBookingsItemReviewContentFilesItemSrc} src={assetItem.asset_url} autoPlay={true} loop={true} placeholder='empty' width={80} height={80} />
                                                </div>
                                              )
                                          })}
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              )
                            })}
                        </div>
                      )}

                      {previousEmpty && (
                        <div className={styles.EmptyWrapper}>
                          <IllustrationEmptyDate className={`svgr-icon ${styles.EmptyWrapperSrc} ${styles.IllustrationEmptyDate}`} />
                          <div className={styles.emptyWrapperContent}>
                            <h4 className={styles.emptyWrapperContentTitle}>You don’t have any previous bookings</h4>
                            <p className={styles.emptyWrapperContentSubtitle}>Have fun making some! Any booking you make will show up here</p>
                          </div>
                          <Button href='/search' variant='dark' className={styles.emptyWrapperButton}>
                            Search Service
                          </Button>
                        </div>
                      )}
                    </>
                  )}
                </Tab.Pane>
              </Tab.Content>
            </Col>
          </Row>
        </Tab.Container>
      </div>

      {/* Start Of : Modal Cancel  */}
      <Modal show={ModalDeveloped} onHide={handleModalDevelopedClose} animation={true} centered={true} dialogClassName={`${styles.modalBootstrap} ${styles.modalCancel}`} contentClassName={`${styles.modalCancelContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.modalCancelWrapper}`}>
          <div className={styles.modalHeader}>
            <h4></h4>
            <button
              className={styles.modalClose}
              onClick={() => {
                handleModalDevelopedClose()
              }}>
              <IconXMark24x24 className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark24x24}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentCancel}`}>
              <h4 className={`${styles.modalContentCancelTitle}`}>Feature Will Be Developed Soon</h4>
              <p className={`${styles.modalContentCancelSubtitle}`}>Exciting Feature in Progress! Stay tuned for updates as we enhance your experience. 🚀</p>
              <div className={`${styles.modalContentCancelButtonWrapper}`}>
                <Button type='button' variant='dark' onClick={handleModalDevelopedClose} disabled={loading}>
                  Got it!
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Cancel  */}
      {/* Start Of : Modal Cancel  */}
      <Modal show={ModalCancel} onHide={handleModalCancelClose} animation={true} centered={true} dialogClassName={`${styles.modalBootstrap} ${styles.modalCancel}`} contentClassName={`${styles.modalCancelContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.modalCancelWrapper}`}>
          <div className={styles.modalHeader}>
            <h4></h4>
            <button
              className={styles.modalClose}
              onClick={() => {
                handleModalCancelClose()
              }}>
              <IconXMark24x24 className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark24x24}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentCancel}`}>
              <h4 className={`${styles.modalContentCancelTitle}`}>Are you sure you want to cancel?</h4>
              <p className={`${styles.modalContentCancelSubtitle}`}>If you want to change the appointment time, you can reschedule your appointment.</p>
              <div className={`${styles.modalContentCancelButtonWrapper}`}>
                <Button type='button' variant='dark' onClick={handleModalRescheduledShowFromCancel} disabled={loading} className={`${styles.modalContentCancelButtonReschedule}`}>
                  Reschedule
                </Button>
                <Button type='button' variant='link' onClick={onCancel} disabled={loading} className={`${styles.modalContentCancelButtonCancel}`}>
                  {loading ? 'Loading...' : 'Cancel'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Cancel  */}
      {/* Start Of : Modal Review  */}
      <Modal show={ModalReview} onHide={handleModalReviewClose} animation={true} centered={true} dialogClassName={`${styles.modalBootstrap} ${styles.modalReview}`} contentClassName={`${styles.modalReviewContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.modalReviewWrapper}`}>
          <div className={styles.modalHeader}>
            <h4>Leave a Review</h4>
            <button
              className={styles.modalClose}
              onClick={() => {
                handleModalReviewClose()
              }}>
              <IconXMark24x24 className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark24x24}`} />
            </button>
          </div>
          <form onSubmit={onSubmit} className={styles.modalContent}>
            <div className={`${styles.modalContentReview}`}>
              <div className={styles.modalContentReviewContent}>
                {dataPartnerModalReview?.profile_icon !== null ? (
                  <Image src={dataPartnerModalReview?.profile_icon} width={100} height={100} alt='salon' className={styles.checkoutContentPlaceSrc} loading="lazy"/>
                ) : (
                  <div className={styles.modalContentReviewContentImageHandler}>
                    <span>{dataPartnerModalReview.fullname.match(/\b(\w)/g)?.join('') ?? 'A'}</span>
                  </div>
                )}

                <div className={styles.modalContentReviewContentPlace}>
                  <p className={styles.modalContentReviewContentPlaceName}>{dataPartnerModalReview?.fullname ?? '-'}</p>
                  <p className={styles.modalContentReviewContentPlaceAddress}>{dataPartnerModalReview?.address ?? '-'}</p>
                </div>
              </div>
              <div className={styles.modalContentReviewRating}>
                {[1, 2, 3, 4, 5].map((starNumber, indexStar) => (
                  <div
                    className={`${styles.modalContentReviewRatingItem}
                                ${hoverStar !== null && starNumber <= (hoverStar as number) && styles.activeHovered}
                                ${activeStar !== null && starNumber <= (activeStar as number) && styles.activeChecked}`}
                    key={starNumber}>
                    <input type='checkbox' id={`ReviewStar${starNumber}`} name='ReviewRatingStar' value={`ReviewStar${starNumber}`} className={styles.modalContentReviewRatingItemCheck} />
                    <label
                      htmlFor={`ReviewStar${starNumber}`}
                      className={`${styles.modalContentReviewRatingItemCheckLabel}`}
                      onMouseEnter={() => handleStarHover(starNumber)}
                      onMouseLeave={() => handleStarHover(null)}
                      onClick={() => handleStarClick(starNumber)}>
                      <IconStar32 className={`svgr-icon ${styles.modalContentReviewRatingSrc} ${styles.IconStar32}`} />
                    </label>
                  </div>
                ))}
              </div>
              <div className={styles.modalContentDivider}></div>
              <div className={styles.modalContentReviewComment}>
                <p className={styles.modalContentReviewCommentTitle}>Leave a comment</p>
                <div className={styles.modalContentReviewCommentInput}>
                  <textarea className={styles.modalContentReviewCommentInputTextarea} value={text} onChange={handleChange} maxLength={250} />
                  <p className={styles.modalContentReviewCommentInputCount}>{count}/250</p>
                </div>
              </div>
              <div className={styles.modalContentReviewUpload}>
                <p className={styles.modalContentReviewUploadTitle}>Upload a photo or video</p>
                <div className={styles.modalContentReviewUploadWrapper}>
                  <div className={styles.modalContentReviewUploadGroup}>
                    <label htmlFor='fileInput' className={styles.modalContentReviewUploadItem}>
                      <input type='file' id='fileInput' multiple accept='image/*, video/*' onChange={handleFileChange} className={styles.fileInput} />
                      <IconPlus className={`svgr-icon ${styles.fileInputLabelSrc} ${styles.IconPlus}`} />
                    </label>
                    {files.map((file, index) => (
                      <div key={index} className={styles.modalContentReviewUploadItem}>
                        <div className={styles.filePreview}>
                          {file.includes('image') ? (
                            <img src={file} alt={`Preview ${index}`} />
                          ) : (
                            <video autoPlay={true} loop={true}>
                              <source src={file} type='video/mp4' />
                              Your browser does not support the video tag.
                            </video>
                          )}
                        </div>
                        <button
                          className={styles.filePreviewDelete}
                          onClick={(e) => {
                            e.preventDefault()
                            e.stopPropagation()
                            handleRemoveFile(index)
                          }}>
                          <IconXDelete className={`svgr-icon ${styles.filePreviewDeleteSrc} ${styles.IconXDelete}`} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <Button type='submit' disabled={loading} variant='dark' className={`${styles.modalContentReviewButton}`}>
                {loading ? 'Loading...' : 'Leave a Review'}
              </Button>
            </div>
          </form>
        </div>
      </Modal>
      {/* End Of : Modal Review  */}
      {/* Start Of : Modal Rescheduled  */}
      <Modal show={ModalRescheduled} onHide={handleModalRescheduledClose} animation={true} centered={true} dialogClassName={`${styles.modalBootstrap} ${styles.modalRescheduled}`} contentClassName={`${styles.modalRescheduledContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.modalRescheduledWrapper}`}>
          <div className={styles.modalHeader}>
            <h4>Reschedule Booking</h4>
            <button
              className={styles.modalClose}
              onClick={() => {
                handleModalRescheduledClose()
              }}>
              <IconXMark24x24 className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark24x24}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <form onSubmit={onSubmitReschedule} className={`${styles.modalContentRescheduled}`}>
              <div className={`${styles.modalContentRescheduledWrapper}`}>
                <div className={styles.rescheduleContent}>
                  <div className={styles.rescheduleContentPlace}>
                    {itemReschedule?.partner && itemReschedule.partner.profile_icon !== null ? (
                      <Image
                        src={itemReschedule.partner.profile_icon}
                        alt='salon'
                        width={100}
                        height={100}
                        className={styles.rescheduleContentPlaceSrc}
                        loading='lazy'
                      />
                    ) : (
                      <div className={styles.rescheduleContentPlaceImageHandler}>
                        <span>{itemReschedule?.partner?.company_name.match(/\b(\w)/g)?.join('') ?? 'A'}</span>
                      </div>
                    )}
                    <p className={styles.rescheduleContentPlaceName}>{itemReschedule?.partner?.fullname}</p>
                  </div>
                  <div className={styles.rescheduleContentStaffDuration}>
                    <div className={styles.rescheduleContentItem}>
                      <p className={styles.rescheduleContentItemTitle}>Specialist</p>
                      <p className={styles.rescheduleContentItemValue}>{itemReschedule?.staff.name}</p>
                    </div>
                    <div className={styles.rescheduleContentItem}>
                      <p className={styles.rescheduleContentItemTitle}>Total Duration</p>
                      <p className={styles.rescheduleContentItemValue}>
                        {itemReschedule?.end_datetime !== null && itemReschedule?.datetime !== null ? durationFormatter(moment.duration(moment(itemReschedule?.end_datetime).diff(itemReschedule?.datetime)).asMinutes()) : '-'}
                      </p>
                    </div>
                  </div>
                  <div className={styles.divider}></div>
                  {itemReschedule?.booking_service.map((item_service: any, index_service: number) => (
                    <div className={styles.rescheduleServicesItem} key={index_service}>
                      <div className={styles.rescheduleServicesItemName}>
                        <p className={styles.rescheduleServicesItemTitle}>{item_service.name_service}</p>
                        <p className={styles.rescheduleServicesItemDuration}>
                          {item_service.range_time} <span className={styles.divider}></span> {item_service.duration !== null ? durationFormatter(item_service.duration) : '-'}
                        </p>
                      </div>
                      {index_service === 0 && (
                        <div className={styles.rescheduleServicesItemPrice}>
                          <p className={styles.rescheduleServicesItemPriceValue}>£{itemReschedule?.total_payment.toFixed(2) ?? 0}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor='formUserPassword' className={styles.formGroupLabel}>
                    Select Date and Time
                  </label>
                  <div className={styles.formGroupDatepicker}>
                    <Link
                      href='#'
                      className={styles.bookingDateInput}
                      onClick={(e) => {
                        e.preventDefault()
                        handleModalDateShow()
                      }}>
                      <div className={styles.bookingDateInputContent}>
                        <svg xmlns='http://www.w3.org/2000/svg' width={20} height={20} viewBox='0 0 20 20' fill='none'>
                          <path
                            d='M16.25 3.125H3.75C3.40482 3.125 3.125 3.40482 3.125 3.75V16.25C3.125 16.5952 3.40482 16.875 3.75 16.875H16.25C16.5952 16.875 16.875 16.5952 16.875 16.25V3.75C16.875 3.40482 16.5952 3.125 16.25 3.125Z'
                            stroke='#162238'
                            strokeWidth='1.5'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          />
                          <path d='M13.75 1.875V4.375' stroke='#162238' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' />
                          <path d='M6.25 1.875V4.375' stroke='#162238' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' />
                          <path d='M3.125 6.875H16.875' stroke='#162238' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' />
                        </svg>
                        <p className={`${styles.bookingDateInputValue} ${selectedDate || selectedTime ? styles.filled : ''}`}>
                          {selectedDate ? formatDate(selectedDate) : 'Date'}
                          {selectedTime ? ` ${selectedTime}` : ' and Time'}
                        </p>
                      </div>
                      <div className={styles.bookingDateInputIcon}>
                        <svg xmlns='http://www.w3.org/2000/svg' width={20} height={20} viewBox='0 0 20 20' fill='none' className={ModalDate ? styles.arrowUp : styles.arrowDown}>
                          <path d='M16.25 7.5L10 13.75L3.75 7.5' stroke='#959EAE' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' />
                        </svg>
                      </div>
                    </Link>
                  </div>
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor='RescheduledComment' className={styles.formGroupLabel}>
                    Leave a comment <span>(Optional)</span>
                  </label>
                  <div className={styles.formGroupTextarea}>
                    <textarea id='RescheduledComment' className={styles.formGroupTextareaInput} value={text} onChange={handleChange} maxLength={250} />
                    <p className={styles.formGroupTextareaCount}>{count}/250</p>
                  </div>
                </div>
              </div>
              {error && (
                <div className={styles.errorMessage}>
                  <p style={{ color: 'red', fontSize: '14px', marginBottom: '16px' }}>
                    {error}
                  </p>
                </div>
              )}
              <Button type='submit' disabled={loading} variant='dark' className={`${styles.rescheduleSubmit}`}>
                {loading ? 'Loading...' : 'Save Changes'}
              </Button>
            </form>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Rescheduled  */}
      {/* Start Of : Modal Dates  */}
      <Modal show={ModalDate} onHide={handleModalDateClose} animation={true} centered={true} dialogClassName={`${styles.modalBootstrap} ${styles.ModalDate}`} contentClassName={`${styles.ModalDateContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.ModalDateWrapper}`}>
          <div className={styles.modalHeader}>
            <h4>Select Time and Date</h4>
            <button
              className={styles.modalClose}
              onClick={() => {
                handleModalDateClose()
              }}>
              <IconXMark className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentDate} ${'modalContentDate'}`}>
              {/* <DateRange ranges={selectedDate} onChange={handleSelect} /> */}
              <Calendar onChange={handleDateChange} date={selectedDate} minDate={moment().toDate()} />

              <div className={styles.divider}></div>
              <Tab.Container id='bookingTimes' defaultActiveKey={activeDateTab} onSelect={handleDateTabChange}>
                <Row>
                  <Col>
                    <Nav variant='pills' className={`${styles.timesNavHeader} ${'flex-column'}`}>
                      <Nav.Item className={`${styles.timesNavHeaderItem} ${activeDateTab === 'morning' ? styles.active : ''}`}>
                        <Nav.Link eventKey='morning'>
                          <IconMorning className={`svgr-icon ${styles.timesNavHeaderIcon} ${styles.IconMorning}`} />
                          Morning
                        </Nav.Link>
                      </Nav.Item>
                      <Nav.Item className={`${styles.timesNavHeaderItem} ${activeDateTab === 'afternoon' ? styles.active : ''}`}>
                        <Nav.Link eventKey='afternoon'>
                          <IconAfternoon className={`svgr-icon ${styles.timesNavHeaderIcon} ${styles.IconAfternoon}`} />
                          Afternoon
                        </Nav.Link>
                      </Nav.Item>
                      <Nav.Item className={`${styles.timesNavHeaderItem} ${activeDateTab === 'evening' ? styles.active : ''}`}>
                        <Nav.Link eventKey='evening'>
                          <IconEvening className={`svgr-icon ${styles.timesNavHeaderIcon} ${styles.IconEvening}`} />
                          Evening
                        </Nav.Link>
                      </Nav.Item>
                    </Nav>
                  </Col>
                </Row>
                <Row>
                  <Col>
                    <Tab.Content className={styles.bookingTimesTabContent}>
                      <Tab.Pane className={styles.bookingTimesTabPane} eventKey='morning'>
                        {morningOptions.map((option, index) => (
                          <div className={styles.bookingTimesItem} key={index}>
                            <input type="radio" onChange={() => { }} onClick={handleTimeChange} id={`morning-${option.value}`} name="bookingTimesRadio" value={`morning-${option.value}`} className={styles.bookingTimesRadioInput} checked={selectedTime == option.value} disabled={(moment().format('YYYY-MM-DD') == moment(selectedDate).format('YYYY-MM-DD') && moment().format('HH:mm') >= option.value) ? true : false} /><label htmlFor={`morning-${option.value}`} className={styles.bookingTimesRadioLabel}>{option.label}</label>
                          </div>
                        ))}
                      </Tab.Pane>
                      <Tab.Pane className={styles.bookingTimesTabPane} eventKey='afternoon'>
                        {eveningOptions.map((option, index) => (
                          <div className={styles.bookingTimesItem} key={index}>
                            <input type="radio" onChange={() => { }} onClick={handleTimeChange} id={`morning-${option.value}`} name="bookingTimesRadio" value={`morning-${option.value}`} className={styles.bookingTimesRadioInput} checked={selectedTime == option.value} disabled={(moment().format('YYYY-MM-DD') == moment(selectedDate).format('YYYY-MM-DD') && moment().format('HH:mm') >= option.value) ? true : false} /><label htmlFor={`morning-${option.value}`} className={styles.bookingTimesRadioLabel}>{option.label}</label>
                          </div>
                        ))}
                      </Tab.Pane>
                      <Tab.Pane className={styles.bookingTimesTabPane} eventKey='evening'>
                        {nightOptions.map((option, index) => (
                          <div className={styles.bookingTimesItem} key={index}>
                            <input type="radio" onChange={() => { }} onClick={handleTimeChange} id={`morning-${option.value}`} name="bookingTimesRadio" value={`morning-${option.value}`} className={styles.bookingTimesRadioInput} checked={selectedTime == option.value} disabled={(moment().format('YYYY-MM-DD') == moment(selectedDate).format('YYYY-MM-DD') && moment().format('HH:mm') >= option.value) ? true : false} /><label htmlFor={`morning-${option.value}`} className={styles.bookingTimesRadioLabel}>{option.label}</label>
                          </div>
                        ))}
                      </Tab.Pane>
                    </Tab.Content>
                  </Col>
                </Row>
              </Tab.Container>
            </div>
            <div className={styles.modalContentSubmit}>
              <Button
                onClick={() => {
                  if (selectedDate && selectedTime) {
                    handleModalDateClose()
                  } else {
                    setError('Please select both date and time')
                  }
                }}
                variant='dark'
                className={`${styles.modalContentSubmitButton}`}
                disabled={!selectedDate || !selectedTime}
              >
                Save Change
              </Button>
            </div>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Dates  */}
      {/* Start Of : Modal Profile Image  */}
      <Modal
        show={ModalProfileImage}
        onHide={handleModalProfileImageClose}
        animation={true}
        centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.modalProfileImage}`}
        contentClassName={`${styles.modalProfileImageContainer}`}
      >
        <div className={`${styles.modalWrapper} ${styles.modalProfileImageWrapper}`}>
          <div className={styles.modalHeader}>
            <h4>Profile Photo</h4>
            <button
              className={styles.modalClose}
              onClick={handleModalProfileImageClose}>
              <IconXMark24x24 className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark24x24}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentProfileImage}`}>
              <div className={styles.modalProfileImageContent}>
                {selectedProfileData?.profile_icon !== null ? (
                  <div className={styles.modalProfileImageContainer}>
                    <Image
                      src={selectedProfileData?.profile_icon}
                      width={300}
                      height={300}
                      alt="Profile"
                      className={styles.modalProfileImageSrc}
                      loading='lazy'
                    />
                  </div>
                ) : (
                  <div className={styles.modalProfileImagePlaceholder}>
                    <div className={styles.modalProfileImagePlaceholderIcon}>
                      <span>{selectedProfileData?.fullname?.match(/\b(\w)/g)?.join('') ?? selectedProfileData?.company_name?.match(/\b(\w)/g)?.join('') ?? 'A'}</span>
                    </div>
                  </div>
                )}
                <div className={styles.modalProfileImageInfo}>
                  <h5 className={styles.modalProfileImageName}>
                    {selectedProfileData?.fullname ?? selectedProfileData?.company_name ?? '-'}
                  </h5>
                  {selectedProfileData?.address && (
                    <p className={styles.modalProfileImageAddress}>
                      {selectedProfileData.address}
                    </p>
                  )}
                  {selectedProfileData?.phone && (
                    <p className={styles.modalProfileImagePhone}>
                      {selectedProfileData.phone}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Profile Image  */}
      {/* Start Of : Modal Image Preview with Carousel */}
      <Modal
        show={ModalImagePreview}
        onHide={handleModalImagePreviewClose}
        animation={true}
        centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.modalImagePreview}`}
        contentClassName={`${styles.modalImagePreviewContainer}`}
      >
        <div className={`${styles.modalWrapper} ${styles.modalImagePreviewWrapper}`}>
          <div className={styles.modalHeader}>
            <h4>
              Image Preview
              {selectedImages.length > 1 && (
                <span className={styles.modalImageCounter}>
                  {currentImageIndex + 1} / {selectedImages.length}
                </span>
              )}
            </h4>
            <button
              className={styles.modalClose}
              onClick={handleModalImagePreviewClose}>
              <IconXMark24x24 className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark24x24}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentImagePreview}`}>
              <div className={styles.modalImagePreviewContent}>
                {/* Main Image Display */}
                <div className={styles.modalImagePreviewContainer}>
                  {selectedImages.length > 0 && (
                    <Image
                      src={selectedImages[currentImageIndex]}
                      width={500}
                      height={500}
                      alt={`Preview ${currentImageIndex + 1}`}
                      className={styles.modalImagePreviewSrc}
                      loading='lazy'
                    />
                  )}

                  {/* Navigation Arrows - Only show if more than 1 image */}
                  {selectedImages.length > 1 && (
                    <>
                      <button
                        className={`${styles.carouselNavButton} ${styles.carouselNavButtonPrev}`}
                        onClick={handlePreviousImage}
                      >
                        <IconChevronLeft className={`svgr-icon ${styles.carouselNavIcon}`} />
                      </button>
                      <button
                        className={`${styles.carouselNavButton} ${styles.carouselNavButtonNext}`}
                        onClick={handleNextImage}
                      >
                        <IconChevronRight className={`svgr-icon ${styles.carouselNavIcon}`} />
                      </button>
                    </>
                  )}
                </div>

                {/* Thumbnail Navigation - Only show if more than 1 image */}
                {selectedImages.length > 1 && (
                  <div className={styles.modalImageThumbnails}>
                    {selectedImages.map((imageUrl, index) => (
                      <div
                        key={index}
                        className={`${styles.modalImageThumbnailItem} ${
                          index === currentImageIndex ? styles.active : ''
                        }`}
                        onClick={() => handleImageClick(index)}
                      >
                        <Image
                          src={imageUrl}
                          width={60}
                          height={60}
                          alt={`Thumbnail ${index + 1}`}
                          className={styles.modalImageThumbnailSrc}
                          loading='lazy'
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Image Preview with Carousel */}
    </>
  )
}

export default Page
