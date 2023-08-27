'use client'
import React, { useEffect, useState } from "react"
import InnerLayout from '../components/layout'
import { Button, Container, Row, Col, Form } from 'react-bootstrap'
import Image from 'next/image'
import Link from 'next/link'

import Slider, { Settings } from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import styles from './page.module.scss'
import titlePattern from '@/assets/images/pattern/homepage-hero-pattern-4.png'
import heroPattern from '@/assets/images/pattern/homepage-hero-pattern-big.png'
import heroIllustration from '@/assets/images/illustration/homepage-hero-illustration.png'
import IconMore from '@/assets/images/icons/icon-more.svg'
import IconStar from '@/assets/images/icons/icon-star.svg'
import IconStar16 from '@/assets/images/icons/icon-star-16.svg'
import IconMapPin16 from '@/assets/images/icons/icon-map-pin-v2-16.svg'
import IconMapPin from '@/assets/images/icons/icon-map-pin-v2.svg'
import salonOne from '@/assets/images/illustration/salon-1.png'
import salonTwo from '@/assets/images/illustration/salon-2.png'
import salonThree from '@/assets/images/illustration/salon-3.png'
import salonFour from '@/assets/images/illustration/salon-4.png'
import venueOne from '@/assets/images/illustration/venue-1.png'
import venueTwo from '@/assets/images/illustration/venue-2.png'
import venueThird from '@/assets/images/illustration/venue-3.png'
import { Metadata } from "next"
import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { callAPI } from "@/lib/axiosHelper"
import useFetch from "@/hooks/useFetch"

function NextArrow(props: {
  className?: string
  onClick?: () => void
}) {
  const { className, onClick } = props;
  return (
    <div className={`${className} ${styles.slickArrow} ${styles.slickNext}`} onClick={onClick}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9 4.5L16.5 12L9 19.5" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
      </svg>
    </div>
  );
}

function PrevArrow(props: {
  className?: string
  onClick?: () => void
}) {
  const { className, onClick } = props;
  return (
    <div className={`${className} ${styles.slickArrow} ${styles.slickPrev}`} onClick={onClick}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M15 19.5L7.5 12L15 4.5" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
      </svg>
    </div>
  );
}

export const metadata: Metadata = {
  title: '...',
  description: '...',
}

const Page = () => {
  const router = useRouter()
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>('')

  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [isLocationVisible, setIsLocationVisible] = useState<boolean>(false);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [location, setLocation] = useState<any>();
  const [popularNearYou, setPopularNearYou] = useState<any>();
  const [topRated, setTopRated] = useState<any>();
  const [recentlyViewed, setRecentlyViewed] = useState<any>([]);
  const [recentlyViewedStorage, setRecentlyViewedStorage] = useState<any>([]);

  const { data: session, status } = useSession()
  useEffect(() => {
    if (status === 'authenticated') setIsLoggedIn(true)
    // else router.replace('/signin')
  }, [session])

  useEffect(() => {
    if ('geolocation' in navigator) {
      // Retrieve latitude & longitude coordinates from `navigator.geolocation` Web API
      navigator.geolocation.getCurrentPosition(({ coords }) => {
        const { latitude, longitude } = coords;
        setLocation({ latitude, longitude });
      })
    }

    saveRecentlyViewed()
  }, [])

  const { ok: categoriesOk, loading: isCategoriesLoading, data: categories } = useFetch('/homepage/list-categories', 'GET')

  useEffect(() => {
    location && retrievePopularNearYou(location)
    location && retrieveTopRated(location)

  }, [location])

  useEffect(() => {
    (location && recentlyViewedStorage.length > 0) && retrieveRecentlyViewed(location, recentlyViewedStorage)

  }, [recentlyViewedStorage, location])

  const retrievePopularNearYou = async (loc: any) => {
    const payload = {
      lat: loc.latitude,
      lng: loc.longitude,
      limit: 8,
    }

    const { status, data: result, ok, error } = await callAPI('/homepage/popular-near-you', 'POST', payload)

    result && setPopularNearYou(result)

    console.log(result, "resultPopular");
  }

  const retrieveTopRated = async (loc: any) => {
    const payload = {
      lat: loc.latitude,
      lng: loc.longitude,
      limit: 6,
    }

    const { status, data: result, ok, error } = await callAPI('/homepage/top-rated', 'POST', payload)

    result && setTopRated(result)

    console.log(result, "resultTopRated");
  }

  const retrieveRecentlyViewed = async (loc: any, rec: any) => {
    const payload = {
      lat: loc.latitude,
      lng: loc.longitude,
      id_partner: rec,
    }

    const { status, data: result, ok, error } = await callAPI('/homepage/recently-viewed', 'POST', payload)

    result && setRecentlyViewed(result)

    console.log(result, "resultRecentlyViewed");
  }

  const saveRecentlyViewed = (newViewed: number = 0) => {
    const storageRecentlyViewed = localStorage.getItem('recentlyViewed')
    if (storageRecentlyViewed == 'undefined') localStorage.removeItem('recentlyViewed')
    storageRecentlyViewed && setRecentlyViewedStorage(JSON.parse(storageRecentlyViewed))
    console.log(storageRecentlyViewed, "storageRecentlyViewed")

    if (newViewed !== 0) {
      if (!storageRecentlyViewed) {
        let arrayStorageRecent = [newViewed];
        localStorage.setItem('recentlyViewed', JSON.stringify(arrayStorageRecent))
        setRecentlyViewedStorage(arrayStorageRecent)
      } else {
        let arrayStorageRecent = JSON.parse(storageRecentlyViewed);
        const indexRecentViewed = arrayStorageRecent.indexOf(newViewed)
        indexRecentViewed != -1 && arrayStorageRecent.splice(newViewed, 1)
        arrayStorageRecent = [newViewed].concat(arrayStorageRecent)
        localStorage.setItem('recentlyViewed', JSON.stringify(arrayStorageRecent))
        setRecentlyViewedStorage(arrayStorageRecent)
      }
    }
  }

  const handleFormFocus = function () {
    setIsVisible(true);
  };
  const handleFormBlur = function () {
    setIsVisible(false);
  };

  const handleFormLocationFocus = function () {
    setIsLocationVisible(true);
  };
  const handleFormLocationBlur = function () {
    setIsLocationVisible(false);
  };

  const sliderPopular: Settings = {
    arrows: true,
    infinite: true,
    lazyLoad: "ondemand",
    speed: 500,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    slidesToShow: 4,
    slidesToScroll: 4,
    adaptiveHeight: true,
    responsive: [
      {
        breakpoint: 1440,
        settings: {
          arrows: true,
          infinite: true,
          slidesToShow: 4,
          slidesToScroll: 4,
          variableWidth: true
        }
      }
    ]
  };
  const sliderTopRated: Settings = {
    arrows: true,
    infinite: true,
    lazyLoad: "ondemand",
    speed: 500,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    slidesToShow: 3,
    slidesToScroll: 3,
    adaptiveHeight: true,
    responsive: [
      {
        breakpoint: 1440,
        settings: {
          arrows: true,
          infinite: true,
          slidesToShow: 3,
          slidesToScroll: 3,
          variableWidth: true
        }
      }
    ]
  };
  return (
    <InnerLayout isAdmin={false} isLoggedIn={isLoggedIn}>
      {/* -- Start Of : Section Hero  -- */}
      <section className={styles.hero}>
        <div className={styles.heroBackground}>
        </div>
        <div className={styles.heroPattern}>
          <Image className={styles.heroPatternSrc} src={heroPattern} priority={false} placeholder='empty' alt='' width={714.78} height={529} />
        </div>
        <div className={styles.heroIllustration}>
          <Image className={styles.heroIllustrationSrc} src={heroIllustration} priority={false} placeholder='empty' alt='Hero Illustration' width={548.61} height={623.42} />
        </div>
        <Container className={styles.heroContainer}>
          <Row className={styles.heroRow}>
            <Col xs={12} className={styles.heroContentCol}>
              <h1 className={styles.heroTitle}>The Complete <span>booking solution</span>
                <Image className={styles.heroTitlePattern} src={titlePattern} priority={false} placeholder='empty' alt='' width={488} height={14.97} />
              </h1>
              <p className={styles.heroDesc}>Find and book appointments for beauty, wellness & fitness services.</p>
              <div className={styles.heroFormWrapper}>
                <form className={styles.heroForm}>
                  <div className={styles.heroTextWrapper}>
                    <svg className={styles.heroTextIcon} width={20} height={20} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M9.0625 15.625C12.6869 15.625 15.625 12.6869 15.625 9.0625C15.625 5.43813 12.6869 2.5 9.0625 2.5C5.43813 2.5 2.5 5.43813 2.5 9.0625C2.5 12.6869 5.43813 15.625 9.0625 15.625Z" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M13.7031 13.7031L17.5 17.5" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <input onFocus={handleFormFocus} onBlur={handleFormBlur} className={styles.heroFormText} type="text" name="place" id="place" placeholder='What are you looking for?' autoComplete="off" />
                  </div>
                  <span></span>
                  <div className={styles.heroLocationWrapper}>
                    <div className={styles.heroLocationInputWrap}>
                      <svg className={styles.heroLocationIcon} width={20} height={20} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10 10.625C11.3807 10.625 12.5 9.50571 12.5 8.125C12.5 6.74429 11.3807 5.625 10 5.625C8.61929 5.625 7.5 6.74429 7.5 8.125C7.5 9.50571 8.61929 10.625 10 10.625Z" stroke="#66C1EE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M16.25 8.125C16.25 13.75 10 18.125 10 18.125C10 18.125 3.75 13.75 3.75 8.125C3.75 6.4674 4.40848 4.87769 5.58058 3.70558C6.75269 2.53348 8.3424 1.875 10 1.875C11.6576 1.875 13.2473 2.53348 14.4194 3.70558C15.5915 4.87769 16.25 6.4674 16.25 8.125V8.125Z" stroke="#66C1EE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <input onFocus={handleFormLocationFocus} onBlur={handleFormLocationBlur} className={styles.heroLocationText} type="text" name="place" id="place" placeholder='Location' autoComplete="off" />
                      <svg className={styles.heroLocationIconArrow} width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9.75 4.5L6 8.25L2.25 4.5" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                      </svg>
                    </div>
                  </div>
                </form>
                <div className={`${styles.heroFormDropdownServices} ${isVisible ? styles.active : styles.hidden}`}>
                  <div className={styles.inputTextDropdownAutoComplete}>
                    <p className={styles.autoCompleteTitle}>Services</p>
                    <div className={styles.autoCompleteGroups}>
                      <div className={styles.autoCompleteItems}>
                        <svg className={styles.formDropdownIcon} width={20} height={20} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M9.0625 15.625C12.6869 15.625 15.625 12.6869 15.625 9.0625C15.625 5.43813 12.6869 2.5 9.0625 2.5C5.43813 2.5 2.5 5.43813 2.5 9.0625C2.5 12.6869 5.43813 15.625 9.0625 15.625Z" stroke="#959EAE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M13.7031 13.7031L17.5 17.5" stroke="#959EAE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <p className={styles.autoCompleteItemsName}><span className={styles.bold}>Hair</span> Transplants</p>
                      </div>
                      <div className={styles.autoCompleteItems}>
                        <svg className={styles.formDropdownIcon} width={20} height={20} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M9.0625 15.625C12.6869 15.625 15.625 12.6869 15.625 9.0625C15.625 5.43813 12.6869 2.5 9.0625 2.5C5.43813 2.5 2.5 5.43813 2.5 9.0625C2.5 12.6869 5.43813 15.625 9.0625 15.625Z" stroke="#959EAE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M13.7031 13.7031L17.5 17.5" stroke="#959EAE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <p className={styles.autoCompleteItemsName}><span className={styles.bold}>Hair</span> Treatment</p>
                      </div>
                      <div className={styles.autoCompleteItems}>
                        <svg className={styles.formDropdownIcon} width={20} height={20} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M9.0625 15.625C12.6869 15.625 15.625 12.6869 15.625 9.0625C15.625 5.43813 12.6869 2.5 9.0625 2.5C5.43813 2.5 2.5 5.43813 2.5 9.0625C2.5 12.6869 5.43813 15.625 9.0625 15.625Z" stroke="#959EAE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M13.7031 13.7031L17.5 17.5" stroke="#959EAE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <p className={styles.autoCompleteItemsName}><span className={styles.bold}>Hair</span> Removal</p>
                      </div>
                      <div className={styles.autoCompleteItems}>
                        <svg className={styles.formDropdownIcon} width={20} height={20} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M9.0625 15.625C12.6869 15.625 15.625 12.6869 15.625 9.0625C15.625 5.43813 12.6869 2.5 9.0625 2.5C5.43813 2.5 2.5 5.43813 2.5 9.0625C2.5 12.6869 5.43813 15.625 9.0625 15.625Z" stroke="#959EAE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M13.7031 13.7031L17.5 17.5" stroke="#959EAE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <p className={styles.autoCompleteItemsName}><span className={styles.bold}>Hair</span> Salon</p>
                      </div>
                    </div>
                  </div>
                  <div className={styles.dropdownDivider}></div>
                  <div className={styles.inputTextDropdownVenue}>
                    <p className={styles.venueTitle}>Venue</p>
                    <div className={styles.venueGroups}>
                      <Link href="/staging/salon/nihala_beauty_salon" className={styles.venueItems}>
                        <Image className={styles.venueItemsImages} src={venueOne} priority={false} placeholder='empty' alt='' width={42} height={42} />
                        <div className={styles.venueItemsContent}>
                          <p className={styles.venueNames}>Kay Dream venue</p>
                          <p className={styles.venueLoct}>1-2, Brownroyd Park, 3 Duncombe St</p>
                        </div>
                      </Link>
                      <Link href="/staging/salon/nihala_beauty_salon" className={styles.venueItems}>
                        <Image className={styles.venueItemsImages} src={venueTwo} priority={false} placeholder='empty' alt='' width={42} height={42} />
                        <div className={styles.venueItemsContent}>
                          <p className={styles.venueNames}>Tennisha’s Beauty</p>
                          <p className={styles.venueLoct}>Greyhound Dr, Bradford BD7 1NQ</p>
                        </div>
                      </Link>
                      <Link href="/staging/salon/nihala_beauty_salon" className={styles.venueItems}>
                        <Image className={styles.venueItemsImages} src={venueThird} priority={false} placeholder='empty' alt='' width={42} height={42} />
                        <div className={styles.venueItemsContent}>
                          <p className={styles.venueNames}>The Glam Room</p>
                          <p className={styles.venueLoct}>Washington St, Bradford BD8 9QW</p>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className={`${styles.heroFormDropdownLocation} ${isLocationVisible ? styles.active : styles.hidden}`}>
                  <div className={styles.inputTextDropdownAutoComplete}>
                    <p className={styles.autoCompleteTitle}>Location</p>
                    <div className={styles.autoCompleteGroups}>
                      <div className={styles.autoCompleteItems}>
                        <svg className={styles.formDropdownIcon} width={20} height={20} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M9.0625 15.625C12.6869 15.625 15.625 12.6869 15.625 9.0625C15.625 5.43813 12.6869 2.5 9.0625 2.5C5.43813 2.5 2.5 5.43813 2.5 9.0625C2.5 12.6869 5.43813 15.625 9.0625 15.625Z" stroke="#959EAE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M13.7031 13.7031L17.5 17.5" stroke="#959EAE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <p className={styles.autoCompleteItemsName}><span className={styles.bold}>Manchester,</span> UK</p>
                      </div>
                    </div>
                  </div>
                  <div className={styles.dropdownDivider}></div>
                  <div className={styles.dropdownRecentSearch}>
                    <p className={styles.dropdownRecentSearchTitle}>Recent Search</p>
                    <div className={styles.dropdownRecentSearchGroups}>
                      <div className={styles.dropdownRecentSearchItems}>
                        <svg className={styles.formDropdownIcon} width={20} height={20} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M9.0625 15.625C12.6869 15.625 15.625 12.6869 15.625 9.0625C15.625 5.43813 12.6869 2.5 9.0625 2.5C5.43813 2.5 2.5 5.43813 2.5 9.0625C2.5 12.6869 5.43813 15.625 9.0625 15.625Z" stroke="#959EAE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M13.7031 13.7031L17.5 17.5" stroke="#959EAE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <p className={styles.dropdownRecentSearchName}>United States</p>
                        <Link href="#" className={styles.recentSearchDelete}>
                          <svg width={16} height={16} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12.5 3.5L3.5 12.5" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M12.5 12.5L3.5 3.5" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </Link>
                      </div>
                      <div className={styles.dropdownRecentSearchItems}>
                        <svg className={styles.formDropdownIcon} width={20} height={20} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M9.0625 15.625C12.6869 15.625 15.625 12.6869 15.625 9.0625C15.625 5.43813 12.6869 2.5 9.0625 2.5C5.43813 2.5 2.5 5.43813 2.5 9.0625C2.5 12.6869 5.43813 15.625 9.0625 15.625Z" stroke="#959EAE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M13.7031 13.7031L17.5 17.5" stroke="#959EAE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <p className={styles.dropdownRecentSearchName}>Manchester</p>
                        <Link href="#" className={styles.recentSearchDelete}>
                          <svg width={16} height={16} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12.5 3.5L3.5 12.5" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M12.5 12.5L3.5 3.5" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </Link>
                      </div>
                      <div className={styles.dropdownRecentSearchItems}>
                        <svg className={styles.formDropdownIcon} width={20} height={20} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M9.0625 15.625C12.6869 15.625 15.625 12.6869 15.625 9.0625C15.625 5.43813 12.6869 2.5 9.0625 2.5C5.43813 2.5 2.5 5.43813 2.5 9.0625C2.5 12.6869 5.43813 15.625 9.0625 15.625Z" stroke="#959EAE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M13.7031 13.7031L17.5 17.5" stroke="#959EAE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <p className={styles.dropdownRecentSearchName}>Bellingham</p>
                        <Link href="#" className={styles.recentSearchDelete}>
                          <svg width={16} height={16} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12.5 3.5L3.5 12.5" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M12.5 12.5L3.5 3.5" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </Link>
                      </div>
                      <div className={styles.dropdownRecentSearchItems}>
                        <svg className={styles.formDropdownIcon} width={20} height={20} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M9.0625 15.625C12.6869 15.625 15.625 12.6869 15.625 9.0625C15.625 5.43813 12.6869 2.5 9.0625 2.5C5.43813 2.5 2.5 5.43813 2.5 9.0625C2.5 12.6869 5.43813 15.625 9.0625 15.625Z" stroke="#959EAE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M13.7031 13.7031L17.5 17.5" stroke="#959EAE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <p className={styles.dropdownRecentSearchName}>Hackney, London</p>
                        <Link href="#" className={styles.recentSearchDelete}>
                          <svg width={16} height={16} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12.5 3.5L3.5 12.5" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M12.5 12.5L3.5 3.5" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Col>
            <Col xs={12} className={styles.heroFeatureCol}>
              {(categoriesOk && !isCategoriesLoading) && (categories.map((item: any, index: number) => {
                if (index < 8) return (
                  <Link href="#" className={styles.featureItem} key={index}>
                    <div className={styles.featureItemIcon}>
                      <Image className={`svgr-icon ${styles.featureItemIconSrc} ${styles.IconHaircut}`} src={item.icon} alt='' width={100} height={100} />
                    </div>
                    <p>{item.category}</p>
                  </Link>
                )
              }
              ))}

              {categories?.length > 8 && (
                <Link href="#" className={styles.featureItem}>
                  <div className={styles.featureItemIcon}>
                    <IconMore className={`svgr-icon ${styles.featureItemIconSrc} ${styles.IconMore}`} />
                  </div>
                  <p>More</p>
                </Link>
              )}
            </Col>
          </Row>
        </Container>
      </section>
      {/* -- End Of : Section Hero  -- */}

      {/* -- Start Of : Section Popular  -- */}
      <section className={styles.popular}>
        <Container className={styles.popularContainer}>
          <Row className={styles.popularRow}>
            <Col xs={12} className={styles.popularContentCol}>
              <div className={styles.popularHeader}>
                <h3 className={styles.popularTitle}>Popular Near You</h3>
                <Link href="/staging" className={styles.popularViewAll}>View All</Link>
              </div>
              <div className={`${"slickHomepage"} ${styles.popularSlideWrapper}`}>
                <Slider {...sliderPopular}>
                  {popularNearYou && popularNearYou.map((item: any, index: number) => (
                    <Link onClick={() => saveRecentlyViewed(item.id_partner)} href='#!' className={styles.popularSlideItem} key={index}>
                      <Image className={styles.popularSlideItemImg} src={item.profile_icon ?? salonOne} priority={true} alt='' width={256} height={210} />
                      <div className={styles.slideItemContent}>
                        <h4>{item.company_name}</h4>
                        <p>{item.address}</p>
                      </div>
                      <div className={styles.slideItemRatingLocation}>
                        <div className={styles.slideItemRating}>
                          <IconStar className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStar}`} />
                          <p>{item.star_rating}</p>
                        </div>
                        <span></span>
                        <div className={styles.slideItemLocation}>
                          <IconMapPin className={`svgr-icon ${styles.itemIconSrc} ${styles.IconMapPin}`} />
                          <p>{item.distance ? item.distance.toFixed(2) : 0} miles</p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </Slider>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
      {/* -- End Of : Section Popular  -- */}

      {/* -- Start Of : Section Top Rated  -- */}
      <section className={styles.topRated}>
        <Container className={styles.topRatedContainer}>
          <Row className={styles.topRatedRow}>
            <Col xs={12} className={styles.topRatedContentCol}>
              <div className={styles.topRatedHeader}>
                <h3 className={styles.topRatedTitle}>Top Rated</h3>
                <Link href="/staging" className={styles.topRatedViewAll}>View All</Link>
              </div>
              <div className={`${"slickHomepage"} ${styles.topRatedSlideWrapper}`}>
                <Slider {...sliderTopRated}>
                  {popularNearYou && popularNearYou.map((item: any, index: number) => (
                    <Link onClick={() => saveRecentlyViewed(item.id_partner)} href='#!' className={styles.topRatedSlideItem} key={index}>
                      <Image src={item.profile_icon ?? salonOne} priority={true} alt='' width={100} height={100} />
                      <div className={styles.slideItemWrapper}>
                        <div className={styles.slideItemContent}>
                          <h4>{item.company_name}</h4>
                          <p>{item.address}</p>
                        </div>
                        <div className={styles.slideItemRatingLocation}>
                          <div className={styles.slideItemRating}>
                            <IconStar16 className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStar16}`} />
                            <p>{item.star_rating}</p>
                          </div>
                          <span></span>
                          <div className={styles.slideItemLocation}>
                            <IconMapPin16 className={`svgr-icon ${styles.itemIconSrc} ${styles.IconMapPin16}`} />
                            <p>{item.distance ? item.distance.toFixed(2) : 0} miles</p>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </Slider>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
      {/* -- End Of : Section Top Rated  -- */}

      {/* -- Start Of : Section RecentView  -- */}
      <section className={styles.recentView}>
        <Container className={styles.recentViewContainer}>
          <Row className={styles.recentViewRow}>
            <Col xs={12} className={styles.recentViewContentCol}>
              <div className={styles.recentViewHeader}>
                <h3 className={styles.recentViewTitle}>Recently Viewed</h3>
              </div>
              <div className={styles.recentViewWrapper}>
                {recentlyViewed && recentlyViewed.map((item: any, index: number) => {
                  if (index < 4)
                    return (
                      <Link onClick={() => saveRecentlyViewed(item.id_partner)} href='#!' className={styles.recentViewItem} key={index}>
                        <Image className={styles.recentViewItemImg} src={item.profile_icon ?? salonOne} priority={true} alt='' width={256} height={210} />
                        <div className={styles.ItemContent}>
                          <h4>{item.company_name}</h4>
                          <p>{item.address}</p>
                        </div>
                        <div className={styles.ItemRatingLocation}>
                          <div className={styles.ItemRating}>
                            <IconStar className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStar}`} />
                            <p>{item.star_rating}</p>
                          </div>
                          <span></span>
                          <div className={styles.ItemLocation}>
                            <IconMapPin className={`svgr-icon ${styles.itemIconSrc} ${styles.IconMapPin}`} />
                            <p>{item.distance ? item.distance.toFixed(2) : 0} miles</p>
                          </div>
                        </div>
                      </Link>
                    )
                })}
              </div>
            </Col>
          </Row>
        </Container>
      </section>
      {/* -- End Of : Section RecentView  -- */}
    </InnerLayout>
  )
}

export default Page