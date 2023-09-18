'use client'

import React, { useState, useEffect, useRef } from "react"
import InnerLayout from '@/app/staging/(customer)/components/layout'
import { Button, Container, Row, Col, Tab, Tabs, Nav, Modal } from 'react-bootstrap'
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
import IconXMark from '@/assets/images/icons/icon-x-mark.svg'
import IconMorning from '@/assets/images/icons/icon-morning.svg'
import IconAfternoon from '@/assets/images/icons/icon-afternoon.svg'
import IconEvening from '@/assets/images/icons/icon-evening.svg'
import { usePathname, useRouter } from "next/navigation"

const Page = () => {
  const router = useRouter()
  const pathName = usePathname()

  // go back to previous page
  function goBack() {
    window.history.back();
  }

  //text area count char
  const [text, setText] = useState('');
  const [count, setCount] = useState(0);
  const handleChange = (event: any) => {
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
  const openModal = (modalName: any) => {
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

  const handleStaffItemClick = (staffName: any) => {
    if (selectedStaff === staffName) {
      setSelectedStaff('');
    } else {
      setSelectedStaff(staffName);
    }
  };

  //for modal pop up date
  const [ModalDate, setModalDate] = useState(false);
  const handleModalDateClose = () => setModalDate(false);
  const handleModalDateShow = () => setModalDate(true);

  //for modal pop up services
  const [ModalServices, setModalServices] = useState(false);
  const handleModalServicesClose = () => setModalServices(false);
  const handleModalServicesShow = () => setModalServices(true);

  //for modal pop up confrim
  const [ModalConfrim, setModalConfrim] = useState(false);
  const handleModalConfrimClose = () => setModalConfrim(false);
  const handleModalConfrimShow = () => setModalConfrim(true);

  //Active NavTab
  const [activeTab, setActiveTab] = useState('morning');
  const handleTabChange = (eventKey: any) => {
    setActiveTab(eventKey);
  };

  return (
    <InnerLayout isAdmin={true} isLoggedIn={false} hideFooter={true} hideHeader={false}>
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
                  <Image className={styles.bookingPlaceThumbnails} src={salonFive} priority={true} alt='' width={150} height={150} />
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
                          <IconCheck className={`svgr-icon ${styles.IconCheck}`} />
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
                          <IconCheck className={`svgr-icon ${styles.IconCheck}`} />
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
                          <IconCheck className={`svgr-icon ${styles.IconCheck}`} />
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
                          <IconCheck className={`svgr-icon ${styles.IconCheck}`} />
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
                          <IconCheck className={`svgr-icon ${styles.IconCheck}`} />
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
                    <Button href="#" variant="link" onClick={(e) => { e.preventDefault(); handleModalServicesShow(); }} className={styles.bookingServicesAddLink}>+ Add Service</Button>
                  </div>
                </div>
                <div className={styles.bookingDate}>
                  <p className={styles.bookingDateTitle}>Select Date and Time</p>
                  <Link href="#" className={styles.bookingDateInput} onClick={(e) => { e.preventDefault(); handleModalDateShow(); }}>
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
                <Button variant="dark" className={`${styles.bookingConfrimButton} ${!(selectedDate && selectedTime && selectedStaff) ? styles.disabled : ''}`} onClick={(e) => { e.preventDefault(); handleModalConfrimShow(); }}>Process to confirmation</Button>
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
              <Calendar onChange={handleDateChange} date={selectedDate} />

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
                      <Tab.Pane className={styles.bookingTimesTabPane} eventKey="morning">
                        <div className={styles.bookingTimesItem}>
                          <input type="radio" onClick={handleTimeChange} id="morning-09:30" name="bookingTimesRadio" value="morning-09:30" className={styles.bookingTimesRadioInput} /><label htmlFor="morning-09:30" className={styles.bookingTimesRadioLabel}>09:30</label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type="radio" onClick={handleTimeChange} id="morning-09:45" name="bookingTimesRadio" value="morning-09:45" className={styles.bookingTimesRadioInput} /><label htmlFor="morning-09:45" className={styles.bookingTimesRadioLabel}>09:45</label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type="radio" onClick={handleTimeChange} id="morning-10:00" name="bookingTimesRadio" value="morning-10:00" className={styles.bookingTimesRadioInput} /><label htmlFor="morning-10:00" className={styles.bookingTimesRadioLabel}>10:00</label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type="radio" onClick={handleTimeChange} id="morning-10:30" name="bookingTimesRadio" value="morning-10:30" className={styles.bookingTimesRadioInput} /><label htmlFor="morning-10:30" className={styles.bookingTimesRadioLabel}>10:30</label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type="radio" onClick={handleTimeChange} id="morning-10:45" name="bookingTimesRadio" value="morning-10:45" className={styles.bookingTimesRadioInput} /><label htmlFor="morning-10:45" className={styles.bookingTimesRadioLabel}>10:45</label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type="radio" onClick={handleTimeChange} id="morning-11:00" name="bookingTimesRadio" value="morning-11:00" className={styles.bookingTimesRadioInput} /><label htmlFor="morning-11:00" className={styles.bookingTimesRadioLabel}>11:00</label>
                        </div>
                      </Tab.Pane>
                      <Tab.Pane className={styles.bookingTimesTabPane} eventKey="afternoon">
                        <div className={styles.bookingTimesItem}>
                          <input type="radio" onClick={handleTimeChange} id="afternoon-12:45" name="bookingTimesRadio" value="afternoon-12:45" className={styles.bookingTimesRadioInput} /><label htmlFor="afternoon-12:45" className={styles.bookingTimesRadioLabel}>12:45</label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type="radio" onClick={handleTimeChange} id="afternoon-13:15" name="bookingTimesRadio" value="afternoon-13:15" className={styles.bookingTimesRadioInput} /><label htmlFor="afternoon-13:15" className={styles.bookingTimesRadioLabel}>13:15</label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type="radio" onClick={handleTimeChange} id="afternoon-13:30" name="bookingTimesRadio" value="afternoon-13:30" className={styles.bookingTimesRadioInput} /><label htmlFor="afternoon-13:30" className={styles.bookingTimesRadioLabel}>13:30</label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type="radio" onClick={handleTimeChange} id="afternoon-14:00" name="bookingTimesRadio" value="afternoon-14:00" className={styles.bookingTimesRadioInput} /><label htmlFor="afternoon-14:00" className={styles.bookingTimesRadioLabel}>14:00</label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type="radio" onClick={handleTimeChange} id="afternoon-14:15" name="bookingTimesRadio" value="afternoon-14:15" className={styles.bookingTimesRadioInput} /><label htmlFor="afternoon-14:15" className={styles.bookingTimesRadioLabel}>14:15</label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type="radio" onClick={handleTimeChange} id="afternoon-14:30" name="bookingTimesRadio" value="afternoon-14:30" className={styles.bookingTimesRadioInput} /><label htmlFor="afternoon-14:30" className={styles.bookingTimesRadioLabel}>14:30</label>
                        </div>
                      </Tab.Pane>
                      <Tab.Pane className={styles.bookingTimesTabPane} eventKey="evening">
                        <div className={styles.bookingTimesItem}>
                          <input type="radio" onClick={handleTimeChange} id="evening-16:30" name="bookingTimesRadio" value="evening-16:30" className={styles.bookingTimesRadioInput} /><label htmlFor="evening-16:30" className={styles.bookingTimesRadioLabel}>16:30</label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type="radio" onClick={handleTimeChange} id="evening-16:50" name="bookingTimesRadio" value="evening-16:50" className={styles.bookingTimesRadioInput} /><label htmlFor="evening-16:50" className={styles.bookingTimesRadioLabel}>16:50</label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type="radio" onClick={handleTimeChange} id="evening-17:30" name="bookingTimesRadio" value="evening-17:30" className={styles.bookingTimesRadioInput} /><label htmlFor="evening-17:30" className={styles.bookingTimesRadioLabel}>17:30</label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type="radio" onClick={handleTimeChange} id="evening-17:55" name="bookingTimesRadio" value="evening-17:55" className={styles.bookingTimesRadioInput} /><label htmlFor="evening-17:55" className={styles.bookingTimesRadioLabel}>17:55</label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type="radio" onClick={handleTimeChange} id="evening-18:25" name="bookingTimesRadio" value="evening-18:25" className={styles.bookingTimesRadioInput} /><label htmlFor="evening-18:25" className={styles.bookingTimesRadioLabel}>18:25</label>
                        </div>
                        <div className={styles.bookingTimesItem}>
                          <input type="radio" onClick={handleTimeChange} id="evening-18:45" name="bookingTimesRadio" value="evening-18:45" className={styles.bookingTimesRadioInput} /><label htmlFor="evening-18:45" className={styles.bookingTimesRadioLabel}>18:45</label>
                        </div>
                      </Tab.Pane>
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
              <div className={`${styles.modalContentServicesItem} ${selectedItems.includes('blow-dry') && styles.active}`}>
                <div className={styles.bookingServicesLeft}>
                  <p className={styles.bookingServicesName}>Blow Dry</p>
                  <p className={styles.bookingServicesDuration}>Duration : 1 hr</p>
                </div>
                <div className={styles.bookingServicesRight}>
                  <div className={styles.bookingServicesPriceWrapper}>
                    <p className={styles.bookingServicesPrice}>£45.00</p>
                  </div>
                  <Button href="#" className={`${styles.bookingServicesSelectBtn} ${selectedItems.includes('blow-dry') ? styles.active : ''}`} onClick={(e) => { e.preventDefault(); handleSelectButtonClick('blow-dry') }}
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
                  <Button href="#" className={`${styles.bookingServicesSelectBtn} ${selectedItems.includes('hair-cut') ? styles.active : ''}`} onClick={(e) => { e.preventDefault(); handleSelectButtonClick('hair-cut') }}
                  > {selectedItems.includes('hair-cut') ? 'Selected' : 'Select'} </Button>
                </div>
              </div>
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
                <Button href="/staging/salon/nihala_beauty_salon/book/checkout" variant="dark" className={`${styles.modalContentConfrimButtonCreate}`}>Create Account</Button>
                <Button href="/staging/salon/nihala_beauty_salon/book/checkout" variant="link" className={`${styles.modalContentConfrimButtonLogin}`}>Login</Button>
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