'use client'

import React, { useState, useEffect, useRef } from "react"
import InnerLayout from '@/app/(customer)/components/layout'
import { Button, Container, Row, Col, Tab, Tabs, Nav, Modal } from 'react-bootstrap'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'

//Slick Slider
import Slider, { Settings } from "react-slick"
import "slick-carousel/slick/slick.css"
import "slick-carousel/slick/slick-theme.css"

//DatePicker
import { Calendar } from 'react-date-range'
import 'react-date-range/dist/styles.css' // main style file
import 'react-date-range/dist/theme/default.css' // theme css file

import styles from './page.module.scss'
import salonFive from '@/assets/images/illustration/salon-5.png'
import salonPlaceholder from '@/assets/images/placeholder.png'
import IconStar from '@/assets/images/icons/icon-star.svg'
import IconMapPin from '@/assets/images/icons/icon-map-pin-v2.svg'
import IconCheck from '@/assets/images/icons/icon-check-circle.svg'
import IconXMark from '@/assets/images/icons/icon-x-mark.svg'
import IconMorning from '@/assets/images/icons/icon-morning.svg'
import IconAfternoon from '@/assets/images/icons/icon-afternoon.svg'
import IconEvening from '@/assets/images/icons/icon-evening.svg'
import { usePathname, useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { callAPI } from "@/lib/axiosHelper"
import moment from "moment"

interface Props {
  data: {
    uuid: string,
    id_partner: string,
  }
}

const Page = ({ data: { uuid, id_partner } }: Props) => {
  const router = useRouter()
  const pathName = usePathname()
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false)
  const [location, setLocation] = useState<any>(null)

  const { data: session, status } = useSession()
  useEffect(() => {
    if (status === 'authenticated') setIsLoggedIn(true)
    // else router.replace('/signin')
  }, [session])

  // go back to previous page
  function goBack() {
    window.history.back()
  }

  //text area count char
  const [text, setText] = useState('')
  const [count, setCount] = useState(0)
  const handleChange = (event: any) => {
    const { value } = event.target
    setText(value)
    setCount(value.length)
  }

  //for modal pop up
  const [modalOpen, setModalOpen] = useState({
    modalDate: false,
    modalServices: false,
    modalConfrim: false,
    // Add more modal states as needed
  })
  const modalWrapperRef: any = useRef(null)

  //for open and close modal
  const openModal = (modalName: any) => {
    setModalOpen((prevModalOpen) => ({
      ...prevModalOpen,
      [modalName]: true,
    }))

    setTimeout(() => {
      setModalOpen((prevModalOpen) => ({
        ...prevModalOpen,
        [modalName]: true,
      }))
    }, 100)
  }

  const closeModal = () => {
    setModalOpen((prevModalOpen) => ({
      ...prevModalOpen,
      modalDate: false,
      modalServices: false,
      modalConfrim: false,
      // Add more modal states as needed
    }))
  }

  //for close the modal when click outside wrapper
  useEffect(() => {
    const handleOutsideClick = (event: any) => {
      if (!event.target.closest(`.${styles.modalWrapper}`)) {
        closeModal()
      }
    }
    if (modalOpen) {
      document.addEventListener('click', handleOutsideClick)
    }
    return () => {
      document.removeEventListener('click', handleOutsideClick)
    }
  }, [modalOpen])

  //for date picker and time pick
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined)
  const [selectedTime, setSelectedTime] = useState('')
  const [bookedStaffHour, setBookedStaffHour] = useState([])

  const handleDateChange = async (item: Date) => {
    setSelectedDate(item)
    setSelectedTime('')

    const payload = {
      id_staff: selectedStaff,
      date: moment(item).format('YYYY-MM-DD'),
    }

    const { status, data: dataStaffHour, ok, error } = await callAPI('/booking/staff-hour-booked', 'POST', payload, true)
    setBookedStaffHour(dataStaffHour)
  }

  const handleTimeChange = (event: React.MouseEvent<HTMLInputElement, MouseEvent>) => {
    const selectedTime = event.currentTarget.value.slice(-5)
    setSelectedTime(selectedTime)
  }

  //convert date
  const formatDate = (date: Date): string => {
    const dateMoment = moment(date)
    return dateMoment.format('dddd, D MMM YYYY')
  }

  const formatDateForParams = (date: any) => {
    const formattedDate = date.toLocaleString('fr-CA')
    const [fixedDate] = formattedDate.split(' ')
    return fixedDate
  }

  //for selected services and function
  const [selectedItems, setSelectedItems] = useState<string[]>([])
  const [selectedCategory, setSelectedCategory] = useState<number[]>([])
  const [isActiveSelected, setisActiveSelected] = useState(false)
  const [selectedPrice, setSelectedPrice] = useState<number[]>([])
  const [totalPrice, setTotalPrice] = useState<number>(0)
  const [selectedDuration, setSelectedDuration] = useState<number[]>([])
  const [totalDuration, setTotalDuration] = useState<number>(0)


  const handleSelectButtonClick = (itemName: string, price: number, duration: number, partnerCategory: number) => {
    const updatedItems = [...selectedItems]
    const updatedPrice = [...selectedPrice]
    const updatedDuration = [...selectedDuration]
    const updatedCategory = [...selectedCategory]
    const itemIndex = updatedItems.indexOf(itemName)

    if (itemIndex !== -1) {
      updatedItems.splice(itemIndex, 1)
      updatedPrice.splice(itemIndex, 1)
      updatedDuration.splice(itemIndex, 1)
      updatedCategory.splice(itemIndex, 1)
    } else {
      updatedItems.push(itemName)
      updatedPrice.push(price)
      updatedDuration.push(duration)
      updatedCategory.push(partnerCategory)
    }

    setSelectedItems(updatedItems)
    setSelectedPrice(updatedPrice)
    setSelectedDuration(updatedDuration)
    setSelectedCategory(updatedCategory)

    localStorage.setItem('selectedService', JSON.stringify(updatedItems))
    localStorage.setItem('selectedPrice', JSON.stringify(updatedPrice))
    localStorage.setItem('selectedDuration', JSON.stringify(updatedDuration))
    localStorage.setItem('selectedCategory', JSON.stringify(updatedCategory))

    const sumPrice = updatedPrice.reduce((pv, cv) => pv + cv, 0)
    setTotalPrice(sumPrice)

    const sumDuration = updatedDuration.reduce((pv, cv) => Number(pv + cv), 0)
    setTotalDuration(sumDuration)

    if (updatedItems.length === 0 || (updatedItems.length === selectedItems.length && itemIndex !== -1)) {
      setisActiveSelected(false)
    } else {
      setisActiveSelected(true)
    }
  }

  const handleRemoveButtonClick = (itemName: string) => {
    const updatedItems = [...selectedItems]
    const updatedPrice = [...selectedPrice]
    const updatedDuration = [...selectedDuration]
    const updatedCategory = [...selectedCategory]
    const itemIndex = updatedItems.indexOf(itemName)

    updatedItems.splice(itemIndex, 1)
    updatedPrice.splice(itemIndex, 1)
    updatedDuration.splice(itemIndex, 1)
    updatedCategory.splice(itemIndex, 1)

    setSelectedItems(updatedItems)
    setSelectedPrice(updatedPrice)
    setSelectedDuration(updatedDuration)
    setSelectedCategory(updatedCategory)

    localStorage.setItem('selectedService', JSON.stringify(updatedItems))
    localStorage.setItem('selectedPrice', JSON.stringify(updatedPrice))
    localStorage.setItem('selectedDuration', JSON.stringify(updatedDuration))
    localStorage.setItem('selectedCategory', JSON.stringify(updatedCategory))

    const sumPrice = updatedPrice.reduce((pv, cv) => pv + cv, 0)
    setTotalPrice(sumPrice)

    const sumDuration = updatedDuration.reduce((pv, cv) => Number(pv + cv), 0)
    setTotalDuration(sumDuration)

    if (updatedItems.length === 0 || (updatedItems.length === selectedItems.length && itemIndex !== -1)) {
      setisActiveSelected(false)
    } else {
      setisActiveSelected(true)
    }
  }

  const resetState = () => {
    setSelectedItems([])
    setisActiveSelected(false)
  }

  //for choose staff / professional
  const [selectedStaff, setSelectedStaff] = useState<string>('')

  const handleStaffItemClick = async (staff: string, isAvailable: boolean) => {
    if (isAvailable) {
      if (selectedStaff === staff) {
        setSelectedStaff('')
      } else {
        setSelectedStaff(staff)
      }

      const payload = {
        id_staff: staff,
        date: moment(selectedDate).format('YYYY-MM-DD'),
      }

      const { status, data: dataStaffHour, ok, error } = await callAPI('/booking/staff-hour-booked', 'POST', payload, true)
      const { status: statusAvailability, data: dataStaffAvailability, ok: okAvailability, error: errorAvailability } = await callAPI('/partner-staff/details', 'POST', {id_staff: staff}, true)
      setPartnerAvailability(dataStaffAvailability.staff_availability)
      setBookedStaffHour(dataStaffHour)
    } else {
      return false;
    }
  }

  //for modal pop up date
  const [ModalDate, setModalDate] = useState(false)
  const handleModalDateClose = () => setModalDate(false)
  const handleModalDateShow = () => setModalDate(true)

  //for modal pop up services
  const [ModalServices, setModalServices] = useState(false)
  const handleModalServicesClose = () => setModalServices(false)
  const handleModalServicesShow = () => setModalServices(true)

  //for modal pop up confrim
  const [ModalConfrim, setModalConfrim] = useState(false)
  const handleModalConfrimClose = () => setModalConfrim(false)
  const handleModalConfrimShow = () => !isLoggedIn ? setModalConfrim(true) : onSubmitBooking()

  //Active NavTab
  const [activeTab, setActiveTab] = useState('morning')
  const handleTabChange = (eventKey: any) => {
    setActiveTab(eventKey)
  }

  const [isSuccess, setIsSuccess] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const [data, setData] = useState<any>(null)
  const [profileIcon, setProfileIcon] = useState<string>('')
  const [partnerImages, setPartnerImages] = useState<any[]>([])
  const [companyName, setCompanyName] = useState<string>('')
  const [starRating, setStarRating] = useState<number>(0)
  const [address, setAddress] = useState<string>('')
  const [distance, setDistance] = useState<number>(0)
  const [staff, setStaff] = useState<any[]>([])
  const [availableStaff, setAvailableStaff] = useState<any[]>([])
  const [partnerCategory, setPartnerCategory] = useState<any[]>([])
  const [partnerAvailability, setPartnerAvailability] = useState<any[]>([])
  const [staffAvailability, setStaffAvailability] = useState<any[]>([])
  const [review, setReview] = useState<any[]>([])
  const [allService, setAllService] = useState<any[]>([])

  const [selectedMorningTime, setSelectedMorningTime] = useState('')
  const [selectedEveningTime, setSelectedEveningTime] = useState('')
  const [selectedNightTime, setSelectedNightTime] = useState('')
  const [startTimeAvailability, setStartTimeAvailability] = useState<String | null>(null)
  const [endTimeAvailability, setEndTimeAvailability] = useState<String | null>(null)

  useEffect(() => {
    if ('geolocation' in navigator) {
      // Retrieve latitude & longitude coordinates from `navigator.geolocation` Web API
      navigator.geolocation.getCurrentPosition(({ coords }) => {
        const { latitude, longitude } = coords
        setLocation({ latitude, longitude })
        localStorage.setItem('location', JSON.stringify({ latitude, longitude }))
      })
    }

    let getLocationStorage: any = localStorage.getItem('location')
    let locationStorage = JSON.parse(getLocationStorage)
    locationStorage && setLocation(locationStorage)

    let getSelectedService: any = localStorage.getItem('selectedService')
    let serviceStorage = JSON.parse(getSelectedService)
    serviceStorage && setSelectedItems(serviceStorage)

    let getSelectedPrice: any = localStorage.getItem('selectedPrice')
    let priceStorage = JSON.parse(getSelectedPrice)
    priceStorage && setSelectedPrice(priceStorage)

    let getSelectedDuration: any = localStorage.getItem('selectedDuration')
    let durationStorage = JSON.parse(getSelectedDuration)
    durationStorage && setSelectedDuration(durationStorage)

    let getSelectedCategory: any = localStorage.getItem('selectedCategory')
    let categoryStorage = JSON.parse(getSelectedCategory)
    categoryStorage && setSelectedCategory(categoryStorage)

    if (durationStorage) {
      let sumDuration
      sumDuration = durationStorage.reduce((pv: any, cv: any) => Number(pv + cv), 0)
      setTotalDuration(sumDuration)
    }
  }, [])

  const retrieveStaffList = async () => {
    const { status, data: dataStaffList, ok, error } = await callAPI('/partner-staff/show-by-partner-category', 'POST', {id_partner_category: selectedCategory}, false)

    const staffList = dataStaffList != null ? (
      dataStaffList.map((staff:any) => {
        return staff.staff_detail.id_staff;
      })
    ) : null;
    setAvailableStaff(staffList)
    const isAvailable = staffList?.includes(selectedStaff);
    if (!isAvailable) {
      setSelectedStaff('')
    }
  }

  useEffect(() => {
    retrieveStaffList()
  }, [selectedCategory])

  useEffect(() => {
    location && retrievePartner()
  }, [location])

  useEffect(() => {
    setStartTimeAvailability(partnerAvailability.find((x: { number_of_week: number }) => (x.number_of_week === moment(selectedDate).day()))?.start_time?.slice(0, 5) ?? null)
    setEndTimeAvailability(partnerAvailability.find((x: { number_of_week: number }) => (x.number_of_week === moment(selectedDate).day()))?.end_time?.slice(0, 5) ?? null)

  }, [selectedDate, totalDuration])

  useEffect(() => {
    data?.company_name && setCompanyName(data.company_name)
    data?.profile_icon && setProfileIcon(data.profile_icon)
    data?.star_rating && setStarRating(data.star_rating)
    data?.address && setAddress(data.address)
    data?.review && setReview(data.review)
    data?.distance && setDistance(Math.round((data.distance + Number.EPSILON) * 100) / 100)
    data?.staff && setStaff(data.staff)
    data?.partner_images && setPartnerImages(data.partner_images)
    data?.partner_availability && setPartnerAvailability(data.partner_availability)
    data?.partner_category && (() => {
      setPartnerCategory(data.partner_category)
      let getAllService: Array<any> = []
      data.partner_category.map((item: any) => getAllService = [...getAllService, ...item.partner_services])
      setAllService(getAllService)
    })()
    retrieveStaffList()
  }, [data])

  const generateTimeOptions = (startHour: any, endHour: any, interval: any) => {
    const options = []

    if (startTimeAvailability && endTimeAvailability) {
      for (let hour = startHour; hour <= endHour; hour++) {
        for (let minute = 0; minute < 60; minute += interval) {
          const formattedHour = hour.toString().padStart(2, '0')
          const formattedMinute = minute.toString().padStart(2, '0')
          const time = `${formattedHour}:${formattedMinute}`
          if (moment(time, 'HH:mm').isSameOrAfter(moment(startTimeAvailability.toString(), 'HH:mm')) && moment(time, 'HH:mm').isSameOrBefore(moment(endTimeAvailability.toString(), 'HH:mm'))) options.push({ label: time, value: time })
        }
      }
    }
    return options
  }

  const morningOptions = generateTimeOptions(7, 11, 15)
  const eveningOptions = generateTimeOptions(12, 17, 15)
  const nightOptions = generateTimeOptions(18, 22, 15)
  const disabledDate = (current: any) => (partnerAvailability?.find(x => (x.number_of_week === moment(current).day())).status === 0)

  const retrievePartner = async () => {
    setError('')

    const payload = {
      lat: location?.latitude,
      lng: location?.longitude,
      uuid,
    }

    setLoading(true)

    const { status, data, ok, error } = await callAPI('/search/detail-service', 'POST', payload, true)

    setLoading(false)

    if (ok) {
      setIsSuccess(true)
      setData(data)

    } else {
      setError(error || 'Unknown error')
    }
  }

  const durationFormatter = (input: number) => {
    const hours = Math.floor(input / 60)
    const minutes = input % 60

    let durationText
    input >= 60 ? durationText = `${hours}hr` : durationText = ''
    if (minutes > 0) durationText += ` ${minutes}min`
    return durationText
  }

  const onSubmitBooking = async () => {
    setError('')

    const payload = {
      id_partner: data?.id_partner,
      id_staff: selectedStaff,
      id_customer: session?.user.id,
      id_partner_service: selectedItems,
      datetime: `${formatDateForParams(selectedDate)} ${selectedTime}`,
      comment: text,
    }

    setLoading(true)

    const { status, data: dataResult, ok, error } = await callAPI('/booking/store', 'POST', payload, true)

    setLoading(false)

    if (ok) {
      setIsSuccess(true)
      router.push(pathName + '/checkout/' + dataResult.uuid)

    } else {
      setError(error || 'Unknown error')
    }
  }

  return (
    <InnerLayout isAdmin={true} isLoggedIn={isLoggedIn} hideFooter={true} hideHeader={false}>
      {/* -- Start Of : Section Main  -- */}
      <section className={styles.main}>
        <Container className={styles.mainContainer}>
          <Row className={styles.mainRow}>
            <Col xs={12} className={styles.mainContentCol}>
              {/* -- Start Of : Section Booking  -- */}
              <div className={styles.booking}>
                <div className={styles.bookingHeader}>
                  <div onClick={goBack} className={styles.bookingHeaderBack}>
                    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none">
                      <path d="M20.25 12H3.75" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M10.5 5.25L3.75 12L10.5 18.75" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h2>Booking</h2>
                </div>
                <div className={styles.bookingPlace}>
                  {profileIcon != '' ? (<Image className={styles.bookingPlaceThumbnails} src={profileIcon} priority={true} alt='' width={150} height={150} />) : (
                    <div className={styles.bookingPlaceThumbnailsSpan}>
                      <span>{companyName.match(/\b(\w)/g)?.join('') ?? 'A'}</span>
                    </div>
                  )}
                  <div className={styles.bookingPlaceWrapper}>
                    <div className={styles.bookingPlaceContent}>
                      <h4>{companyName}</h4>
                      <p>{address}</p>
                    </div>
                    <div className={styles.bookingPlaceRatingLocation}>
                      <div className={styles.bookingPlaceRating}>
                        <IconStar className={`svgr-icon ${styles.IconStar}`} />
                        <p>{starRating.toFixed(1) ?? 0.0}</p>
                      </div>
                      <span></span>
                      <div className={styles.bookingPlaceLocation}>
                        <IconMapPin className={`svgr-icon ${styles.IconMapPin}`} />
                        <p>{distance.toFixed(2) ?? 0} miles</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={styles.bookingStaff}>
                  <p className={styles.bookingStaffTitle}>Choose a Professtional</p>
                  <div id="bookingStaffWrapper" className={styles.bookingStaffWrapper}>
                    <div className={styles.bookingStaffGroup}>
                      {staff.map((item: any, index: number) => {
                        const isAvailable = availableStaff?.includes(item.id_staff);
                        return (
                        <div className={`${styles.bookingStaffItem} ${selectedStaff === item.id_staff ? styles.active : ''} ${isAvailable ? '': styles.unavailable}`} onClick={() => handleStaffItemClick(item.id_staff, isAvailable)} data-selected={selectedStaff === item.id_staff ? 'active' : ''} key={index} >
                          {selectedStaff === item.id_staff && (
                            <IconCheck className={`svgr-icon ${styles.IconCheck}`} />
                          )}
                          <div className={styles.staffProfile}>
                            {item.profile_icon != null ? (<Image className={styles.staffProfileSrc} src={item.profile_icon} width={100} height={100} alt='' />) : (
                              <div className={styles.staffProfileSpan}>
                                <span>{item.name.match(/\b(\w)/g)?.join('') ?? 'A'}</span>
                              </div>
                            )}
                          </div>
                          <div className={styles.staffDetail}>
                            <p className={styles.staffName}>{item.name.split(" ")[0]}</p>
                            <div className={styles.staffRating}>
                              <IconStar className={`svgr-icon ${styles.IconStar}`} />
                              <p className={styles.staffRatingValue}>{item.star_rating.toFixed(2)}</p>
                            </div>
                          </div>
                        </div>
                      )})}
                    </div>
                  </div>
                </div>
                <div className={styles.bookingServices}>
                  <p className={styles.bookingServicesTitle}>Choose a Service</p>
                  <div className={styles.bookingServicesGroups}>
                    {allService.length > 0 && selectedItems.map((item: any, index: number) => {
                      const dataService = allService.find(el => el.id_partner_service === item)

                      return (
                        <div className={`${styles.bookingServicesItem}`} key={index}>
                          <div className={styles.bookingServicesLeft}>
                            <p className={styles.bookingServicesName}>{dataService?.name_service}</p>
                            <p className={styles.bookingServicesDuration}>Duration : {durationFormatter(dataService?.duration)}</p>
                          </div>
                          <div className={styles.bookingServicesRight}>
                            <div className={styles.bookingServicesPriceWrapper}>
                              <p className={styles.bookingServicesPrice}>£{dataService?.price.toFixed(2)}</p>
                            </div>
                            <button className={styles.bookingServicesItemDelete} onClick={() => { handleRemoveButtonClick(dataService?.id_partner_service) }}>
                              <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 20 20" fill="none">
                                <path d="M15.625 4.375L4.375 15.625" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M15.625 15.625L4.375 4.375" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      )
                    })}

                  </div>
                  <div className={styles.bookingServicesAdd}>
                    <Button variant="link" onClick={(e) => { e.preventDefault(); handleModalServicesShow() }} className={styles.bookingServicesAddLink}>+ Add Service</Button>
                  </div>
                </div>
                <div className={styles.bookingDate}>
                  <p className={styles.bookingDateTitle}>Select Date and Time</p>
                  <Link href="#" className={styles.bookingDateInput} onClick={(e) => { e.preventDefault(); handleModalDateShow() }}>
                    <div className={styles.bookingDateInputContent}>
                      <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 20 20" fill="none">
                        <path d="M16.25 3.125H3.75C3.40482 3.125 3.125 3.40482 3.125 3.75V16.25C3.125 16.5952 3.40482 16.875 3.75 16.875H16.25C16.5952 16.875 16.875 16.5952 16.875 16.25V3.75C16.875 3.40482 16.5952 3.125 16.25 3.125Z" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M13.75 1.875V4.375" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M6.25 1.875V4.375" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M3.125 6.875H16.875" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <p className={`${styles.bookingDateInputValue} ${selectedDate || selectedTime ? styles.filled : ''}`}>
                        {selectedDate ? formatDate(selectedDate) : 'Date'}
                        {selectedTime ? ` at ${selectedTime}` : ' and Time'}
                      </p>
                    </div>
                    <div className={styles.bookingDateInputIcon}>
                      <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 20 20" fill="none" className={ModalDate ? styles.arrowUp : styles.arrowDown}>
                        <path d="M16.25 7.5L10 13.75L3.75 7.5" stroke="#959EAE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </Link>
                </div>
                <div className={styles.bookingComment}>
                  <p className={styles.bookingCommentTitle}>Leave a comment <span>(Optional)</span></p>
                  <div className={styles.bookingCommentInput}>
                    <textarea className={styles.bookingCommentInputTextarea} value={text} onChange={handleChange} maxLength={250} />
                    <p className={styles.bookingCommentInputCount}>{count}/250</p>
                  </div>
                </div>
              </div>
              {/* -- End Of : Section Booking  -- */}
            </Col>
          </Row>
        </Container>
        {/* -- Start Of : Section Booking Confrim  -- */}
        <div className={styles.bookingConfrim}>
          <Container className={styles.bookingConfrimContainer}>
            <Row className={styles.bookingConfrimRow}>
              <Col xs={12} className={styles.bookingConfrimContentCol}>
                <Button variant="dark" disabled={loading || !(selectedDate && selectedTime && selectedStaff && selectedItems.length > 0)} className={`${styles.bookingConfrimButton} ${!(selectedDate && selectedTime && selectedStaff) ? styles.disabled : ''}`} onClick={(e) => { e.preventDefault(); handleModalConfrimShow() }}>{loading ? "Loading..." : "Process to confirmation"}</Button>
              </Col>
            </Row>
          </Container>
        </div>
        {/* -- End Of : Section Booking Confrim  -- */}
      </section>
      {/* -- End Of : Section Main  -- */}
      {/* Start Of : Modal Dates  */}
      <Modal show={ModalDate} onHide={handleModalDateClose} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.ModalDate}`}
        contentClassName={`${styles.ModalDateContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.ModalDateWrapper}`}>
          <div className={styles.modalHeader}>
            <h4>Select Time and Date</h4>
            <button className={styles.modalClose} onClick={() => { handleModalDateClose() }}>
              <IconXMark className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentDate} ${"modalContentDate"}`}>
              {/* <DateRange ranges={selectedDate} onChange={handleSelect} /> */}
              {/* <Calendar onChange={handleDateChange} date={selectedDate} disabledDates={[moment('2023-12-05').toDate(), {},]} minDate={moment().toDate()} /> */}
              <Calendar onChange={handleDateChange} date={selectedDate} disabledDay={disabledDate} minDate={moment().toDate()} />

              <div className={styles.divider}></div>
              <Tab.Container id="bookingTimes" defaultActiveKey={activeTab} onSelect={handleTabChange}>
                <Row>
                  <Col>
                    <Nav variant="pills" className={`${styles.timesNavHeader} ${"flex-column"}`}>
                      <Nav.Item className={`${styles.timesNavHeaderItem} ${activeTab === "morning" ? styles.active : ""}`}>
                        <Nav.Link eventKey="morning">
                          <IconMorning className={`svgr-icon ${styles.timesNavHeaderIcon} ${styles.IconMorning}`} />
                          Morning
                        </Nav.Link>
                      </Nav.Item>
                      <Nav.Item className={`${styles.timesNavHeaderItem} ${activeTab === "afternoon" ? styles.active : ""}`}>
                        <Nav.Link eventKey="afternoon">
                          <IconAfternoon className={`svgr-icon ${styles.timesNavHeaderIcon} ${styles.IconAfternoon}`} />
                          Afternoon
                        </Nav.Link>
                      </Nav.Item>
                      <Nav.Item className={`${styles.timesNavHeaderItem} ${activeTab === "evening" ? styles.active : ""}`}>
                        <Nav.Link eventKey="evening">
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
                      <p className={selectedStaff === '' ? '' : styles.hidden}>Please select a professional first.</p>
                      <p className={selectedItems.length === 0 && selectedStaff !== '' ? '' : styles.hidden}>Please select a service first.</p>
                      <p className={(selectedDate === undefined && selectedStaff !== '' && selectedItems.length !== 0) ? '' : styles.hidden}>Please select date first.</p>
                      <Tab.Pane className={styles.bookingTimesTabPane} eventKey="morning">
                        {morningOptions.map((option, index) => (
                          <div className={`${styles.bookingTimesItem} ${(selectedDate === undefined || selectedStaff === '' || selectedItems.length === 0) ? styles.hidden : ''}`} key={index}>
                            <input type="radio" onChange={() => { }} onClick={handleTimeChange} id={`morning-${option.value}`} name="bookingTimesRadio" value={`morning-${option.value}`} className={styles.bookingTimesRadioInput} checked={selectedTime == option.value} disabled={(((moment().format('YYYY-MM-DD') == moment(selectedDate).format('YYYY-MM-DD') && moment().format('HH:mm') >= option.value) || bookedStaffHour?.find(el => moment(option.value, 'HH:mm').isAfter(moment(moment(el['datetime']).subtract(totalDuration, 'minutes').format('HH:mm'), 'HH:mm')) && moment(option.value, 'HH:mm').isBefore(moment(moment(el['end_datetime']).format('HH:mm'), 'HH:mm'))) !== undefined) || moment(option.value, 'HH:mm').isAfter(moment(endTimeAvailability?.toString(), 'HH:mm').subtract(totalDuration, "minutes"))) ? true : false} /><label htmlFor={`morning-${option.value}`} className={styles.bookingTimesRadioLabel}>{option.label}</label>
                          </div>
                        ))}
                      </Tab.Pane>
                      {(morningOptions.length === 0 && activeTab === 'morning' && selectedDate !== undefined && selectedStaff !== '' && selectedItems.length !== 0) && (<p>This provider not available in morning.</p>)}
                      <Tab.Pane className={styles.bookingTimesTabPane} eventKey="afternoon">
                        {eveningOptions.map((option, index) => (
                          <div className={`${styles.bookingTimesItem} ${(selectedDate === undefined || selectedStaff === '' || selectedItems.length === 0) ? styles.hidden : ''}`} key={index}>
                            <input type="radio" onChange={() => { }} onClick={handleTimeChange} id={`afternoon-${option.value}`} name="bookingTimesRadio" value={`afternoon-${option.value}`} className={styles.bookingTimesRadioInput} checked={selectedTime == option.value} disabled={(((moment().format('YYYY-MM-DD') == moment(selectedDate).format('YYYY-MM-DD') && moment().format('HH:mm') >= option.value) || bookedStaffHour?.find(el => moment(option.value, 'HH:mm').isAfter(moment(moment(el['datetime']).subtract(totalDuration, 'minutes').format('HH:mm'), 'HH:mm')) && moment(option.value, 'HH:mm').isBefore(moment(moment(el['end_datetime']).format('HH:mm'), 'HH:mm'))) !== undefined) || moment(option.value, 'HH:mm').isAfter(moment(endTimeAvailability?.toString(), 'HH:mm').subtract(totalDuration, "minutes"))) ? true : false} /><label htmlFor={`afternoon-${option.value}`} className={styles.bookingTimesRadioLabel}>{option.label}</label>
                          </div>
                        ))}
                      </Tab.Pane>
                      {(eveningOptions.length === 0 && activeTab === 'afternoon' && selectedDate !== undefined && selectedStaff !== '' && selectedItems.length !== 0) && (<p>This provider not available in afternoon.</p>)}
                      <Tab.Pane className={styles.bookingTimesTabPane} eventKey="evening">
                        {nightOptions.map((option, index) => (
                          <div className={`${styles.bookingTimesItem} ${(selectedDate === undefined || selectedStaff === '' || selectedItems.length === 0) ? styles.hidden : ''}`} key={index}>
                            <input type="radio" onChange={() => { }} onClick={handleTimeChange} id={`evening-${option.value}`} name="bookingTimesRadio" value={`evening-${option.value}`} className={styles.bookingTimesRadioInput} checked={selectedTime == option.value} disabled={(((moment().format('YYYY-MM-DD') == moment(selectedDate).format('YYYY-MM-DD') && moment().format('HH:mm') >= option.value) || bookedStaffHour?.find(el => moment(option.value, 'HH:mm').isAfter(moment(moment(el['datetime']).subtract(totalDuration, 'minutes').format('HH:mm'), 'HH:mm')) && moment(option.value, 'HH:mm').isBefore(moment(moment(el['end_datetime']).format('HH:mm'), 'HH:mm'))) !== undefined) || moment(option.value, 'HH:mm').isAfter(moment(endTimeAvailability?.toString(), 'HH:mm').subtract(totalDuration, "minutes"))) ? true : false} /><label htmlFor={`evening-${option.value}`} className={styles.bookingTimesRadioLabel}>{option.label}</label>
                          </div>
                        ))}
                      </Tab.Pane>
                      {(nightOptions.length === 0 && activeTab === 'evening' && selectedDate !== undefined && selectedStaff !== '' && selectedItems.length !== 0) && (<p>This provider not available in evening.</p>)}
                    </Tab.Content>
                  </Col>
                </Row>
              </Tab.Container>
            </div>
            <div className={styles.modalContentSubmit}>
              <Button onClick={() => { handleModalDateClose() }} variant="dark" className={`${styles.modalContentSubmitButton}`}>Save Change</Button>
            </div>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Dates  */}

      {/* Start Of : Modal Services  */}
      <Modal show={ModalServices} onHide={handleModalServicesClose} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.ModalServices}`}
        contentClassName={`${styles.ModalServicesContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.ModalServicesWrapper}`}>
          <div className={styles.modalHeader}>
            <h4>Add Services</h4>
            <button className={styles.modalClose} onClick={() => { handleModalServicesClose() }}>
              <IconXMark className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentServices}`}>
              {allService.map((item: any, index: number) => (
                <div className={`${styles.modalContentServicesItem} ${selectedItems.includes(item.id_partner_service) && styles.active}`} key={index}>
                  <div className={styles.bookingServicesLeft}>
                    <p className={styles.bookingServicesName}>{item.name_service}</p>
                    <p className={styles.bookingServicesDuration}>Duration : {durationFormatter(item.duration)}</p>
                  </div>
                  <div className={styles.bookingServicesRight}>
                    <div className={styles.bookingServicesPriceWrapper}>
                      <p className={styles.bookingServicesPrice}>£{item.price.toFixed(2)}</p>
                    </div>
                    <Button href="#" className={`${styles.bookingServicesSelectBtn} ${selectedItems.includes(item.id_partner_service) ? styles.active : ''}`} onClick={(e) => { e.preventDefault(); handleSelectButtonClick(item.id_partner_service, item.price, parseInt(item.duration),item.id_partner_category) }}
                    > {selectedItems.includes(item.id_partner_service) ? 'Selected' : 'Select'} </Button>
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.modalContentSubmit}>
              <Button onClick={() => { handleModalServicesClose() }} variant="dark" className={`${styles.modalContentSubmitButton}`}>Save Change</Button>
            </div>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Services  */}

      {/* Start Of : Modal Confrim  */}
      <Modal show={ModalConfrim} onHide={handleModalConfrimClose} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.ModalConfrim}`}
        contentClassName={`${styles.ModalConfrimContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.ModalConfrimWrapper}`}>
          <div className={styles.modalHeader}>
            <h4></h4>
            <button className={styles.modalClose} onClick={() => { handleModalConfrimClose() }}>
              <IconXMark className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentConfrim}`}>
              <h4>Create your account to continue the booking process</h4>
              <div className={`${styles.modalContentConfrimButtonWrapper}`}>
                <Button href="/signup" variant="dark" className={`${styles.modalContentConfrimButtonCreate}`}>Create Account</Button>
                <Button href={`/signin?callbackurl=${uuid}`} variant="link" className={`${styles.modalContentConfrimButtonLogin}`}>Login</Button>
              </div>
            </div>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Confrim  */}
    </InnerLayout>
  )
}

export default Page
