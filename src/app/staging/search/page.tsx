'use client'

import React, { useState } from "react"
import InnerLayout from '../components/layout'
import { Button, Container, Row, Col, Form, InputGroup } from 'react-bootstrap'
import Image from 'next/image'
import Link from 'next/link'

import styles from './page.module.scss'
import iconRows from '@/assets/images/icons/icon-rows.svg'
import iconArrowRight from '@/assets/images/icons/icon-arrow-right.svg'
import iconFilter from '@/assets/images/icons/icon-filter.svg'
import iconMapTrifold from '@/assets/images/icons/MapTrifold.svg'
import iconStar from '@/assets/images/icons/icon-star.svg'
import iconMapPin from '@/assets/images/icons/icon-map-pin-v2.svg'
import salonOne from '@/assets/images/illustration/salon-1.png'
import salonFour from '@/assets/images/illustration/salon-4.png'
import salonFive from '@/assets/images/illustration/salon-5.png'
import salonSix from '@/assets/images/illustration/salon-6.png'
import venueOne from '@/assets/images/illustration/venue-1.png'
import venueTwo from '@/assets/images/illustration/venue-2.png'
import venueThird from '@/assets/images/illustration/venue-3.png'

const Page = () => {

  /// State Management
  const [isVisible, setIsVisible] = useState(false);
  const [isMapVisible, setIsMapVisible] = useState(false);
  const [isFilterActive, setisFilterActive] = useState(false);
  const [isLocationVisible, setIsLocationVisible] = useState(false);

  //Handle Form Input Services
  const handleFormFocus = function(){
    setisFilterActive(false);
    setIsVisible(true);
  };
  const handleFormBlur = function(){
    setIsVisible(false);
  };
  
  //Handle Form Input Location
  const handleFormLocationFocus = function(){
    setisFilterActive(false);
    setIsLocationVisible(true);
  };
  const handleFormLocationBlur = function(){
    setIsLocationVisible(false);
  };

  //Handle Toggle Filter Dropdown / pop up class
  const toggleFilterClass = () => {
    setIsLocationVisible(false);
    setIsVisible(false);
    setisFilterActive(!isFilterActive);
  };

  //Handle Form Input Location
  const handleMapShow = function(){
    setIsLocationVisible(false);
    setIsVisible(false);
    setisFilterActive(false);
    setIsMapVisible(true)
  };
  const handleMapHide = function(){
    setIsLocationVisible(false);
    setIsVisible(false);
    setisFilterActive(false);
    setIsMapVisible(false)
  };
  

  return (
    <InnerLayout isAdmin={true} isLoggedIn={false} hideFooter={true}>
      {/* -- Start Of : Section Main  -- */}
      <section className={styles.main}>
        <Container className={styles.mainContainer}>
          <Row className={styles.mainRow}>
            <Col xs={12} className={styles.mainContentCol}>

              {/* -- Start Of : Section Search  -- */}
              <div className={`${styles.search} ${isMapVisible ? styles.mapsView : styles.listView}`}>
                <div className={styles.searchHeader}>
                  <div className={styles.searchFormWrapper}>
                    <form className={styles.searchForm}>
                      <div className={styles.searchTextWrapper}>
                        <svg className={styles.searchTextIcon} width={20} height={20} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M9.0625 15.625C12.6869 15.625 15.625 12.6869 15.625 9.0625C15.625 5.43813 12.6869 2.5 9.0625 2.5C5.43813 2.5 2.5 5.43813 2.5 9.0625C2.5 12.6869 5.43813 15.625 9.0625 15.625Z" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M13.7031 13.7031L17.5 17.5" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <input onFocus={handleFormFocus} onBlur={handleFormBlur} className={styles.searchFormText} type="text" name="place" id="place" placeholder='What are you looking for?' autoComplete="off" />
                      </div>
                      <span></span>
                      <div className={styles.searchLocationWrapper}>
                        <div className={styles.searchLocationInputWrap}>
                          <svg className={styles.searchLocationIcon} width={20} height={20} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M10 10.625C11.3807 10.625 12.5 9.50571 12.5 8.125C12.5 6.74429 11.3807 5.625 10 5.625C8.61929 5.625 7.5 6.74429 7.5 8.125C7.5 9.50571 8.61929 10.625 10 10.625Z" stroke="#66C1EE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M16.25 8.125C16.25 13.75 10 18.125 10 18.125C10 18.125 3.75 13.75 3.75 8.125C3.75 6.4674 4.40848 4.87769 5.58058 3.70558C6.75269 2.53348 8.3424 1.875 10 1.875C11.6576 1.875 13.2473 2.53348 14.4194 3.70558C15.5915 4.87769 16.25 6.4674 16.25 8.125V8.125Z" stroke="#66C1EE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          <input onFocus={handleFormLocationFocus} onBlur={handleFormLocationBlur} className={styles.searchLocationText} type="text" name="place" id="place" placeholder='Location' autoComplete="off" />
                          <svg className={styles.searchLocationIconArrow} width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M9.75 4.5L6 8.25L2.25 4.5" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                          </svg>
                        </div>
                      </div>
                    </form>
                    <div className={`${styles.searchFormDropdownServices} ${isVisible ? styles.active : styles.hidden}`}>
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
                          <Link href="#" className={styles.venueItems}>
                            <Image className={styles.venueItemsImages} src={venueOne} priority={false} placeholder='empty' alt='' width={42} height={42}/>           
                            <div className={styles.venueItemsContent}>
                              <p className={styles.venueNames}>Kay Dream venue</p>
                              <p className={styles.venueLoct}>1-2, Brownroyd Park, 3 Duncombe St</p>
                            </div>
                          </Link>
                          <Link href="#" className={styles.venueItems}>
                            <Image className={styles.venueItemsImages} src={venueTwo} priority={false} placeholder='empty' alt='' width={42} height={42}/>           
                            <div className={styles.venueItemsContent}>
                              <p className={styles.venueNames}>Tennisha’s Beauty</p>
                              <p className={styles.venueLoct}>Greyhound Dr, Bradford BD7 1NQ</p>
                            </div>
                          </Link>
                          <Link href="#" className={styles.venueItems}>
                            <Image className={styles.venueItemsImages} src={venueThird} priority={false} placeholder='empty' alt='' width={42} height={42}/>           
                            <div className={styles.venueItemsContent}>
                              <p className={styles.venueNames}>The Glam Room</p>
                              <p className={styles.venueLoct}>Washington St, Bradford BD8 9QW</p>
                            </div>
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div className={`${styles.searchFormDropdownLocation} ${isLocationVisible ? styles.active : styles.hidden}`}>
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
                  <div className={styles.searchUtilities}>
                    <div className={styles.searchResult}>
                      <h4>23 Results</h4>
                      <p>for hair in Manchester</p>
                    </div>
                    <div className={styles.searchUtilitiesWrapper}>
                      <Link href="#" onClick={handleMapHide} className={`${styles.searchUtilitiesButton} ${styles.searchUtilitiesList} ${isMapVisible ? "d-flex" : "d-none"}`}>
                        <Image className={styles.searchUtilitiesIcon} src={iconRows} priority={false} placeholder='empty' alt='Icon' width={24} height={24}/>  
                        List
                      </Link>
                      <Link href="#" onClick={handleMapShow} className={`${styles.searchUtilitiesButton} ${styles.searchUtilitiesList} ${isMapVisible ? "d-none" : "d-flex"}`}>
                        <Image className={styles.searchUtilitiesIcon} src={iconMapTrifold} priority={false} placeholder='empty' alt='Icon' width={24} height={24}/>  
                        Maps
                      </Link>
                      <Link href="#" onClick={toggleFilterClass} className={`${styles.searchUtilitiesButton} ${styles.searchUtilitiesFilter}`}>
                        <Image className={styles.searchUtilitiesIcon} src={iconFilter} priority={false} placeholder='empty' alt='Icon' width={24} height={24}/>  
                        Filter
                      </Link>
                      <div className={`${styles.dropdownFilter} ${isFilterActive ? styles.active : styles.hidden}`}>
                        <form className={styles.dropdownFilterForm}>
                          <div className={styles.filterHeader}>
                            <h4>Filter</h4>
                            <Link href="#" className={styles.filterClearAll}>
                              Clear Filter
                            </Link>
                          </div>
                          <div className={styles.filterContent}>
                            <div className={styles.filterContentSort}>
                              <p className={styles.filterContentTitle}>Sort By</p>
                              <div className={styles.filterSortRadio}>
                                <input type="radio" id="recomended" name="sortBy" value="recomended" className={styles.filterSortRadioInput} checked/><label htmlFor="recomended" className={styles.filterSortRadioLabel}>Recommend</label>
                              </div>
                              <div className={styles.filterSortRadio}>
                                <input type="radio" id="topRate" name="sortBy" value="topRate" className={styles.filterSortRadioInput}/><label htmlFor="topRate" className={styles.filterSortRadioLabel}>Top Rate</label>
                              </div>
                              <div className={styles.filterSortRadio}>
                                <input type="radio" id="HighestPrice" name="sortBy" value="HighestPrice" className={styles.filterSortRadioInput}/><label htmlFor="HighestPrice" className={styles.filterSortRadioLabel}>Highest Price</label>
                              </div>
                              <div className={styles.filterSortRadio}>
                                <input type="radio" id="LowestPrice" name="sortBy" value="LowestPrice" className={styles.filterSortRadioInput}/><label htmlFor="LowestPrice" className={styles.filterSortRadioLabel}>Lowest Price</label>
                              </div>
                              <div className={styles.filterSortRadio}>
                                <input type="radio" id="Newest" name="sortBy" value="Newest" className={styles.filterSortRadioInput}/><label htmlFor="Newest" className={styles.filterSortRadioLabel}>Newest</label>
                              </div>
                            </div>
                            <span className={styles.divider}></span>
                            <div className={styles.filterContentPrice}>
                              <p className={styles.filterContentTitle}>Price</p>
                              <div className={styles.filterPrice}>
                                <div className={styles.filterPriceItem}>
                                  <Form.Label className={styles.filterPriceLabel} htmlFor="minimumPrice">Min Price</Form.Label>
                                  <InputGroup className={`${styles.filterPriceInput} ${styles.filterPriceInputMinimum}`}>
                                    <InputGroup.Text>£</InputGroup.Text>
                                    <Form.Control id="minimumPrice" type="number" min="0" placeholder="0" aria-label="Amount (to the nearest pound sterling)" />
                                  </InputGroup>
                                </div>
                                <div className={styles.filterPriceItem}>
                                  <Form.Label className={styles.filterPriceLabel} htmlFor="maximumPrice">Max Price</Form.Label>
                                  <InputGroup className={`${styles.filterPriceInput} ${styles.filterPriceInputMaximum}`}>
                                    <InputGroup.Text>£</InputGroup.Text>
                                    <Form.Control id="maximumPrice" type="number" min="0" placeholder="0" aria-label="Amount (to the nearest pound sterling)" />
                                  </InputGroup>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className={styles.filterFooter}>
                            <Button variant="dark" className={styles.buttonDark}>Apply</Button>
                          </div>
                        </form>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={`${styles.searchMain} ${isMapVisible ? styles.mapsView : styles.listView}`}>
                  <Link href="#" className={styles.searchItem}>
                      <Image className={styles.searchItemThumbnails} src={salonFive} priority={true} alt='' width={150} height={150}/> 
                      <div className={styles.searchItemWrapper}>      
                        <div className={styles.searchItemContent}>
                          <h4>Nihala Beauty Salon</h4>
                          <p>16 Newgate Street, United Kingdom</p>
                        </div>       
                        <div className={styles.searchItemRatingLocation}>
                          <div className={styles.searchItemRating}>
                            <Image src={iconStar} priority={true} placeholder='empty' alt='' width={24} height={24}/>                   
                            <p>5.0</p>          
                          </div>
                          <span></span> 
                          <div className={styles.searchItemLocation}>
                            <Image src={iconMapPin} priority={true} placeholder='empty' alt='' width={24} height={24}/>              
                            <p>2.5 miles</p>                            
                          </div>
                        </div>     
                        <Link href="#" className={styles.searchItemLinks}>  
                          View Details
                          <svg width={20} height={20} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path className={styles.searchItemPathIcon} d="M3.125 10H16.875" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            <path className={styles.searchItemPathIcon} d="M11.25 4.375L16.875 10L11.25 15.625" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </Link>
                      </div>        
                  </Link>
                  <Link href="#" className={styles.searchItem}>
                    <Image className={styles.searchItemThumbnails} src={salonOne} priority={true} alt='' width={150} height={150}/>   
                    <div className={styles.searchItemWrapper}>     
                      <div className={styles.searchItemContent}>
                        <h4>Buzzy Salon</h4>
                        <p>16 Newgate Street, United Kingdom</p>
                      </div>       
                      <div className={styles.searchItemRatingLocation}>
                        <div className={styles.searchItemRating}>
                          <Image src={iconStar} priority={true} placeholder='empty' alt='' width={24} height={24}/>                   
                          <p>5.0</p>          
                        </div>
                        <span></span> 
                        <div className={styles.searchItemLocation}>
                          <Image src={iconMapPin} priority={true} placeholder='empty' alt='' width={24} height={24}/>              
                          <p>2.5 miles</p>                            
                        </div>
                      </div>         
                      <Link href="#" className={styles.searchItemLinks}>  
                        View Details
                        <svg width={20} height={20} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path className={styles.searchItemPathIcon} d="M3.125 10H16.875" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path className={styles.searchItemPathIcon} d="M11.25 4.375L16.875 10L11.25 15.625" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </Link>
                    </div>       
                  </Link>
                  <Link href="#" className={styles.searchItem}>
                    <Image className={styles.searchItemThumbnails} src={salonSix} priority={true} alt='' width={150} height={150}/>       
                    <div className={styles.searchItemWrapper}>     
                      <div className={styles.searchItemContent}>
                        <h4>Nails Art NYC</h4>
                        <p>16 Newgate Street, United Kingdom</p>
                      </div>       
                      <div className={styles.searchItemRatingLocation}>
                        <div className={styles.searchItemRating}>
                          <Image src={iconStar} priority={true} placeholder='empty' alt='' width={24} height={24}/>                   
                          <p>5.0</p>          
                        </div>
                        <span></span> 
                        <div className={styles.searchItemLocation}>
                          <Image src={iconMapPin} priority={true} placeholder='empty' alt='' width={24} height={24}/>              
                          <p>2.5 miles</p>                            
                        </div>
                      </div>      
                      <Link href="#" className={styles.searchItemLinks}>  
                        View Details
                        <svg width={20} height={20} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path className={styles.searchItemPathIcon} d="M3.125 10H16.875" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path className={styles.searchItemPathIcon} d="M11.25 4.375L16.875 10L11.25 15.625" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </Link>
                    </div>      
                  </Link>
                  <Link href="#" className={styles.searchItem}>
                    <Image className={styles.searchItemThumbnails} src={salonFour} priority={true} alt='' width={150} height={150}/>       
                    <div className={styles.searchItemWrapper}>     
                      <div className={styles.searchItemContent}>
                        <h4>Gergous SPA</h4>
                        <p>16 Newgate Street, United Kingdom</p>
                      </div>       
                      <div className={styles.searchItemRatingLocation}>
                        <div className={styles.searchItemRating}>
                          <Image src={iconStar} priority={true} placeholder='empty' alt='' width={24} height={24}/>                   
                          <p>5.0</p>          
                        </div>
                        <span></span> 
                        <div className={styles.searchItemLocation}>
                          <Image src={iconMapPin} priority={true} placeholder='empty' alt='' width={24} height={24}/>              
                          <p>2.5 miles</p>                            
                        </div>
                      </div>      
                      <Link href="#" className={styles.searchItemLinks}>  
                        View Details
                        <svg width={20} height={20} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path className={styles.searchItemPathIcon} d="M3.125 10H16.875" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path className={styles.searchItemPathIcon} d="M11.25 4.375L16.875 10L11.25 15.625" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </Link>
                    </div>      
                  </Link>
                  <Link href="#" className={styles.searchItem}>
                      <Image className={styles.searchItemThumbnails} src={salonFive} priority={true} alt='' width={150} height={150}/> 
                      <div className={styles.searchItemWrapper}>      
                        <div className={styles.searchItemContent}>
                          <h4>Nihala Beauty Salon</h4>
                          <p>16 Newgate Street, United Kingdom</p>
                        </div>       
                        <div className={styles.searchItemRatingLocation}>
                          <div className={styles.searchItemRating}>
                            <Image src={iconStar} priority={true} placeholder='empty' alt='' width={24} height={24}/>                   
                            <p>5.0</p>          
                          </div>
                          <span></span> 
                          <div className={styles.searchItemLocation}>
                            <Image src={iconMapPin} priority={true} placeholder='empty' alt='' width={24} height={24}/>              
                            <p>2.5 miles</p>                            
                          </div>
                        </div>     
                        <Link href="#" className={styles.searchItemLinks}>  
                          View Details
                          <svg width={20} height={20} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path className={styles.searchItemPathIcon} d="M3.125 10H16.875" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            <path className={styles.searchItemPathIcon} d="M11.25 4.375L16.875 10L11.25 15.625" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </Link>
                      </div>        
                  </Link>
                  <Link href="#" className={styles.searchItem}>
                    <Image className={styles.searchItemThumbnails} src={salonOne} priority={true} alt='' width={150} height={150}/>   
                    <div className={styles.searchItemWrapper}>     
                      <div className={styles.searchItemContent}>
                        <h4>Buzzy Salon</h4>
                        <p>16 Newgate Street, United Kingdom</p>
                      </div>       
                      <div className={styles.searchItemRatingLocation}>
                        <div className={styles.searchItemRating}>
                          <Image src={iconStar} priority={true} placeholder='empty' alt='' width={24} height={24}/>                   
                          <p>5.0</p>          
                        </div>
                        <span></span> 
                        <div className={styles.searchItemLocation}>
                          <Image src={iconMapPin} priority={true} placeholder='empty' alt='' width={24} height={24}/>              
                          <p>2.5 miles</p>                            
                        </div>
                      </div>         
                      <Link href="#" className={styles.searchItemLinks}>  
                        View Details
                        <svg width={20} height={20} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path className={styles.searchItemPathIcon} d="M3.125 10H16.875" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path className={styles.searchItemPathIcon} d="M11.25 4.375L16.875 10L11.25 15.625" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </Link>
                    </div>       
                  </Link>
                  <Link href="#" className={styles.searchItem}>
                    <Image className={styles.searchItemThumbnails} src={salonSix} priority={true} alt='' width={150} height={150}/>       
                    <div className={styles.searchItemWrapper}>     
                      <div className={styles.searchItemContent}>
                        <h4>Nails Art NYC</h4>
                        <p>16 Newgate Street, United Kingdom</p>
                      </div>       
                      <div className={styles.searchItemRatingLocation}>
                        <div className={styles.searchItemRating}>
                          <Image src={iconStar} priority={true} placeholder='empty' alt='' width={24} height={24}/>                   
                          <p>5.0</p>          
                        </div>
                        <span></span> 
                        <div className={styles.searchItemLocation}>
                          <Image src={iconMapPin} priority={true} placeholder='empty' alt='' width={24} height={24}/>              
                          <p>2.5 miles</p>                            
                        </div>
                      </div>      
                      <Link href="#" className={styles.searchItemLinks}>  
                        View Details
                        <svg width={20} height={20} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path className={styles.searchItemPathIcon} d="M3.125 10H16.875" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path className={styles.searchItemPathIcon} d="M11.25 4.375L16.875 10L11.25 15.625" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </Link>
                    </div>      
                  </Link>
                  <Link href="#" className={styles.searchItem}>
                    <Image className={styles.searchItemThumbnails} src={salonFour} priority={true} alt='' width={150} height={150}/>       
                    <div className={styles.searchItemWrapper}>     
                      <div className={styles.searchItemContent}>
                        <h4>Gergous SPA</h4>
                        <p>16 Newgate Street, United Kingdom</p>
                      </div>       
                      <div className={styles.searchItemRatingLocation}>
                        <div className={styles.searchItemRating}>
                          <Image src={iconStar} priority={true} placeholder='empty' alt='' width={24} height={24}/>                   
                          <p>5.0</p>          
                        </div>
                        <span></span> 
                        <div className={styles.searchItemLocation}>
                          <Image src={iconMapPin} priority={true} placeholder='empty' alt='' width={24} height={24}/>              
                          <p>2.5 miles</p>                            
                        </div>
                      </div>      
                      <Link href="#" className={styles.searchItemLinks}>  
                        View Details
                        <svg width={20} height={20} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path className={styles.searchItemPathIcon} d="M3.125 10H16.875" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path className={styles.searchItemPathIcon} d="M11.25 4.375L16.875 10L11.25 15.625" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </Link>
                    </div>      
                  </Link>
                </div>
              </div>
              {/* -- End Of : Section Search  -- */}
            </Col>
          </Row>
        </Container>
        
        {/* -- Start Of : Section Maps  -- */}
        <div className={`${styles.maps} ${isMapVisible ? styles.active : styles.hidden}`}>
          <iframe className={styles.mapsIframe} src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d151986.85005373548!2d-2.3882685722106!3d53.47213208276878!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487a4d4c5226f5db%3A0xd9be143804fe6baa!2sManchester%2C%20UK!5e0!3m2!1sen!2ssg!4v1688143129240!5m2!1sen!2ssg" width={600} height={870} style={{border: 0}} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
        {/* -- End Of : Section Maps  -- */}

      </section>
      {/* -- End Of : Section Main  -- */}
    </InnerLayout>
  )
}

export default Page