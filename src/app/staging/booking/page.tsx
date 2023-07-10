'use client'

import React, { useState, useEffect, useRef } from "react"
import InnerLayout from '../components/layout'
import { Button, Container, Row, Col, Tab, Tabs } from 'react-bootstrap'
import Image from 'next/image'
import Link from 'next/link'

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import styles from './page.module.scss'
import featuredImageOne from '@/assets/images/illustration/booking-featured-image-1.png'
import featuredImageTwo from '@/assets/images/illustration/booking-featured-image-2.png'
import featuredImageThree from '@/assets/images/illustration/booking-featured-image-3.png'
import iconStar from '@/assets/images/icons/icon-star.svg'
import iconMapPin from '@/assets/images/icons/icon-map-pin-v2.svg'
import bookingStaffOne from '@/assets/images/illustration/booking-staff-1.png'
import bookingStaffTwo from '@/assets/images/illustration/booking-staff-2.png'
import bookingStaffThree from '@/assets/images/illustration/booking-staff-3.png'
import bookingStaffFour from '@/assets/images/illustration/booking-staff-4.png'
import bookingReviewOne from '@/assets/images/illustration/booking-review-1.png'
import bookingReviewTwo from '@/assets/images/illustration/booking-review-2.png'
import bookingReviewThree from '@/assets/images/illustration/booking-review-3.png'

const Page = () => {

  //for readmore state
  const [readMore, setReadMore] = React.useState(false);
  const toggleReadMore = () => {
    setReadMore(!readMore);
  };

  //for modal and image state
  const [modalOpen, setModalOpen] = useState(false);
  const [clickedImageIndex, setClickedImageIndex] = useState(0);

  //for slider 
  const sliderRef = useRef(null);
  const [sliderInitialized, setSliderInitialized] = useState(false);
  const navSliderRef = useRef(null);
  
  //set value for current slide in the featured image pop up
  const [activeSlide, setActiveSlide] = useState(0);
  const handleSlideChange = (currentSlide, nextSlide) => {
    setActiveSlide(nextSlide);
  };

  //set value for total slide in the featured image pop up
  const [totalSlides, setTotalSlides] = useState(0);
  const sliderChildren = sliderRef.current && sliderRef.current.props.children;

  useEffect(() => {
    const slideCount = sliderChildren && sliderChildren.length;
    setTotalSlides(slideCount || totalSlides);
  }, [sliderChildren]);

  //for open and close modal
  const openModal = (index) => {
    setModalOpen(true);
    setClickedImageIndex(index);
  };
  const closeModal = () => {
    setModalOpen(false);
  };

  //for close the modal when click outside wrapper
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (!event.target.closest(`.${styles.modalSliderWrapper}`)) {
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

  //function for open the slide based on clicked images
  useEffect(() => {
    if (modalOpen && !sliderInitialized) {
      setSliderInitialized(true);
      setTimeout(() => {
        sliderRef.current.slickGoTo(clickedImageIndex);
        sliderRef.current.slickPlay();
      }, 0);
    }
  }, [modalOpen, sliderInitialized]);

  //settings for main slider
  const modalSliderSettings = {
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    fade: true,
    asNavFor: navSliderRef.current,
  };
  
  //settings for nav slider
  const navSliderSettings = {
    slidesToShow: 3,
    slidesToScroll: 1,
    asNavFor: sliderRef.current,
    focusOnSelect: true,
    swipeToSlide: true,
    variableWidth: true,
    centerMode: true,
    nextArrow: <button className="slick-next" />,
    prevArrow: <button className="slick-prev" />,
  };

  //Selected State and function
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

  return (
    <InnerLayout isAdmin={true} isLoggedIn={false} hideFooter={false}>
    {/* -- Start Of : Section Main  -- */}
    <section className={styles.main}>

      {modalOpen && sliderInitialized && (
        <div className={`${styles.modalSliderImage} ${"sliderPopup"}`}>
          <div className={`${styles.modalSliderWrapper}`}>
            <button className={styles.modalSliderClose} onClick={closeModal}>
            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={25} viewBox="0 0 24 25" fill="none">
              <path d="M18.75 5.75L5.25 19.25" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M18.75 19.25L5.25 5.75" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            </button>
            <div className={`${styles.modalSliderMain} ${"sliderPopupMain"}`}>
              <Slider className={styles.MainSlider} ref={sliderRef} {...modalSliderSettings} beforeChange={handleSlideChange}>
                <div>
                  <Image src={featuredImageOne} alt=''/>
                </div>
                <div>
                  <Image src={featuredImageTwo} alt=''/>
                </div>
                <div>
                  <Image src={featuredImageThree} alt=''/>
                </div>
                {/* Add more images here */}
              </Slider>
              <span className={styles.modalSliderMainCount}>{activeSlide + 1}/{totalSlides}</span>
            </div>
            <div className={`${styles.modalSliderNav} ${"sliderPopupNav"}`}>
              <Slider className={styles.NavSlider} ref={navSliderRef} {...navSliderSettings}>
                <div>
                  <Image src={featuredImageOne} alt=''/>
                </div>
                <div>
                  <Image src={featuredImageTwo} alt=''/>
                </div>
                <div>
                  <Image src={featuredImageThree} alt=''/>
                </div>
                {/* Add more images here */}
              </Slider>
            </div>
          </div>
        </div>
      )}

      <Container className={styles.mainContainer}>
        <Row className={styles.mainRow}>
          <Col xs={12} className={styles.mainContentCol}>
            {/* -- Start Of : Section Featured Image  -- */}
            <div className={styles.featuredImage}>
              <Link className={styles.featuredImageMain} href="#">
                <Image className={styles.featuredImageSrc} src={featuredImageOne} onClick={() => openModal(0)} alt=''/>   
              </Link>
              <Link className={styles.featuredImageSub} href="#">
                <Image className={styles.featuredImageSrc} src={featuredImageTwo} onClick={() => openModal(1)} alt=''/>   
              </Link>
              <Link className={styles.featuredImageSub} href="#">
                <Image className={styles.featuredImageSrc} src={featuredImageThree} onClick={() => openModal(2)} alt=''/>   
              </Link>
              <span className={styles.featuredImageCount}>{activeSlide + 1}/{totalSlides}</span>
            </div>
            {/* -- End Of : Section Featured Image  -- */}
            {/* -- Start Of : Section Content  -- */}
            <div className={styles.booking}>
              <div className={styles.bookingMain}>
                <div className={styles.bookingDetail}>
                  <div className={styles.bookingDetailNameBookmark}>
                    <div className={styles.bookingDetailName}>
                      <h2>Nihala Beauty Salon</h2>
                      <div className={styles.bookingDetailRating}>
                        <Image src={iconStar} priority={true} placeholder='empty' alt='' width={24} height={24}/>                   
                        <p className={styles.bookingDetailRatingValue}>5.0</p>     
                        <Link href="#" className={styles.bookingDetailRatingReview}>(12 Reviews)</Link>     
                      </div>
                    </div>
                    <div className={styles.bookingDetailBookmark}>
                      <Link href="#" className={styles.bookingDetailBookmarkLink}>
                        <svg width={32} height={32} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path className={styles.bookingDetailBookmarkIconStrokePath} d="M9.66887 25.2345L5.64348 28.6184C5.49771 28.741 5.31998 28.8193 5.1312 28.8443C4.94241 28.8693 4.75042 28.8399 4.57779 28.7595C4.40516 28.6791 4.25908 28.551 4.15673 28.3905C4.05437 28.2299 4 28.0434 4 27.853V8C4 7.73478 4.10536 7.48043 4.29289 7.29289C4.48043 7.10536 4.73478 7 5 7H27C27.2652 7 27.5196 7.10536 27.7071 7.29289C27.8946 7.48043 28 7.73478 28 8V24C28 24.2652 27.8946 24.5196 27.7071 24.7071C27.5196 24.8946 27.2652 25 27 25H10.3123C10.0769 25 9.84907 25.0831 9.66887 25.2345Z" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path className={styles.bookingDetailBookmarkIconFillPath} d="M16 17.25C16.6904 17.25 17.25 16.6904 17.25 16C17.25 15.3096 16.6904 14.75 16 14.75C15.3096 14.75 14.75 15.3096 14.75 16C14.75 16.6904 15.3096 17.25 16 17.25Z" fill="#162238" />
                          <path className={styles.bookingDetailBookmarkIconFillPath} d="M22 17.25C22.6904 17.25 23.25 16.6904 23.25 16C23.25 15.3096 22.6904 14.75 22 14.75C21.3096 14.75 20.75 15.3096 20.75 16C20.75 16.6904 21.3096 17.25 22 17.25Z" fill="#162238" />
                          <path className={styles.bookingDetailBookmarkIconFillPath} d="M10 17.25C10.6904 17.25 11.25 16.6904 11.25 16C11.25 15.3096 10.6904 14.75 10 14.75C9.30964 14.75 8.75 15.3096 8.75 16C8.75 16.6904 9.30964 17.25 10 17.25Z" fill="#162238" />
                        </svg>
                      </Link>  
                      <Link href="#" className={styles.bookingDetailBookmarkLink}>
                        <svg width={32} height={32} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path className={styles.bookingDetailBookmarkIconStrokePath} d="M24 28L15.9991 23L8 28V6C8 5.73478 8.10536 5.48043 8.29289 5.29289C8.48043 5.10536 8.73478 5 9 5H23C23.2652 5 23.5196 5.10536 23.7071 5.29289C23.8946 5.48043 24 5.73478 24 6V28Z" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </Link>  
                    </div>
                  </div>
                  <div className={styles.bookingDetailAddress}>
                    <p className={styles.bookingDetailAddressDetail}>16 Newgate Street, United Kingdom</p>
                    <div className={styles.bookingDetailAddressDistance}>
                      <div className={styles.bookingDetailAddressDistanceIcon}>
                        <Image src={iconMapPin} priority={true} placeholder='empty' alt='' width={24} height={24}/>              
                        <p>0.5 miles from you</p>
                      </div> 
                      <span className={styles.dots}></span>  
                      <Link href="#" className={styles.bookingDetailAddressDistanceLink}>View on Map</Link>                             
                    </div>
                  </div>
                  <div className={styles.bookingDetailAbout}>
                    <p className={styles.bookingDetailAboutTitle}>About</p>
                    <p className={styles.bookingDetailAboutDetail}>A beauty salon is a business that deals with cosmetic, facial, and hair care for both men and women.</p>
                  </div>
                </div>
                <div className={styles.bookingStaff}>
                  <p className={styles.bookingStaffTitle}>Our Professional</p>
                  <div className={styles.bookingStaffGroup}>
                    <div className={styles.bookingStaffItem}>
                      <div className={styles.staffProfile}>
                        <Image className={styles.staffProfileSrc} src={bookingStaffOne} alt=''/>  
                      </div>
                      <div className={styles.staffDetail}>
                        <p className={styles.staffName}>Jane</p>
                        <div className={styles.staffRating}>
                          <Image src={iconStar} priority={true} placeholder='empty' alt='' width={16} height={16}/>                   
                          <p className={styles.staffRatingValue}>5.0</p>     
                        </div>
                      </div>
                    </div>       
                    <div className={styles.bookingStaffItem}>
                      <div className={styles.staffProfile}>
                        <Image className={styles.staffProfileSrc} src={bookingStaffTwo} alt=''/>  
                      </div>
                      <div className={styles.staffDetail}>
                        <p className={styles.staffName}>Ruby</p>
                        <div className={styles.staffRating}>
                          <Image src={iconStar} priority={true} placeholder='empty' alt='' width={16} height={16}/>                   
                          <p className={styles.staffRatingValue}>5.0</p>     
                        </div>
                      </div>
                    </div>        
                    <div className={styles.bookingStaffItem}>
                      <div className={styles.staffProfile}>
                        <Image className={styles.staffProfileSrc} src={bookingStaffThree} alt=''/>  
                      </div>
                      <div className={styles.staffDetail}>
                        <p className={styles.staffName}>Alexa</p>
                        <div className={styles.staffRating}>
                          <Image src={iconStar} priority={true} placeholder='empty' alt='' width={16} height={16}/>                   
                          <p className={styles.staffRatingValue}>5.0</p>     
                        </div>
                      </div>
                    </div>        
                    <div className={styles.bookingStaffItem}>
                      <div className={styles.staffProfile}>
                        <Image className={styles.staffProfileSrc} src={bookingStaffFour} alt=''/>  
                      </div>
                      <div className={styles.staffDetail}>
                        <p className={styles.staffName}>Lizz</p>
                        <div className={styles.staffRating}>
                          <Image src={iconStar} priority={true} placeholder='empty' alt='' width={16} height={16}/>                   
                          <p className={styles.staffRatingValue}>5.0</p>     
                        </div>
                      </div>
                    </div>        
                    <div className={styles.bookingStaffItem}>
                      <div className={styles.staffProfile}>
                        <Image className={styles.staffProfileSrc} src={bookingStaffThree} alt=''/>  
                      </div>
                      <div className={styles.staffDetail}>
                        <p className={styles.staffName}>Alexi</p>
                        <div className={styles.staffRating}>
                          <Image src={iconStar} priority={true} placeholder='empty' alt='' width={16} height={16}/>                   
                          <p className={styles.staffRatingValue}>5.0</p>     
                        </div>
                      </div>
                    </div>                  
                  </div>
                </div>
                <div className={styles.bookingServices}>
                  <p className={styles.bookingServicesTitle}>Our Service</p>
                  <div className={`${styles.bookingServicesTabsWrapper} ${'kyueNavTab'}`}>
                    <Tabs defaultActiveKey="all" id="ourServices" className={styles.bookingServicesTabs}>
                      <Tab eventKey="all" title="All">
                        <div className={`${styles.bookingServicesTabsItem} ${setisActiveSelected ? styles.active : ''}`}>
                          <div className={styles.bookingServicesLeft}>
                            <p className={styles.bookingServicesName}>Blow Dry</p>
                            <p className={styles.bookingServicesDuration}>Duration : 1 hr</p>
                          </div>
                          <div className={styles.bookingServicesRight}>
                            <div className={styles.bookingServicesPriceWrapper}>
                              <p className={styles.bookingServicesPrice}>£45.00</p>
                            </div>
                            <Button href="#" className={`${styles.bookingServicesSelectBtn} ${selectedItems.includes('blow-dry') ? styles.active : '' }`} onClick={(e) => {e.preventDefault(); handleSelectButtonClick('blow-dry');}}
                            >{selectedItems.includes('blow-dry') ? 'Selected' : 'Select'}</Button>
                          </div>
                        </div>
                        <div className={`${styles.bookingServicesTabsItem} ${setisActiveSelected ? styles.active : ''}`}>
                          <div className={styles.bookingServicesLeft}>
                            <p className={styles.bookingServicesName}>Hair cut</p>
                            <p className={styles.bookingServicesDuration}>Duration : 1 hr</p>
                          </div>
                          <div className={styles.bookingServicesRight}>
                            <div className={styles.bookingServicesPriceWrapper}>
                              <p className={styles.bookingServicesPrice}>£45.00</p>
                              <p className={styles.bookingServicesDiscount}>-£12.00</p>
                            </div>
                            <Button href="#" className={`${styles.bookingServicesSelectBtn} ${selectedItems.includes('hair-cut') ? styles.active : '' }`} onClick={(e) => {e.preventDefault(); handleSelectButtonClick('hair-cut');}}
                            >{selectedItems.includes('hair-cut') ? 'Selected' : 'Select'}</Button>
                          </div>
                        </div>
                      </Tab>
                      <Tab eventKey="haircut" title="Haircut">
                        <div className={`${styles.bookingServicesTabsItem} ${setisActiveSelected ? styles.active : ''}`}>
                          <div className={styles.bookingServicesLeft}>
                            <p className={styles.bookingServicesName}>Hair cut</p>
                            <p className={styles.bookingServicesDuration}>Duration : 1 hr</p>
                          </div>
                          <div className={styles.bookingServicesRight}>
                            <div className={styles.bookingServicesPriceWrapper}>
                              <p className={styles.bookingServicesPrice}>£45.00</p>
                              <p className={styles.bookingServicesDiscount}>-£12.00</p>
                            </div>
                            <Button href="#" className={`${styles.bookingServicesSelectBtn} ${selectedItems.includes('hair-cut') ? styles.active : '' }`} onClick={(e) => {e.preventDefault(); handleSelectButtonClick('hair-cut');}}
                            >{selectedItems.includes('hair-cut') ? 'Selected' : 'Select'}</Button>
                          </div>
                        </div>
                      </Tab>
                      <Tab eventKey="facial" title="Facial">
                        Tab content for Facial
                      </Tab>
                      <Tab eventKey="nail" title="Nail">
                        Tab content for Nail
                      </Tab>
                      <Tab eventKey="cosmetologist" title="Cosmetologist">
                        Tab content for Cosmetologist
                      </Tab>
                    </Tabs>
                  </div>
                </div>
                <div className={styles.bookingReview}>
                  <p className={styles.bookingReviewTitle}>Reviews</p>
                  <div className={styles.bookingReviewGroup}>      
                    <div className={styles.bookingReviewItem}>
                      <div className={styles.reviewProfile}>
                        <Image className={styles.reviewProfileSrc} src={bookingReviewOne} alt=''/>  
                      </div>
                      <div className={styles.reviewContent}>
                        <div className={styles.reviewHeader}>
                          <div className={styles.reviewNameRating}>
                            <p className={styles.reviewName}>Jennie Whang</p>
                            <div className={styles.reviewRating}>
                              <svg className="iconStar iconStar--orange" xmlns="http://www.w3.org/2000/svg" width={12} height={12} viewBox="0 0 12 12" fill="none">
                                <path d="M8.95944 7.16C8.82994 7.2855 8.77044 7.467 8.79994 7.645L9.24444 10.105C9.28194 10.3135 9.19394 10.5245 9.01944 10.645C8.84844 10.77 8.62094 10.785 8.43444 10.685L6.21994 9.53C6.14294 9.489 6.05744 9.467 5.96994 9.4645H5.83444C5.78744 9.4715 5.74144 9.4865 5.69944 9.5095L3.48444 10.67C3.37494 10.725 3.25094 10.7445 3.12944 10.725C2.83344 10.669 2.63594 10.387 2.68444 10.0895L3.12944 7.6295C3.15894 7.45 3.09944 7.2675 2.96994 7.14L1.16444 5.39C1.01344 5.2435 0.960938 5.0235 1.02994 4.825C1.09694 4.627 1.26794 4.4825 1.47444 4.45L3.95944 4.0895C4.14844 4.07 4.31444 3.955 4.39944 3.785L5.49444 1.54C5.52044 1.49 5.55394 1.444 5.59444 1.405L5.63944 1.37C5.66294 1.344 5.68994 1.3225 5.71994 1.305L5.77444 1.285L5.85944 1.25H6.06994C6.25794 1.2695 6.42344 1.382 6.50994 1.55L7.61944 3.785C7.69944 3.9485 7.85494 4.062 8.03444 4.0895L10.5194 4.45C10.7294 4.48 10.9049 4.625 10.9744 4.825C11.0399 5.0255 10.9834 5.2455 10.8294 5.39L8.95944 7.16Z"/>
                              </svg>
                              <svg className="iconStar iconStar--orange" xmlns="http://www.w3.org/2000/svg" width={12} height={12} viewBox="0 0 12 12" fill="none">
                                <path d="M8.95944 7.16C8.82994 7.2855 8.77044 7.467 8.79994 7.645L9.24444 10.105C9.28194 10.3135 9.19394 10.5245 9.01944 10.645C8.84844 10.77 8.62094 10.785 8.43444 10.685L6.21994 9.53C6.14294 9.489 6.05744 9.467 5.96994 9.4645H5.83444C5.78744 9.4715 5.74144 9.4865 5.69944 9.5095L3.48444 10.67C3.37494 10.725 3.25094 10.7445 3.12944 10.725C2.83344 10.669 2.63594 10.387 2.68444 10.0895L3.12944 7.6295C3.15894 7.45 3.09944 7.2675 2.96994 7.14L1.16444 5.39C1.01344 5.2435 0.960938 5.0235 1.02994 4.825C1.09694 4.627 1.26794 4.4825 1.47444 4.45L3.95944 4.0895C4.14844 4.07 4.31444 3.955 4.39944 3.785L5.49444 1.54C5.52044 1.49 5.55394 1.444 5.59444 1.405L5.63944 1.37C5.66294 1.344 5.68994 1.3225 5.71994 1.305L5.77444 1.285L5.85944 1.25H6.06994C6.25794 1.2695 6.42344 1.382 6.50994 1.55L7.61944 3.785C7.69944 3.9485 7.85494 4.062 8.03444 4.0895L10.5194 4.45C10.7294 4.48 10.9049 4.625 10.9744 4.825C11.0399 5.0255 10.9834 5.2455 10.8294 5.39L8.95944 7.16Z"/>
                              </svg>
                              <svg className="iconStar iconStar--orange" xmlns="http://www.w3.org/2000/svg" width={12} height={12} viewBox="0 0 12 12" fill="none">
                                <path d="M8.95944 7.16C8.82994 7.2855 8.77044 7.467 8.79994 7.645L9.24444 10.105C9.28194 10.3135 9.19394 10.5245 9.01944 10.645C8.84844 10.77 8.62094 10.785 8.43444 10.685L6.21994 9.53C6.14294 9.489 6.05744 9.467 5.96994 9.4645H5.83444C5.78744 9.4715 5.74144 9.4865 5.69944 9.5095L3.48444 10.67C3.37494 10.725 3.25094 10.7445 3.12944 10.725C2.83344 10.669 2.63594 10.387 2.68444 10.0895L3.12944 7.6295C3.15894 7.45 3.09944 7.2675 2.96994 7.14L1.16444 5.39C1.01344 5.2435 0.960938 5.0235 1.02994 4.825C1.09694 4.627 1.26794 4.4825 1.47444 4.45L3.95944 4.0895C4.14844 4.07 4.31444 3.955 4.39944 3.785L5.49444 1.54C5.52044 1.49 5.55394 1.444 5.59444 1.405L5.63944 1.37C5.66294 1.344 5.68994 1.3225 5.71994 1.305L5.77444 1.285L5.85944 1.25H6.06994C6.25794 1.2695 6.42344 1.382 6.50994 1.55L7.61944 3.785C7.69944 3.9485 7.85494 4.062 8.03444 4.0895L10.5194 4.45C10.7294 4.48 10.9049 4.625 10.9744 4.825C11.0399 5.0255 10.9834 5.2455 10.8294 5.39L8.95944 7.16Z"/>
                              </svg>
                              <svg className="iconStar iconStar--orange" xmlns="http://www.w3.org/2000/svg" width={12} height={12} viewBox="0 0 12 12" fill="none">
                                <path d="M8.95944 7.16C8.82994 7.2855 8.77044 7.467 8.79994 7.645L9.24444 10.105C9.28194 10.3135 9.19394 10.5245 9.01944 10.645C8.84844 10.77 8.62094 10.785 8.43444 10.685L6.21994 9.53C6.14294 9.489 6.05744 9.467 5.96994 9.4645H5.83444C5.78744 9.4715 5.74144 9.4865 5.69944 9.5095L3.48444 10.67C3.37494 10.725 3.25094 10.7445 3.12944 10.725C2.83344 10.669 2.63594 10.387 2.68444 10.0895L3.12944 7.6295C3.15894 7.45 3.09944 7.2675 2.96994 7.14L1.16444 5.39C1.01344 5.2435 0.960938 5.0235 1.02994 4.825C1.09694 4.627 1.26794 4.4825 1.47444 4.45L3.95944 4.0895C4.14844 4.07 4.31444 3.955 4.39944 3.785L5.49444 1.54C5.52044 1.49 5.55394 1.444 5.59444 1.405L5.63944 1.37C5.66294 1.344 5.68994 1.3225 5.71994 1.305L5.77444 1.285L5.85944 1.25H6.06994C6.25794 1.2695 6.42344 1.382 6.50994 1.55L7.61944 3.785C7.69944 3.9485 7.85494 4.062 8.03444 4.0895L10.5194 4.45C10.7294 4.48 10.9049 4.625 10.9744 4.825C11.0399 5.0255 10.9834 5.2455 10.8294 5.39L8.95944 7.16Z"/>
                              </svg>
                              <svg className="iconStar iconStar--dark-20" xmlns="http://www.w3.org/2000/svg" width={12} height={12} viewBox="0 0 12 12" fill="none">
                                <path d="M8.95944 7.16C8.82994 7.2855 8.77044 7.467 8.79994 7.645L9.24444 10.105C9.28194 10.3135 9.19394 10.5245 9.01944 10.645C8.84844 10.77 8.62094 10.785 8.43444 10.685L6.21994 9.53C6.14294 9.489 6.05744 9.467 5.96994 9.4645H5.83444C5.78744 9.4715 5.74144 9.4865 5.69944 9.5095L3.48444 10.67C3.37494 10.725 3.25094 10.7445 3.12944 10.725C2.83344 10.669 2.63594 10.387 2.68444 10.0895L3.12944 7.6295C3.15894 7.45 3.09944 7.2675 2.96994 7.14L1.16444 5.39C1.01344 5.2435 0.960938 5.0235 1.02994 4.825C1.09694 4.627 1.26794 4.4825 1.47444 4.45L3.95944 4.0895C4.14844 4.07 4.31444 3.955 4.39944 3.785L5.49444 1.54C5.52044 1.49 5.55394 1.444 5.59444 1.405L5.63944 1.37C5.66294 1.344 5.68994 1.3225 5.71994 1.305L5.77444 1.285L5.85944 1.25H6.06994C6.25794 1.2695 6.42344 1.382 6.50994 1.55L7.61944 3.785C7.69944 3.9485 7.85494 4.062 8.03444 4.0895L10.5194 4.45C10.7294 4.48 10.9049 4.625 10.9744 4.825C11.0399 5.0255 10.9834 5.2455 10.8294 5.39L8.95944 7.16Z"/>
                              </svg>

                            </div>
                          </div>
                          <div className={styles.reviewDates}>
                            <p className={styles.reviewDatesText}>2 days ago</p>
                          </div>
                        </div>
                        <div className={styles.reviewDetail}>
                          <p className={styles.reviewDetailText}>The place was clean, great serivce, stall are friendly. I will certainly recommend to my friends and visit again! ;)</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.divider}></div>    
                    <div className={styles.bookingReviewItem}>
                      <div className={styles.reviewProfile}>
                        <Image className={styles.reviewProfileSrc} src={bookingReviewTwo} alt=''/>  
                      </div>
                      <div className={styles.reviewContent}>
                        <div className={styles.reviewHeader}>
                          <div className={styles.reviewNameRating}>
                            <p className={styles.reviewName}>Mandy Pierce</p>
                            <div className={styles.reviewRating}>
                              <svg className="iconStar iconStar--orange" xmlns="http://www.w3.org/2000/svg" width={12} height={12} viewBox="0 0 12 12" fill="none">
                                <path d="M8.95944 7.16C8.82994 7.2855 8.77044 7.467 8.79994 7.645L9.24444 10.105C9.28194 10.3135 9.19394 10.5245 9.01944 10.645C8.84844 10.77 8.62094 10.785 8.43444 10.685L6.21994 9.53C6.14294 9.489 6.05744 9.467 5.96994 9.4645H5.83444C5.78744 9.4715 5.74144 9.4865 5.69944 9.5095L3.48444 10.67C3.37494 10.725 3.25094 10.7445 3.12944 10.725C2.83344 10.669 2.63594 10.387 2.68444 10.0895L3.12944 7.6295C3.15894 7.45 3.09944 7.2675 2.96994 7.14L1.16444 5.39C1.01344 5.2435 0.960938 5.0235 1.02994 4.825C1.09694 4.627 1.26794 4.4825 1.47444 4.45L3.95944 4.0895C4.14844 4.07 4.31444 3.955 4.39944 3.785L5.49444 1.54C5.52044 1.49 5.55394 1.444 5.59444 1.405L5.63944 1.37C5.66294 1.344 5.68994 1.3225 5.71994 1.305L5.77444 1.285L5.85944 1.25H6.06994C6.25794 1.2695 6.42344 1.382 6.50994 1.55L7.61944 3.785C7.69944 3.9485 7.85494 4.062 8.03444 4.0895L10.5194 4.45C10.7294 4.48 10.9049 4.625 10.9744 4.825C11.0399 5.0255 10.9834 5.2455 10.8294 5.39L8.95944 7.16Z"/>
                              </svg>
                              <svg className="iconStar iconStar--orange" xmlns="http://www.w3.org/2000/svg" width={12} height={12} viewBox="0 0 12 12" fill="none">
                                <path d="M8.95944 7.16C8.82994 7.2855 8.77044 7.467 8.79994 7.645L9.24444 10.105C9.28194 10.3135 9.19394 10.5245 9.01944 10.645C8.84844 10.77 8.62094 10.785 8.43444 10.685L6.21994 9.53C6.14294 9.489 6.05744 9.467 5.96994 9.4645H5.83444C5.78744 9.4715 5.74144 9.4865 5.69944 9.5095L3.48444 10.67C3.37494 10.725 3.25094 10.7445 3.12944 10.725C2.83344 10.669 2.63594 10.387 2.68444 10.0895L3.12944 7.6295C3.15894 7.45 3.09944 7.2675 2.96994 7.14L1.16444 5.39C1.01344 5.2435 0.960938 5.0235 1.02994 4.825C1.09694 4.627 1.26794 4.4825 1.47444 4.45L3.95944 4.0895C4.14844 4.07 4.31444 3.955 4.39944 3.785L5.49444 1.54C5.52044 1.49 5.55394 1.444 5.59444 1.405L5.63944 1.37C5.66294 1.344 5.68994 1.3225 5.71994 1.305L5.77444 1.285L5.85944 1.25H6.06994C6.25794 1.2695 6.42344 1.382 6.50994 1.55L7.61944 3.785C7.69944 3.9485 7.85494 4.062 8.03444 4.0895L10.5194 4.45C10.7294 4.48 10.9049 4.625 10.9744 4.825C11.0399 5.0255 10.9834 5.2455 10.8294 5.39L8.95944 7.16Z"/>
                              </svg>
                              <svg className="iconStar iconStar--orange" xmlns="http://www.w3.org/2000/svg" width={12} height={12} viewBox="0 0 12 12" fill="none">
                                <path d="M8.95944 7.16C8.82994 7.2855 8.77044 7.467 8.79994 7.645L9.24444 10.105C9.28194 10.3135 9.19394 10.5245 9.01944 10.645C8.84844 10.77 8.62094 10.785 8.43444 10.685L6.21994 9.53C6.14294 9.489 6.05744 9.467 5.96994 9.4645H5.83444C5.78744 9.4715 5.74144 9.4865 5.69944 9.5095L3.48444 10.67C3.37494 10.725 3.25094 10.7445 3.12944 10.725C2.83344 10.669 2.63594 10.387 2.68444 10.0895L3.12944 7.6295C3.15894 7.45 3.09944 7.2675 2.96994 7.14L1.16444 5.39C1.01344 5.2435 0.960938 5.0235 1.02994 4.825C1.09694 4.627 1.26794 4.4825 1.47444 4.45L3.95944 4.0895C4.14844 4.07 4.31444 3.955 4.39944 3.785L5.49444 1.54C5.52044 1.49 5.55394 1.444 5.59444 1.405L5.63944 1.37C5.66294 1.344 5.68994 1.3225 5.71994 1.305L5.77444 1.285L5.85944 1.25H6.06994C6.25794 1.2695 6.42344 1.382 6.50994 1.55L7.61944 3.785C7.69944 3.9485 7.85494 4.062 8.03444 4.0895L10.5194 4.45C10.7294 4.48 10.9049 4.625 10.9744 4.825C11.0399 5.0255 10.9834 5.2455 10.8294 5.39L8.95944 7.16Z"/>
                              </svg>
                              <svg className="iconStar iconStar--orange" xmlns="http://www.w3.org/2000/svg" width={12} height={12} viewBox="0 0 12 12" fill="none">
                                <path d="M8.95944 7.16C8.82994 7.2855 8.77044 7.467 8.79994 7.645L9.24444 10.105C9.28194 10.3135 9.19394 10.5245 9.01944 10.645C8.84844 10.77 8.62094 10.785 8.43444 10.685L6.21994 9.53C6.14294 9.489 6.05744 9.467 5.96994 9.4645H5.83444C5.78744 9.4715 5.74144 9.4865 5.69944 9.5095L3.48444 10.67C3.37494 10.725 3.25094 10.7445 3.12944 10.725C2.83344 10.669 2.63594 10.387 2.68444 10.0895L3.12944 7.6295C3.15894 7.45 3.09944 7.2675 2.96994 7.14L1.16444 5.39C1.01344 5.2435 0.960938 5.0235 1.02994 4.825C1.09694 4.627 1.26794 4.4825 1.47444 4.45L3.95944 4.0895C4.14844 4.07 4.31444 3.955 4.39944 3.785L5.49444 1.54C5.52044 1.49 5.55394 1.444 5.59444 1.405L5.63944 1.37C5.66294 1.344 5.68994 1.3225 5.71994 1.305L5.77444 1.285L5.85944 1.25H6.06994C6.25794 1.2695 6.42344 1.382 6.50994 1.55L7.61944 3.785C7.69944 3.9485 7.85494 4.062 8.03444 4.0895L10.5194 4.45C10.7294 4.48 10.9049 4.625 10.9744 4.825C11.0399 5.0255 10.9834 5.2455 10.8294 5.39L8.95944 7.16Z"/>
                              </svg>
                              <svg className="iconStar iconStar--dark-20" xmlns="http://www.w3.org/2000/svg" width={12} height={12} viewBox="0 0 12 12" fill="none">
                                <path d="M8.95944 7.16C8.82994 7.2855 8.77044 7.467 8.79994 7.645L9.24444 10.105C9.28194 10.3135 9.19394 10.5245 9.01944 10.645C8.84844 10.77 8.62094 10.785 8.43444 10.685L6.21994 9.53C6.14294 9.489 6.05744 9.467 5.96994 9.4645H5.83444C5.78744 9.4715 5.74144 9.4865 5.69944 9.5095L3.48444 10.67C3.37494 10.725 3.25094 10.7445 3.12944 10.725C2.83344 10.669 2.63594 10.387 2.68444 10.0895L3.12944 7.6295C3.15894 7.45 3.09944 7.2675 2.96994 7.14L1.16444 5.39C1.01344 5.2435 0.960938 5.0235 1.02994 4.825C1.09694 4.627 1.26794 4.4825 1.47444 4.45L3.95944 4.0895C4.14844 4.07 4.31444 3.955 4.39944 3.785L5.49444 1.54C5.52044 1.49 5.55394 1.444 5.59444 1.405L5.63944 1.37C5.66294 1.344 5.68994 1.3225 5.71994 1.305L5.77444 1.285L5.85944 1.25H6.06994C6.25794 1.2695 6.42344 1.382 6.50994 1.55L7.61944 3.785C7.69944 3.9485 7.85494 4.062 8.03444 4.0895L10.5194 4.45C10.7294 4.48 10.9049 4.625 10.9744 4.825C11.0399 5.0255 10.9834 5.2455 10.8294 5.39L8.95944 7.16Z"/>
                              </svg>

                            </div>
                          </div>
                          <div className={styles.reviewDates}>
                            <p className={styles.reviewDatesText}>2 days ago</p>
                          </div>
                        </div>
                        <div className={styles.reviewDetail}>
                          <p className={styles.reviewDetailText}>The price seemed decent. I paid 488 for 1 year package of lash lift and semi permanent mascara.</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.divider}></div> 
                    <div className={styles.bookingReviewItem}>
                      <div className={styles.reviewProfile}>
                        <Image className={styles.reviewProfileSrc} src={bookingReviewThree} alt=''/>  
                      </div>
                      <div className={styles.reviewContent}>
                        <div className={styles.reviewHeader}>
                          <div className={styles.reviewNameRating}>
                            <p className={styles.reviewName}>Clayton Bridges</p>
                            <div className={styles.reviewRating}>
                              <svg className="iconStar iconStar--orange" xmlns="http://www.w3.org/2000/svg" width={12} height={12} viewBox="0 0 12 12" fill="none">
                                <path d="M8.95944 7.16C8.82994 7.2855 8.77044 7.467 8.79994 7.645L9.24444 10.105C9.28194 10.3135 9.19394 10.5245 9.01944 10.645C8.84844 10.77 8.62094 10.785 8.43444 10.685L6.21994 9.53C6.14294 9.489 6.05744 9.467 5.96994 9.4645H5.83444C5.78744 9.4715 5.74144 9.4865 5.69944 9.5095L3.48444 10.67C3.37494 10.725 3.25094 10.7445 3.12944 10.725C2.83344 10.669 2.63594 10.387 2.68444 10.0895L3.12944 7.6295C3.15894 7.45 3.09944 7.2675 2.96994 7.14L1.16444 5.39C1.01344 5.2435 0.960938 5.0235 1.02994 4.825C1.09694 4.627 1.26794 4.4825 1.47444 4.45L3.95944 4.0895C4.14844 4.07 4.31444 3.955 4.39944 3.785L5.49444 1.54C5.52044 1.49 5.55394 1.444 5.59444 1.405L5.63944 1.37C5.66294 1.344 5.68994 1.3225 5.71994 1.305L5.77444 1.285L5.85944 1.25H6.06994C6.25794 1.2695 6.42344 1.382 6.50994 1.55L7.61944 3.785C7.69944 3.9485 7.85494 4.062 8.03444 4.0895L10.5194 4.45C10.7294 4.48 10.9049 4.625 10.9744 4.825C11.0399 5.0255 10.9834 5.2455 10.8294 5.39L8.95944 7.16Z"/>
                              </svg>
                              <svg className="iconStar iconStar--orange" xmlns="http://www.w3.org/2000/svg" width={12} height={12} viewBox="0 0 12 12" fill="none">
                                <path d="M8.95944 7.16C8.82994 7.2855 8.77044 7.467 8.79994 7.645L9.24444 10.105C9.28194 10.3135 9.19394 10.5245 9.01944 10.645C8.84844 10.77 8.62094 10.785 8.43444 10.685L6.21994 9.53C6.14294 9.489 6.05744 9.467 5.96994 9.4645H5.83444C5.78744 9.4715 5.74144 9.4865 5.69944 9.5095L3.48444 10.67C3.37494 10.725 3.25094 10.7445 3.12944 10.725C2.83344 10.669 2.63594 10.387 2.68444 10.0895L3.12944 7.6295C3.15894 7.45 3.09944 7.2675 2.96994 7.14L1.16444 5.39C1.01344 5.2435 0.960938 5.0235 1.02994 4.825C1.09694 4.627 1.26794 4.4825 1.47444 4.45L3.95944 4.0895C4.14844 4.07 4.31444 3.955 4.39944 3.785L5.49444 1.54C5.52044 1.49 5.55394 1.444 5.59444 1.405L5.63944 1.37C5.66294 1.344 5.68994 1.3225 5.71994 1.305L5.77444 1.285L5.85944 1.25H6.06994C6.25794 1.2695 6.42344 1.382 6.50994 1.55L7.61944 3.785C7.69944 3.9485 7.85494 4.062 8.03444 4.0895L10.5194 4.45C10.7294 4.48 10.9049 4.625 10.9744 4.825C11.0399 5.0255 10.9834 5.2455 10.8294 5.39L8.95944 7.16Z"/>
                              </svg>
                              <svg className="iconStar iconStar--orange" xmlns="http://www.w3.org/2000/svg" width={12} height={12} viewBox="0 0 12 12" fill="none">
                                <path d="M8.95944 7.16C8.82994 7.2855 8.77044 7.467 8.79994 7.645L9.24444 10.105C9.28194 10.3135 9.19394 10.5245 9.01944 10.645C8.84844 10.77 8.62094 10.785 8.43444 10.685L6.21994 9.53C6.14294 9.489 6.05744 9.467 5.96994 9.4645H5.83444C5.78744 9.4715 5.74144 9.4865 5.69944 9.5095L3.48444 10.67C3.37494 10.725 3.25094 10.7445 3.12944 10.725C2.83344 10.669 2.63594 10.387 2.68444 10.0895L3.12944 7.6295C3.15894 7.45 3.09944 7.2675 2.96994 7.14L1.16444 5.39C1.01344 5.2435 0.960938 5.0235 1.02994 4.825C1.09694 4.627 1.26794 4.4825 1.47444 4.45L3.95944 4.0895C4.14844 4.07 4.31444 3.955 4.39944 3.785L5.49444 1.54C5.52044 1.49 5.55394 1.444 5.59444 1.405L5.63944 1.37C5.66294 1.344 5.68994 1.3225 5.71994 1.305L5.77444 1.285L5.85944 1.25H6.06994C6.25794 1.2695 6.42344 1.382 6.50994 1.55L7.61944 3.785C7.69944 3.9485 7.85494 4.062 8.03444 4.0895L10.5194 4.45C10.7294 4.48 10.9049 4.625 10.9744 4.825C11.0399 5.0255 10.9834 5.2455 10.8294 5.39L8.95944 7.16Z"/>
                              </svg>
                              <svg className="iconStar iconStar--orange" xmlns="http://www.w3.org/2000/svg" width={12} height={12} viewBox="0 0 12 12" fill="none">
                                <path d="M8.95944 7.16C8.82994 7.2855 8.77044 7.467 8.79994 7.645L9.24444 10.105C9.28194 10.3135 9.19394 10.5245 9.01944 10.645C8.84844 10.77 8.62094 10.785 8.43444 10.685L6.21994 9.53C6.14294 9.489 6.05744 9.467 5.96994 9.4645H5.83444C5.78744 9.4715 5.74144 9.4865 5.69944 9.5095L3.48444 10.67C3.37494 10.725 3.25094 10.7445 3.12944 10.725C2.83344 10.669 2.63594 10.387 2.68444 10.0895L3.12944 7.6295C3.15894 7.45 3.09944 7.2675 2.96994 7.14L1.16444 5.39C1.01344 5.2435 0.960938 5.0235 1.02994 4.825C1.09694 4.627 1.26794 4.4825 1.47444 4.45L3.95944 4.0895C4.14844 4.07 4.31444 3.955 4.39944 3.785L5.49444 1.54C5.52044 1.49 5.55394 1.444 5.59444 1.405L5.63944 1.37C5.66294 1.344 5.68994 1.3225 5.71994 1.305L5.77444 1.285L5.85944 1.25H6.06994C6.25794 1.2695 6.42344 1.382 6.50994 1.55L7.61944 3.785C7.69944 3.9485 7.85494 4.062 8.03444 4.0895L10.5194 4.45C10.7294 4.48 10.9049 4.625 10.9744 4.825C11.0399 5.0255 10.9834 5.2455 10.8294 5.39L8.95944 7.16Z"/>
                              </svg>
                              <svg className="iconStar iconStar--dark-50" xmlns="http://www.w3.org/2000/svg" width={12} height={12} viewBox="0 0 12 12" fill="none">
                                <path d="M8.95944 7.16C8.82994 7.2855 8.77044 7.467 8.79994 7.645L9.24444 10.105C9.28194 10.3135 9.19394 10.5245 9.01944 10.645C8.84844 10.77 8.62094 10.785 8.43444 10.685L6.21994 9.53C6.14294 9.489 6.05744 9.467 5.96994 9.4645H5.83444C5.78744 9.4715 5.74144 9.4865 5.69944 9.5095L3.48444 10.67C3.37494 10.725 3.25094 10.7445 3.12944 10.725C2.83344 10.669 2.63594 10.387 2.68444 10.0895L3.12944 7.6295C3.15894 7.45 3.09944 7.2675 2.96994 7.14L1.16444 5.39C1.01344 5.2435 0.960938 5.0235 1.02994 4.825C1.09694 4.627 1.26794 4.4825 1.47444 4.45L3.95944 4.0895C4.14844 4.07 4.31444 3.955 4.39944 3.785L5.49444 1.54C5.52044 1.49 5.55394 1.444 5.59444 1.405L5.63944 1.37C5.66294 1.344 5.68994 1.3225 5.71994 1.305L5.77444 1.285L5.85944 1.25H6.06994C6.25794 1.2695 6.42344 1.382 6.50994 1.55L7.61944 3.785C7.69944 3.9485 7.85494 4.062 8.03444 4.0895L10.5194 4.45C10.7294 4.48 10.9049 4.625 10.9744 4.825C11.0399 5.0255 10.9834 5.2455 10.8294 5.39L8.95944 7.16Z"/>
                              </svg>

                            </div>
                          </div>
                          <div className={styles.reviewDates}>
                            <p className={styles.reviewDatesText}>2 days ago</p>
                          </div>
                        </div>
                        <div className={styles.reviewDetail}>
                          <p className={`${styles.reviewDetailText}`}>I made my appointment on the day but was late due to work. But Kylie accommodated to me and was very courteous{readMore ? '' : '...'}  {readMore && <span> Additional text goes here Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum congue tempus massa, tempor suscipit mi laoreet id. Suspendisse mi arcu, ultricies ac tempor a, maximus nec enim. In facilisis ullamcorper ligula dapibus lobortis. Aliquam erat volutpat. Suspendisse tortor arcu, sagittis ut tellus vel, pharetra pellentesque tellus.</span>} <span onClick={toggleReadMore} className={styles.reviewDetailReadMore}>{readMore ? 'Read Less' : 'Read More'} </span></p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.divider}></div>
                    <Link href="#" className={styles.showMore}>Show More</Link>
                  </div>
                </div>
              </div>
              <div className={styles.bookingSubs}>
                <div className={styles.bookingHours}>
                  <div className={styles.bookingHoursContent}>
                    <p className={styles.bookingHoursTitle}>Opening Hours</p>
                    <div className={styles.bookingHoursGroup}>
                      <div className={`${styles.bookingHoursItem}`}>
                        <div className={styles.bookingHoursItemName}>Mon</div>
                        <div className={styles.bookingHoursItemValue}>12.00 - 16.00</div>
                      </div>
                      <div className={`${styles.bookingHoursItem}`}>
                        <div className={styles.bookingHoursItemName}>Tue</div>
                        <div className={styles.bookingHoursItemValue}>12.00 - 16.00</div>
                      </div>
                      <div className={`${styles.bookingHoursItem}`}>
                        <div className={styles.bookingHoursItemName}>Wed</div>
                        <div className={styles.bookingHoursItemValue}>12.00 - 16.00</div>
                      </div>
                      <div className={`${styles.bookingHoursItem}`}>
                        <div className={styles.bookingHoursItemName}>Thu</div>
                        <div className={styles.bookingHoursItemValue}>12.00 - 16.00</div>
                      </div>
                      <div className={`${styles.bookingHoursItem}`}>
                        <div className={styles.bookingHoursItemName}>Fri</div>
                        <div className={styles.bookingHoursItemValue}>12.00 - 16.00</div>
                      </div>
                      <div className={`${styles.bookingHoursItem} ${styles.offDay}`}>
                        <div className={styles.bookingHoursItemName}>Sat</div>
                        <div className={styles.bookingHoursItemValue}>Closed</div>
                      </div>
                      <div className={`${styles.bookingHoursItem} ${styles.offDay}`}>
                        <div className={styles.bookingHoursItemName}>Sun</div>
                        <div className={styles.bookingHoursItemValue}>Closed</div>
                      </div>
                    </div>
                    <div className={styles.divider}></div>
                    <Button href="#" variant="primary" className={`${styles.bookingHoursSubmit} ${styles.disabled}`}>Book Now</Button>
                  </div>
                </div>
              </div>
            </div>
            {/* -- End Of : Section Content  -- */}
          </Col>
        </Row>
      </Container>
    </section>
    {/* -- End Of : Section Main  -- */}
    </InnerLayout>
  )
}

export default Page