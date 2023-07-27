'use client'

import React, { useState, useEffect, useRef } from "react"
import InnerLayout from '../components/layout'
import { Button, Container, Row, Col, Tab, Tabs, Nav } from 'react-bootstrap'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'

//Slick Slider
import Slider, { Settings } from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

//DatePicker
import { Calendar } from 'react-date-range';
import 'react-date-range/dist/styles.css'; // main style file
import 'react-date-range/dist/theme/default.css'; // theme css file

import styles from './page.module.scss'
import salonFive from '@/assets/images/illustration/salon-5.png'
import IconStar from '@/assets/images/icons/icon-star.svg'
import IconMapPin from '@/assets/images/icons/icon-map-pin-v2.svg'
import bookingStaffOne from '@/assets/images/illustration/booking-staff-1.png'
import bookingStaffTwo from '@/assets/images/illustration/booking-staff-2.png'
import bookingStaffThree from '@/assets/images/illustration/booking-staff-3.png'
import bookingStaffFour from '@/assets/images/illustration/booking-staff-4.png'
import iconMorning from '@/assets/images/icons/icon-morning.svg'
import IconCheck from '@/assets/images/icons/icon-check-circle.svg'

const Page = () => {
  // go back to previous page
  function goBack() {
    window.history.back();
  }
  
  //text area count char
  const [text, setText] = useState('');
  const [count, setCount] = useState(0);  
  const handleChange = (event : any) => {
    const { value } = event.target;
    setText(value);
    setCount(value.length);
  };

  //for modal pop up 
  const [modalOpen, setModalOpen] = useState({
    modalDate: false,
    modalServices: false,
    modalConfrim: false,
    // Add more modal states as needed
  });
  const modalWrapperRef: any = useRef(null);

  //for open and close modal
  const openModal = (modalName :any) => {
    setModalOpen((prevModalOpen) => ({
      ...prevModalOpen,
      [modalName]: true,
    }));

    setTimeout(() => {
      setModalOpen((prevModalOpen) => ({
        ...prevModalOpen,
        [modalName]: true,
      }));
    }, 100);
  };
  
  const closeModal = () => {
    setModalOpen((prevModalOpen) => ({
      ...prevModalOpen,
      modalDate: false,
      modalServices: false,
      modalConfrim: false,
      // Add more modal states as needed
    }));
  };
  
  //for close the modal when click outside wrapper
  useEffect(() => {
    const handleOutsideClick = (event: any) => {
      if (!event.target.closest(`.${styles.modalWrapper}`)) {
        closeModal();
      }
    };
    if (modalOpen) {
      document.addEventListener('click', handleOutsideClick);
    }
    return () => {
      document.removeEventListener('click', handleOutsideClick);
    };
  }, [modalOpen]);
  
  //for date picker and time pick
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState('');

  const handleDateChange = (item: Date) => {
    setSelectedDate(item);
  };

  const handleTimeChange = (event: React.MouseEvent<HTMLInputElement, MouseEvent>) => {
    const selectedTime = event.currentTarget.value.slice(-5);
    setSelectedTime(selectedTime);
  };
  //convert date
  const formatDate = (date: Date): string => {
    const options: Intl.DateTimeFormatOptions = {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    };
    const formattedDate = date.toLocaleDateString(undefined, options);
    const [month, day, year] = formattedDate.split(' ');
    return `${day} ${month} ${year}`;
  };
  

  //for selected services and function
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [isActiveSelected, setisActiveSelected] = useState(false);

  const handleSelectButtonClick = (itemName: string) => {
    const updatedItems = [...selectedItems];
    const itemIndex = updatedItems.indexOf(itemName);

    if (itemIndex !== -1) {
      updatedItems.splice(itemIndex, 1);
    } else {
      updatedItems.push(itemName);
    }

    setSelectedItems(updatedItems);

    if (updatedItems.length === 0 || (updatedItems.length === selectedItems.length && itemIndex !== -1)) {
      setisActiveSelected(false);
    } else {
      setisActiveSelected(true);
    }
  };

  const resetState = () => {
    setSelectedItems([]);
    setisActiveSelected(false);
  };
  
  useEffect(() => {
    if (selectedItems.includes('blow-dry')) {
      setisActiveSelected(true);
    }
  }, []);

  //for choose staff / professional
  const [selectedStaff, setSelectedStaff] = useState('');

  const handleStaffItemClick = (staffName : any) => {
    if (selectedStaff === staffName) {
      setSelectedStaff('');
    } else {
      setSelectedStaff(staffName);
    }
  };

  return (
    <InnerLayout isAdmin={true} isServiceProvider={false} isLoggedIn={false} hideFooter={true} hideHeader={false}>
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
                    <Image className={styles.bookingPlaceThumbnails} src={salonFive} priority={true} alt='' width={150} height={150}/> 
                  <div className={styles.bookingPlaceWrapper}>      
                      <div className={styles.bookingPlaceContent}>
                        <h4>Nihala Beauty Salon</h4>
                        <p>16 Newgate Street, United Kingdom</p>
                      </div>       
                      <div className={styles.bookingPlaceRatingLocation}>
                        <div className={styles.bookingPlaceRating}>
                          <IconStar className={`svgr-icon ${styles.IconStar}`} />                
                          <p>5.0</p>          
                        </div>
                        <span></span> 
                        <div className={styles.bookingPlaceLocation}>
                          <IconMapPin className={`svgr-icon ${styles.IconMapPin}`} />              
                          <p>2.5 miles</p>                            
                        </div>
                      </div>     
                  </div>
                </div>
                <div className={styles.bookingStaff}>
                  <p className={styles.bookingStaffTitle}>Choose a Professtional</p>
                  <div id="bookingStaffWrapper" className={styles.bookingStaffWrapper}>
                    <div className={styles.bookingStaffGroup}>
                      <div className={`${styles.bookingStaffItem} ${selectedStaff === 'Jane' ? styles.active : ''}`} onClick={() => handleStaffItemClick('Jane')} data-selected={selectedStaff === 'Jane' ? 'active' : ''} >
                        {selectedStaff === 'Jane' && (
                          <IconCheck className={`svgr-icon ${styles.IconCheck}`}/>
                        )}
                        <div className={styles.staffProfile}>
                          <Image className={styles.staffProfileSrc} src={bookingStaffOne} alt='' />
                        </div>
                        <div className={styles.staffDetail}>
                          <p className={styles.staffName}>Jane</p>
                          <div className={styles.staffRating}>
                            <IconStar className={`svgr-icon ${styles.IconStar}`} /> 
                            <p className={styles.staffRatingValue}>5.0</p>
                          </div>
                        </div>
                      </div>
                      <div className={`${styles.bookingStaffItem} ${selectedStaff === 'Ruby' ? styles.active : ''}`} onClick={() => handleStaffItemClick('Ruby')} data-selected={selectedStaff === 'Ruby' ? 'active' : ''} >
                        {selectedStaff === 'Ruby' && (
                          <IconCheck className={`svgr-icon ${styles.IconCheck}`}/>
                        )}
                        <div className={styles.staffProfile}>
                          <Image className={styles.staffProfileSrc} src={bookingStaffTwo} alt='' />
                        </div>
                        <div className={styles.staffDetail}>
                          <p className={styles.staffName}>Ruby</p>
                          <div className={styles.staffRating}>
                            <IconStar className={`svgr-icon ${styles.IconStar}`} /> 
                            <p className={styles.staffRatingValue}>5.0</p>
                          </div>
                        </div>
                      </div>
                      <div className={`${styles.bookingStaffItem} ${selectedStaff === 'Alexa' ? styles.active : ''}`} onClick={() => handleStaffItemClick('Alexa')} data-selected={selectedStaff === 'Alexa' ? 'active' : ''} >
                        {selectedStaff === 'Alexa' && (
                          <IconCheck className={`svgr-icon ${styles.IconCheck}`}/>
                        )}
                        <div className={styles.staffProfile}>
                          <Image className={styles.staffProfileSrc} src={bookingStaffThree} alt='' />
                        </div>
                        <div className={styles.staffDetail}>
                          <p className={styles.staffName}>Alexa</p>
                          <div className={styles.staffRating}>
                            <IconStar className={`svgr-icon ${styles.IconStar}`} /> 
                            <p className={styles.staffRatingValue}>5.0</p>
                          </div>
                        </div>
                      </div>
                      <div className={`${styles.bookingStaffItem} ${selectedStaff === 'Lizz' ? styles.active : ''}`} onClick={() => handleStaffItemClick('Lizz')} data-selected={selectedStaff === 'Lizz' ? 'active' : ''} >
                        {selectedStaff === 'Lizz' && (
                          <IconCheck className={`svgr-icon ${styles.IconCheck}`}/>
                        )}
                        <div className={styles.staffProfile}>
                          <Image className={styles.staffProfileSrc} src={bookingStaffFour} alt='' />
                        </div>
                        <div className={styles.staffDetail}>
                          <p className={styles.staffName}>Lizz</p>
                          <div className={styles.staffRating}>
                            <IconStar className={`svgr-icon ${styles.IconStar}`} /> 
                            <p className={styles.staffRatingValue}>5.0</p>
                          </div>
                        </div>
                      </div>
                      <div className={`${styles.bookingStaffItem} ${selectedStaff === 'Alexi' ? styles.active : ''}`} onClick={() => handleStaffItemClick('Alexi')} data-selected={selectedStaff === 'Alexi' ? 'active' : ''} >
                        {selectedStaff === 'Alexi' && (
                          <IconCheck className={`svgr-icon ${styles.IconCheck}`}/>
                        )}
                        <div className={styles.staffProfile}>
                          <Image className={styles.staffProfileSrc} src={bookingStaffThree} alt='' />
                        </div>
                        <div className={styles.staffDetail}>
                          <p className={styles.staffName}>Alexi</p>
                          <div className={styles.staffRating}>
                            <IconStar className={`svgr-icon ${styles.IconStar}`} /> 
                            <p className={styles.staffRatingValue}>5.0</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={styles.bookingServices}>
                  <p className={styles.bookingServicesTitle}>Choose a Service</p>
                  <div className={styles.bookingServicesGroups}>
                    <div className={`${styles.bookingServicesItem}`}>
                      <div className={styles.bookingServicesLeft}>
                        <p className={styles.bookingServicesName}>Blow Dry</p>
                        <p className={styles.bookingServicesDuration}>Duration : 1 hr</p>
                      </div>
                      <div className={styles.bookingServicesRight}>
                        <div className={styles.bookingServicesPriceWrapper}>
                          <p className={styles.bookingServicesPrice}>£45.00</p>
                        </div>
                        <button className={styles.bookingServicesItemDelete}>
                          <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 20 20" fill="none">
                            <path d="M15.625 4.375L4.375 15.625" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M15.625 15.625L4.375 4.375" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className={styles.bookingServicesAdd}>
                    <Button href="#" variant="link" onClick={(e) =>{e.preventDefault(); openModal('modalServices');}} className={styles.bookingServicesAddLink}>+ Add Service</Button>
                  </div>
                </div>
                <div className={styles.bookingDate}>
                  <p className={styles.bookingDateTitle}>Select Date and Time</p>
                  <Link href="#" className={styles.bookingDateInput} onClick={(e) =>{e.preventDefault(); openModal('modalDate');}}>
                    <div className={styles.bookingDateInputContent}>
                      <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 20 20" fill="none">
                        <path d="M16.25 3.125H3.75C3.40482 3.125 3.125 3.40482 3.125 3.75V16.25C3.125 16.5952 3.40482 16.875 3.75 16.875H16.25C16.5952 16.875 16.875 16.5952 16.875 16.25V3.75C16.875 3.40482 16.5952 3.125 16.25 3.125Z" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M13.75 1.875V4.375" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M6.25 1.875V4.375" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M3.125 6.875H16.875" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <p className={`${styles.bookingDateInputValue} ${selectedDate || selectedTime ? styles.filled : ''}`}>
                        {selectedDate ? formatDate(selectedDate) : 'Date'}
                        {selectedTime ? ` ${selectedTime}` : ' and Time'}
                      </p>
                    </div>
                    <div className={styles.bookingDateInputIcon}>
                      <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 20 20" fill="none">
                        <path d="M16.25 7.5L10 13.75L3.75 7.5" stroke="#959EAE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </Link>
                </div>
                <div className={styles.bookingComment}>
                  <p className={styles.bookingCommentTitle}>Leave a comment <span>(Optional)</span></p>
                  <div className={styles.bookingCommentInput}>
                    <textarea className={styles.bookingCommentInputTextarea} value={text} onChange={handleChange} maxLength={250}/>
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
                  <Button variant="dark" className={`${styles.bookingConfrimButton} ${!(selectedDate && selectedTime && selectedStaff) ? styles.disabled : ''}`} onClick={(e) =>{e.preventDefault(); openModal('modalConfrim');}}>Process to confirmation</Button>
              </Col>
            </Row>
          </Container>
        </div>
        {/* -- End Of : Section Booking Confrim  -- */}
      </section>
      {/* -- End Of : Section Main  -- */}
      {/* Start Of : Modal Dates  */}
      <div ref={modalWrapperRef} className={`${styles.modal} ${styles.modalDate} ${modalOpen.modalDate && styles.modalOpen} `}>
        <div className={`${styles.modalWrapper} ${styles.modalDateWrapper}`}>
          <div className={styles.modalHeader}>
            <h4>Select Time and Date</h4>
            <button className={styles.modalClose} onClick={() =>{closeModal()}}>
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none">
                <path d="M18.75 5.25L5.25 18.75" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M18.75 18.75L5.25 5.25" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentDate} ${"modalContentDate"}`}>
              {/* <DateRange ranges={selectedDate} onChange={handleSelect} /> */}
              <Calendar onChange={handleDateChange} date={selectedDate} />

              <div className={styles.divider}></div>
              <Tab.Container id="bookingTimes" defaultActiveKey="morning">
                <Row>
                  <Col>
                    <Nav variant="pills" className={`${styles.timesNavHeader} ${"flex-column"}`}>
                      <Nav.Item>
                        <Nav.Link eventKey="morning">
                          <svg xmlns="http://www.w3.org/2000/svg" width={21} height={20} viewBox="0 0 21 20" fill="none">
                            <path d="M3.33203 14.5L18.3322 14.5M6.83203 17.75L14.832 17.75" stroke="#162238" strokeLinecap="round" />
                            <path d="M15.832 6.5L16.832 5.5M10.832 4.5V3M5.83203 6.5L4.83203 5.5M4.33203 11.5H2.83203M17.332 11.5H18.832M14.832 11.5C14.832 9.29086 13.0412 7.5 10.832 7.5C8.62289 7.5 6.83203 9.29086 6.83203 11.5C6.83203 12.6947 7.35579 13.7671 8.18621 14.5H13.4779C14.3083 13.7671 14.832 12.6947 14.832 11.5Z" stroke="#162238" strokeLinecap="round" />
                          </svg>
                          Morning
                        </Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link eventKey="afternoon">
                          <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 20 20" fill="none">
                            <path d="M10 3.5V2.5M10 16.5V17.5M14 10C14 12.2091 12.2091 14 10 14C7.79086 14 6 12.2091 6 10C6 7.79086 7.79086 6 10 6C12.2091 6 14 7.79086 14 10Z" stroke="#162238" strokeLinecap="round" />
                            <path d="M5.40272 5.40358L4.69561 4.69648M14.5951 14.596L15.3022 15.3031M12.8273 7.17135C14.3894 8.73345 14.3894 11.2661 12.8273 12.8282C11.2652 14.3903 8.73259 14.3903 7.17049 12.8282C5.60839 11.2661 5.60839 8.73345 7.17049 7.17135C8.73259 5.60925 11.2652 5.60925 12.8273 7.17135Z" stroke="#162238" strokeLinecap="round" />
                            <path d="M14.594 5.4037L15.3011 4.69659M5.40159 14.5961L4.69448 15.3032M12.8262 12.8283C11.2641 14.3904 8.73145 14.3904 7.16936 12.8283C5.60726 11.2662 5.60726 8.73356 7.16936 7.17146C8.73145 5.60937 11.2641 5.60937 12.8262 7.17146C14.3883 8.73356 14.3883 11.2662 12.8262 12.8283Z" stroke="#162238" strokeLinecap="round" />
                            <path d="M16.5 10L17.5 10M3.5 10L2.5 10M10 14C7.79086 14 6 12.2091 6 10C6 7.79086 7.79086 6 10 6C12.2091 6 14 7.79086 14 10C14 12.2091 12.2091 14 10 14Z" stroke="#162238" strokeLinecap="round" />
                          </svg>
                          Afternoon
                        </Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link eventKey="evening">
                          <svg xmlns="http://www.w3.org/2000/svg" width={21} height={20} viewBox="0 0 21 20" fill="none">
                            <path d="M13.4144 13.7462L13.8473 13.9964C13.9529 13.8138 13.9324 13.5845 13.7962 13.4233C13.6599 13.2622 13.4372 13.204 13.2395 13.2778L13.4144 13.7462ZM9.36709 7L9.69829 7.37457C9.85621 7.23494 9.90959 7.01126 9.83175 6.81537C9.75391 6.61947 9.56157 6.49343 9.35088 6.50026L9.36709 7ZM13.2395 13.2778C12.8592 13.4198 12.4471 13.4976 12.0156 13.4976V14.4976C12.5683 14.4976 13.0988 14.3977 13.5893 14.2146L13.2395 13.2778ZM12.0156 13.4976C10.0826 13.4976 8.51562 11.9306 8.51562 9.99761H7.51562C7.51562 12.4829 9.53034 14.4976 12.0156 14.4976V13.4976ZM8.51562 9.99761C8.51562 8.95345 8.97222 8.01658 9.69829 7.37457L9.03589 6.62543C8.10426 7.44919 7.51562 8.65497 7.51562 9.99761H8.51562ZM5.51562 11.4976C5.51562 9.33273 7.23558 7.56939 9.3833 7.49974L9.35088 6.50026C6.66555 6.58735 4.51562 8.7913 4.51562 11.4976H5.51562ZM9.51562 15.4976C7.30649 15.4976 5.51562 13.7067 5.51562 11.4976H4.51562C4.51562 14.259 6.7542 16.4976 9.51562 16.4976V15.4976ZM12.9815 13.496C12.2893 14.6936 10.9961 15.4976 9.51562 15.4976V16.4976C11.3676 16.4976 12.9837 15.4905 13.8473 13.9964L12.9815 13.496Z" fill="#162238" />
                            <path d="M9.5149 4C5.88496 4 2.85733 6.57877 2.16406 10.0042" stroke="#162238" strokeLinecap="round" />
                            <path d="M15.9846 4.82648C15.9119 4.63026 15.7248 4.5 15.5156 4.5C15.3064 4.5 15.1193 4.63026 15.0467 4.82648L14.4513 6.43563L12.8421 7.03107C12.6459 7.10368 12.5156 7.29078 12.5156 7.5C12.5156 7.70922 12.6459 7.89632 12.8421 7.96893L14.4513 8.56437L15.0467 10.1735C15.1193 10.3697 15.3064 10.5 15.5156 10.5C15.7248 10.5 15.9119 10.3697 15.9846 10.1735L16.58 8.56437L18.1891 7.96893C18.3854 7.89632 18.5156 7.70922 18.5156 7.5C18.5156 7.29078 18.3854 7.10368 18.1891 7.03107L16.58 6.43563L15.9846 4.82648Z" stroke="#162238" strokeLinejoin="round" />
                          </svg>
                          Evening
                        </Nav.Link>
                      </Nav.Item>
                    </Nav>
                  </Col>
                </Row>
                <Row>
                  <Col>
                    <Tab.Content className={styles.bookingTimesTabContent}>
                      <Tab.Pane className={styles.bookingTimesTabPane} eventKey="morning">
                        <div className={styles.bookingTimesItem}>
                          <input type="radio" onClick={handleTimeChange} id="morning-09:30" name="bookingTimesRadio" value="morning-09:30" className={styles.bookingTimesRadioInput}/><label htmlFor="morning-09:30" className={styles.bookingTimesRadioLabel}>09:30</label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type="radio" onClick={handleTimeChange} id="morning-09:45" name="bookingTimesRadio" value="morning-09:45" className={styles.bookingTimesRadioInput}/><label htmlFor="morning-09:45" className={styles.bookingTimesRadioLabel}>09:45</label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type="radio" onClick={handleTimeChange} id="morning-10:00" name="bookingTimesRadio" value="morning-10:00" className={styles.bookingTimesRadioInput}/><label htmlFor="morning-10:00" className={styles.bookingTimesRadioLabel}>10:00</label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type="radio" onClick={handleTimeChange} id="morning-10:30" name="bookingTimesRadio" value="morning-10:30" className={styles.bookingTimesRadioInput}/><label htmlFor="morning-10:30" className={styles.bookingTimesRadioLabel}>10:30</label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type="radio" onClick={handleTimeChange} id="morning-10:45" name="bookingTimesRadio" value="morning-10:45" className={styles.bookingTimesRadioInput}/><label htmlFor="morning-10:45" className={styles.bookingTimesRadioLabel}>10:45</label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type="radio" onClick={handleTimeChange} id="morning-11:00" name="bookingTimesRadio" value="morning-11:00" className={styles.bookingTimesRadioInput}/><label htmlFor="morning-11:00" className={styles.bookingTimesRadioLabel}>11:00</label>
                        </div>
                      </Tab.Pane>
                      <Tab.Pane className={styles.bookingTimesTabPane} eventKey="afternoon">
                        <div className={styles.bookingTimesItem}>
                          <input type="radio" onClick={handleTimeChange} id="afternoon-12:45" name="bookingTimesRadio" value="afternoon-12:45" className={styles.bookingTimesRadioInput}/><label htmlFor="afternoon-12:45" className={styles.bookingTimesRadioLabel}>12:45</label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type="radio" onClick={handleTimeChange} id="afternoon-13:15" name="bookingTimesRadio" value="afternoon-13:15" className={styles.bookingTimesRadioInput}/><label htmlFor="afternoon-13:15" className={styles.bookingTimesRadioLabel}>13:15</label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type="radio" onClick={handleTimeChange} id="afternoon-13:30" name="bookingTimesRadio" value="afternoon-13:30" className={styles.bookingTimesRadioInput}/><label htmlFor="afternoon-13:30" className={styles.bookingTimesRadioLabel}>13:30</label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type="radio" onClick={handleTimeChange} id="afternoon-14:00" name="bookingTimesRadio" value="afternoon-14:00" className={styles.bookingTimesRadioInput}/><label htmlFor="afternoon-14:00" className={styles.bookingTimesRadioLabel}>14:00</label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type="radio" onClick={handleTimeChange} id="afternoon-14:15" name="bookingTimesRadio" value="afternoon-14:15" className={styles.bookingTimesRadioInput}/><label htmlFor="afternoon-14:15" className={styles.bookingTimesRadioLabel}>14:15</label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type="radio" onClick={handleTimeChange} id="afternoon-14:30" name="bookingTimesRadio" value="afternoon-14:30" className={styles.bookingTimesRadioInput}/><label htmlFor="afternoon-14:30" className={styles.bookingTimesRadioLabel}>14:30</label>
                        </div>                        
                      </Tab.Pane>
                      <Tab.Pane className={styles.bookingTimesTabPane} eventKey="evening">
                        <div className={styles.bookingTimesItem}>
                          <input type="radio" onClick={handleTimeChange} id="evening-16:30" name="bookingTimesRadio" value="evening-16:30" className={styles.bookingTimesRadioInput}/><label htmlFor="evening-16:30" className={styles.bookingTimesRadioLabel}>16:30</label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type="radio" onClick={handleTimeChange} id="evening-16:50" name="bookingTimesRadio" value="evening-16:50" className={styles.bookingTimesRadioInput}/><label htmlFor="evening-16:50" className={styles.bookingTimesRadioLabel}>16:50</label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type="radio" onClick={handleTimeChange} id="evening-17:30" name="bookingTimesRadio" value="evening-17:30" className={styles.bookingTimesRadioInput}/><label htmlFor="evening-17:30" className={styles.bookingTimesRadioLabel}>17:30</label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type="radio" onClick={handleTimeChange} id="evening-17:55" name="bookingTimesRadio" value="evening-17:55" className={styles.bookingTimesRadioInput}/><label htmlFor="evening-17:55" className={styles.bookingTimesRadioLabel}>17:55</label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type="radio" onClick={handleTimeChange} id="evening-18:25" name="bookingTimesRadio" value="evening-18:25" className={styles.bookingTimesRadioInput}/><label htmlFor="evening-18:25" className={styles.bookingTimesRadioLabel}>18:25</label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type="radio" onClick={handleTimeChange} id="evening-18:45" name="bookingTimesRadio" value="evening-18:45" className={styles.bookingTimesRadioInput}/><label htmlFor="evening-18:45" className={styles.bookingTimesRadioLabel}>18:45</label>
                        </div>                                                
                      </Tab.Pane>
                    </Tab.Content>
                  </Col>
                </Row>
              </Tab.Container>
            </div>
            <div className={styles.modalContentSubmit}>
              <Button onClick={() =>{closeModal()}} variant="dark" className={`${styles.modalContentSubmitButton}`}>Save Change</Button>
            </div>
          </div>
        </div>
      </div>
      {/* End Of : Modal Dates  */}
      {/* Start Of : Modal Services  */}
      <div ref={modalWrapperRef} className={`${styles.modal} ${styles.modalServices} ${modalOpen.modalServices && styles.modalOpen} `}>
        <div className={`${styles.modalWrapper} ${styles.modalServicesWrapper}`}>
          <div className={styles.modalHeader}>
            <h4>Add Services</h4>
            <button className={styles.modalClose} onClick={() =>{closeModal()}}>
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none">
                <path d="M18.75 5.25L5.25 18.75" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M18.75 18.75L5.25 5.25" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentServices}`}>
              <div className={`${styles.modalContentServicesItem} ${selectedItems.includes('blow-dry') && styles.active}`}>
                <div className={styles.bookingServicesLeft}>
                  <p className={styles.bookingServicesName}>Blow Dry</p>
                  <p className={styles.bookingServicesDuration}>Duration : 1 hr</p>
                </div>
                <div className={styles.bookingServicesRight}>
                  <div className={styles.bookingServicesPriceWrapper}>
                    <p className={styles.bookingServicesPrice}>£45.00</p>
                  </div>
                  <Button href="#" className={`${styles.bookingServicesSelectBtn} ${selectedItems.includes('blow-dry') ? styles.active : '' }`} onClick={(e) =>{ e.preventDefault(); handleSelectButtonClick('blow-dry')}}
                  > {selectedItems.includes('blow-dry') ? 'Selected' : 'Select'} </Button>
                </div>
              </div>
              <div className={`${styles.modalContentServicesItem} ${selectedItems.includes('hair-cut') && styles.active}`}>
                <div className={styles.bookingServicesLeft}>
                  <p className={styles.bookingServicesName}>Hair cut</p>
                  <p className={styles.bookingServicesDuration}>Duration : 1 hr</p>
                </div>
                <div className={styles.bookingServicesRight}>
                  <div className={styles.bookingServicesPriceWrapper}>
                    <p className={styles.bookingServicesPrice}>£45.00</p>
                    <p className={styles.bookingServicesDiscount}>-£12.00</p>
                  </div>
                  <Button href="#" className={`${styles.bookingServicesSelectBtn} ${selectedItems.includes('hair-cut') ? styles.active : '' }`} onClick={(e) =>{ e.preventDefault(); handleSelectButtonClick('hair-cut')}}
                  > {selectedItems.includes('hair-cut') ? 'Selected' : 'Select'} </Button>
                </div>
              </div>
            </div>
            <div className={styles.modalContentSubmit}>
              <Button onClick={() =>{closeModal()}} variant="dark" className={`${styles.modalContentSubmitButton}`}>Save Change</Button>
            </div>
          </div>
        </div>
      </div>
      {/* End Of : Modal Services  */}
      {/* Start Of : Modal Confrim  */}
      <div ref={modalWrapperRef} className={`${styles.modal} ${styles.modalConfrim} ${modalOpen.modalConfrim && styles.modalOpen} `}>
        <div className={`${styles.modalWrapper} ${styles.modalConfrimWrapper}`}>
          <div className={styles.modalHeader}>
            <h4></h4>
            <button className={styles.modalClose} onClick={() =>{closeModal()}}>
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none">
                <path d="M18.75 5.25L5.25 18.75" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M18.75 18.75L5.25 5.25" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentConfrim}`}>
              <h4>Create your account to continue the booking process</h4>
              <div className={`${styles.modalContentConfrimButtonWrapper}`}>
                <Button href="#" variant="dark" className={`${styles.modalContentConfrimButtonCreate}`}>Create Account</Button>
                <Button href="#" variant="link" className={`${styles.modalContentConfrimButtonLogin}`}>Login</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* End Of : Modal Confrim  */}
    </InnerLayout>
  )
}

export default Page