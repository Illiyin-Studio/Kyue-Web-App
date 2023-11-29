'use client'

import React, { useEffect, useState, useRef, useCallback } from "react"
import InnerLayout from '../components/layout'
import { Button, Container, Row, Col, Form, InputGroup } from 'react-bootstrap'
import Image from 'next/image'
import Link from 'next/link'

import styles from './page.module.scss'
import IconRows from '@/assets/images/icons/icon-rows.svg'
import IconArrowRight from '@/assets/images/icons/icon-arrow-right.svg'
import IconFilter from '@/assets/images/icons/icon-filter.svg'
import IconMapTrifold from '@/assets/images/icons/MapTrifold.svg'
import IconStar from '@/assets/images/icons/icon-star.svg'
import IconMapPin from '@/assets/images/icons/icon-map-pin-v2.svg'
import defaultProfileImage from '@/assets/images/default-profile.jpg'
import placeholderImage from '@/assets/images/placeholder.png'
import { callAPI } from "@/lib/axiosHelper"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { City, getCities } from '@/db/countriesAndCities'
import { SearchListResultItem, SearchResult } from "./types"
import { Wrapper } from "@googlemaps/react-wrapper"
import googleMapStyles from "@/google-map-styles.json"
import { isLatLngLiteral } from "@googlemaps/typescript-guards";
import { CustomEqualCreatorOptions, createCustomEqual } from "fast-equals";

const cities = getCities()
const sortItems = ['Recommend', 'Top Rate', 'Highest Price', 'Lowest Price', 'Newest']

const Page = () => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const searchQuery = searchParams.get('q')
  const searchLocation = searchParams.get('l')
  const [initialLoading, setInitialLoading] = useState<boolean>(true)
  const [latLong, setLatLong] = useState<{ latitude: number, longitude: number } | null>(null)

  const [isMapVisible, setIsMapVisible] = useState(false);
  const [isFilterActive, setisFilterActive] = useState(false);

  const [isVisible, setIsVisible] = useState<boolean>(false)
  const [isLocationVisible, setIsLocationVisible] = useState<boolean>(false)

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      position => setLatLong({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude
      }),
      () => {
        const backupLocation = localStorage.getItem('location')
        const backupLocationJSON = JSON.parse(backupLocation || '{}')

        if (backupLocationJSON?.latitude && backupLocationJSON?.longitude) {
          return setLatLong({
            latitude: backupLocationJSON.latitude,
            longitude: backupLocationJSON.longitude
          })
        }

        setError('We can\'t find your location, please enable location permission!')
      }
    )

    setInitialLoading(false)
  }, [])

  const handleFormFocus = function () {
    setIsVisible(true)
  }
  const handleFormBlur = function () {
    setIsVisible(false)
  }

  const handleFormLocationFocus = function () {
    setIsLocationVisible(true)
  }
  const handleFormLocationBlur = function () {
    setIsLocationVisible(false)
  }

  const dopdownSearchRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: any) {
      if (dopdownSearchRef.current && !dopdownSearchRef.current.contains(event.target)) handleFormBlur()
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [dopdownSearchRef])

  const dopdownLocationRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: any) {
      if (dopdownLocationRef.current && !dopdownLocationRef.current.contains(event.target)) handleFormLocationBlur()
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [dopdownLocationRef])

  const defaultFilter = { sort: -1, min: 0, max: 0 }
  const [filter, setFilter] = useState<{ sort: number, min: number, max: number }>(defaultFilter)
  const [filterPayload, setFilterPayload] = useState<{ sort: number, min: number, max: number }>(defaultFilter)

  const [search, setSearch] = useState<string>(searchQuery || '')
  const [searchPayload, setSearchPayload] = useState<string>(searchQuery || '')
  const [location, setLocation] = useState<string>(searchLocation || '')

  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const [searchResult, setSearchResult] = useState<SearchResult | null>(null)
  const [searchListResult, setSearchListResult] = useState<SearchListResultItem[]>([])

  const [loadingLocation, setLoadingLocation] = useState<boolean>(false)
  const [locationCity, setLocationCity] = useState<string>(((searchLocation || '').split(',')?.[0] || '').trim() || '')
  const [locationCountry, setLocationCountry] = useState<string>(((searchLocation || '').split(',')?.[1] || '').trim() || '')
  const [locationResult, setLocationResult] = useState<City[]>([])
  const [recentSearch, setRecentSearch] = useState<string[]>([])
  const [locationRecentSearch, setLocationRecentSearch] = useState<string[]>([])

  useEffect(() => {
    let oldRecentSearch = JSON.parse(localStorage.getItem('recentSearch') || '[]')
    setRecentSearch(oldRecentSearch)

    let oldLocationRecentSearch = JSON.parse(localStorage.getItem('locationRecentSearch') || '[]')
    setLocationRecentSearch(oldLocationRecentSearch)
  }, [])

  const fetchData = async () => {
    if (initialLoading) return
    if (!latLong) return

    setSearchResult(null)
    setError('')
    setLoading(true)
    setSearchPayload(search.trim())
    setSearchListResult([])

    const payload = {
      city: locationCity || '',
      search: search.trim(),
      limit: search.trim() ? 5 : 3
    }

    const payloadList = {
      lat: latLong.latitude,
      lng: latLong.longitude,
      city: locationCity || '',
      search: search.trim(),
      ...(filter.sort > -1 ? { filter: filter.sort + 1 } : {}),
      ...(filter.min > 0 ? { min: filter.min } : {}),
      ...(filter.sort > 0 ? { max: filter.max } : {}),
    }

    const [result, resultList] = await Promise.all([
      callAPI('/search', 'POST', payload),
      callAPI('/search/list', 'POST', payloadList)
    ])

    if (result.ok || resultList.ok) {
      if (result.data) setSearchResult(result.data as SearchResult)
      if (resultList.data) setSearchListResult(resultList.data as SearchListResultItem[])
    } else {
      setError(resultList?.error || result.error || 'Unknown Error')
    }

    setLoading(false)
  }


  useEffect(() => {
    if (searchQuery) {
      setSearch(searchQuery)
      setSearchPayload(searchQuery)
    }
  }, [searchQuery])

  useEffect(() => {
    if (searchLocation) {
      setLocationCity(((searchLocation || '').split(',')?.[0] || '').trim() || '')
      setLocationCountry(((searchLocation || '').split(',')?.[1] || '').trim() || '')
    }
  }, [searchLocation])


  useEffect(() => {
    const delayDebounceFn = setTimeout(fetchData, search !== searchPayload ? 1000 : 0)

    return () => clearTimeout(delayDebounceFn)
  }, [search, locationCity, latLong, filterPayload])

  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      setLoadingLocation(true)

      if (!location.trim()) setLocationResult([])
      else setLocationResult(cities.filter(({ city, country }) => city.toLowerCase().includes(location.toLowerCase().trim()) || country.toLowerCase().includes(location.toLowerCase().trim())).filter((_, index) => index < 4))

      setLoadingLocation(false)
    }, 500)

    return () => clearTimeout(delayDebounceFn)
  }, [location])


  const handleRemoveRecentSearch = (value: string) => {
    let oldRecentSearch: string[] = JSON.parse(localStorage.getItem('recentSearch') || '[]')

    let newRecentSearch = oldRecentSearch.filter((search) => search !== value)
    setRecentSearch(newRecentSearch)
    localStorage.setItem('recentSearch', JSON.stringify(newRecentSearch))
  }

  const handleRemoveLocationRecentSearch = (value: string) => {
    let oldRecentSearch: string[] = JSON.parse(localStorage.getItem('locationRecentSearch') || '[]')

    let newRecentSearch = oldRecentSearch.filter((search) => search !== value)
    setLocationRecentSearch(newRecentSearch)
    localStorage.setItem('locationRecentSearch', JSON.stringify(newRecentSearch))
  }

  useEffect(() => {
    if (!searchPayload) return

    let oldRecentSearch: string[] = JSON.parse(localStorage.getItem('recentSearch') || '[]')
    oldRecentSearch = oldRecentSearch.slice(0, 3)

    let newRecentSearch = [...(!oldRecentSearch.includes(searchPayload) ? [searchPayload] : []), ...oldRecentSearch]
    setRecentSearch(newRecentSearch)
    localStorage.setItem('recentSearch', JSON.stringify(newRecentSearch))
  }, [searchPayload])

  useEffect(() => {
    if (!locationCity) return

    let oldRecentSearch: string[] = JSON.parse(localStorage.getItem('locationRecentSearch') || '[]')
    oldRecentSearch = oldRecentSearch.slice(0, 3)

    let value = `${locationCity}${locationCountry ? `, ${locationCountry}` : ''}`
    let newRecentSearch = [...(!oldRecentSearch.includes(value) ? [value] : []), ...oldRecentSearch]
    setLocationRecentSearch(newRecentSearch)
    localStorage.setItem('locationRecentSearch', JSON.stringify(newRecentSearch))
  }, [locationCity, locationCountry])

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams((searchParams || '').toString())
      params.set(name, value)

      return params.toString()
    },
    [searchParams]
  )

  const createEmptyQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams('')
      params.set(name, value)

      return params.toString()
    },
    []
  )

  useEffect(() => {
    router.replace(pathname + '?' + createQueryString('q', searchPayload))
  }, [searchPayload])

  useEffect(() => {
    router.replace(pathname + '?' + createQueryString('l', `${locationCity}${locationCountry ? `, ${locationCountry}` : ''}`))
  }, [locationCity])



  //Handle Toggle Filter Dropdown / pop up class
  const toggleFilterClass = () => {
    setIsLocationVisible(false);
    setIsVisible(false);
    setisFilterActive(!isFilterActive);
  };

  //Handle Form Input Location
  const handleMapShow = function () {
    setIsLocationVisible(false);
    setIsVisible(false);
    setisFilterActive(false);
    setIsMapVisible(true)
  };
  const handleMapHide = function () {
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
                <div className={`${styles.searchHeader} ${isMapVisible ? styles.listView : ''}`}>
                  <div className={styles.searchFormWrapper}>
                    <form className={styles.searchForm}>
                      <div className={styles.searchTextWrapper}>
                        {loading ? (
                          <div className={`${styles.searchTextIcon} ${styles.searchFormLoader}`}>
                            <div className={styles.loader}>
                              <svg className={styles.circularLoader} viewBox="25 25 50 50" >
                                <circle className={styles.loaderPath} cx="50" cy="50" r="20" fill="none" stroke="#162238" strokeWidth="2" />
                              </svg>
                            </div>
                          </div>
                        ) : (
                          <svg className={styles.searchTextIcon} width={20} height={20} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M9.0625 15.625C12.6869 15.625 15.625 12.6869 15.625 9.0625C15.625 5.43813 12.6869 2.5 9.0625 2.5C5.43813 2.5 2.5 5.43813 2.5 9.0625C2.5 12.6869 5.43813 15.625 9.0625 15.625Z" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M13.7031 13.7031L17.5 17.5" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                        <input value={search} onChange={(e) => setSearch(e.target.value)} onFocus={handleFormFocus} onClick={handleFormFocus} className={styles.searchFormText} type="text" name="place" id="place" placeholder='What are you looking for?' autoComplete="off" />
                      </div>
                      <span></span>
                      <div className={styles.searchLocationWrapper}>
                        <div className={styles.searchLocationInputWrap}>
                          {loadingLocation ? (
                            <div className={`${styles.searchLocationIcon} ${styles.searchFormLoader}`}>
                              <div className={styles.loader}>
                                <svg className={styles.circularLoader} viewBox="25 25 50 50" >
                                  <circle className={styles.loaderPath} cx="50" cy="50" r="20" fill="none" stroke="#66C1EE" strokeWidth="2" />
                                </svg>
                              </div>
                            </div>
                          ) : (
                            <svg className={styles.searchLocationIcon} width={20} height={20} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M10 10.625C11.3807 10.625 12.5 9.50571 12.5 8.125C12.5 6.74429 11.3807 5.625 10 5.625C8.61929 5.625 7.5 6.74429 7.5 8.125C7.5 9.50571 8.61929 10.625 10 10.625Z" stroke="#66C1EE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                              <path d="M16.25 8.125C16.25 13.75 10 18.125 10 18.125C10 18.125 3.75 13.75 3.75 8.125C3.75 6.4674 4.40848 4.87769 5.58058 3.70558C6.75269 2.53348 8.3424 1.875 10 1.875C11.6576 1.875 13.2473 2.53348 14.4194 3.70558C15.5915 4.87769 16.25 6.4674 16.25 8.125V8.125Z" stroke="#66C1EE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          )}
                          <input value={location} onChange={(e) => setLocation(e.target.value)} onFocus={handleFormLocationFocus} onClick={handleFormLocationFocus} onBlur={() => {
                            setLocation(location ? (locationCity ? `${locationCity}${locationCountry ? `, ${locationCountry}` : ''}` : '') : '')
                            if (!location) {
                              setLocationCity('')
                              setLocationCountry('')
                            }
                          }} className={styles.searchLocationText} type="text" name="place" id="place" placeholder='Location' autoComplete="off" />
                          <svg className={styles.searchLocationIconArrow} width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M9.75 4.5L6 8.25L2.25 4.5" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                          </svg>
                        </div>
                      </div>
                    </form>
                    <div ref={dopdownSearchRef} className={`${styles.searchFormDropdownServices} ${(isVisible && !loading && !!searchResult) ? styles.active : styles.hidden}`}>
                      {!!(searchResult?.service.length || searchResult?.partner.length) ? (
                        <>
                          {(!search.trim().length && !!recentSearch.length) && (
                            <div className={styles.inputTextDropdownAutoComplete}>
                              <p className={styles.autoCompleteTitle}>Recent Search</p>
                              <div className={styles.autoCompleteGroups}>
                                {recentSearch.map((search, index) => (
                                  <div key={`search-service-${index}`} className={styles.autoCompleteItems} style={{ cursor: 'default' }}>
                                    <div onClick={() => {
                                      router.push('/search' + '?' + createEmptyQueryString('q', search || '') + (locationCity ? '&' + createEmptyQueryString('l', `${locationCity}${locationCountry ? `, ${locationCountry}` : ''}`) : ''))
                                    }} style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 12, cursor: 'pointer' }}>
                                      <svg className={styles.formDropdownIcon} width={20} height={20} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M9.0625 15.625C12.6869 15.625 15.625 12.6869 15.625 9.0625C15.625 5.43813 12.6869 2.5 9.0625 2.5C5.43813 2.5 2.5 5.43813 2.5 9.0625C2.5 12.6869 5.43813 15.625 9.0625 15.625Z" stroke="#959EAE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M13.7031 13.7031L17.5 17.5" stroke="#959EAE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                      <p className={styles.autoCompleteItemsName} style={{ textTransform: 'capitalize' }}>{search}</p>
                                    </div>
                                    <div onClick={() => handleRemoveRecentSearch(search)} className={styles.recentSearchDelete} style={{ marginLeft: 'auto', cursor: 'pointer' }}>
                                      <svg width={16} height={16} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M12.5 3.5L3.5 12.5" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M12.5 12.5L3.5 3.5" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {(!!search.trim().length || !recentSearch.length) && (
                            <div className={styles.inputTextDropdownAutoComplete}>
                              <p className={styles.autoCompleteTitle}>Services</p>
                              <div className={styles.autoCompleteGroups}>
                                {searchResult.service.map(({ name_service }, index) => (
                                  <div onClick={() => {
                                    router.push('/search' + '?' + createEmptyQueryString('q', name_service || '') + (locationCity ? '&' + createEmptyQueryString('l', `${locationCity}${locationCountry ? `, ${locationCountry}` : ''}`) : ''))
                                  }} key={`search-service-${index}`} className={styles.autoCompleteItems}>
                                    <svg className={styles.formDropdownIcon} width={20} height={20} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                      <path d="M9.0625 15.625C12.6869 15.625 15.625 12.6869 15.625 9.0625C15.625 5.43813 12.6869 2.5 9.0625 2.5C5.43813 2.5 2.5 5.43813 2.5 9.0625C2.5 12.6869 5.43813 15.625 9.0625 15.625Z" stroke="#959EAE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                      <path d="M13.7031 13.7031L17.5 17.5" stroke="#959EAE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    <p className={styles.autoCompleteItemsName} style={{ textTransform: 'capitalize' }}>{name_service}</p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {((!!searchResult.service.length || !!recentSearch.length) && !!searchResult.partner.length) && (
                            <div className={styles.dropdownDivider}></div>
                          )}
                          {!!searchResult.partner.length && (
                            <div className={styles.inputTextDropdownVenue}>
                              <p className={styles.venueTitle}>Venue</p>
                              <div className={styles.venueGroups}>
                                {searchResult.partner.map(({ uuid, company_name, address, profile_icon }, index) => (
                                  <Link key={`search-partner-${index}`} href={`/salon/${uuid}`} className={styles.venueItems}>
                                    <Image className={styles.venueItemsImage} src={profile_icon || defaultProfileImage} priority={false} placeholder='empty' alt={company_name} width={100} height={100} />
                                    <div className={styles.venueItemsContent}>
                                      <p className={styles.venueNames}>{company_name}</p>
                                      {!!address && (
                                        <p className={styles.venueLoct}>{address}</p>
                                      )}
                                    </div>
                                  </Link>
                                ))}
                              </div>
                            </div>
                          )}
                        </>
                      ) : (
                        <div className={styles.inputTextDropdownAutoComplete}>
                          <p className={styles.autoCompleteTitle}>Sorry, no results match your search.</p>
                        </div>
                      )}
                    </div>
                    <div ref={dopdownLocationRef} className={`${styles.searchFormDropdownLocation} ${(isLocationVisible && (!!locationResult.length || !!locationRecentSearch.length)) ? styles.active : styles.hidden}`}>
                      {!!locationResult.length && (
                        <div className={styles.inputTextDropdownAutoComplete}>
                          <p className={styles.autoCompleteTitle}>Location</p>
                          <div className={styles.autoCompleteGroups}>
                            {locationResult.map(({ city, country }, index) => (
                              <div onClick={() => {
                                setLocation(`${city}${country ? `, ${country}` : ''}`)
                                setLocationCity(city)
                                setLocationCountry(country)
                                handleFormLocationBlur()
                              }} key={`search-location-${index}`} className={styles.autoCompleteItems}>
                                <svg className={styles.formDropdownIcon} width={20} height={20} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                  <path d="M9.0625 15.625C12.6869 15.625 15.625 12.6869 15.625 9.0625C15.625 5.43813 12.6869 2.5 9.0625 2.5C5.43813 2.5 2.5 5.43813 2.5 9.0625C2.5 12.6869 5.43813 15.625 9.0625 15.625Z" stroke="#959EAE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                  <path d="M13.7031 13.7031L17.5 17.5" stroke="#959EAE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                <p className={styles.autoCompleteItemsName}>{city}{country ? `, ${country}` : ''}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      {(!!locationResult.length && !!locationRecentSearch.length) && (
                        <div className={styles.dropdownDivider}></div>
                      )}
                      {!!locationRecentSearch.length && (
                        <div className={styles.dropdownRecentSearch}>
                          <p className={styles.dropdownRecentSearchTitle}>Recent Search</p>
                          <div className={styles.dropdownRecentSearchGroups}>
                            {locationRecentSearch.map((search, index) => (
                              <div key={`recent-search-${index}`} className={styles.dropdownRecentSearchItems} style={{ cursor: 'default' }}>
                                <div onClick={() => {
                                  setLocation(search || '')
                                  setLocationCity((search.split(',')?.[0] || '').trim() || '')
                                  setLocationCountry((search.split(',')?.[1] || '').trim() || '')
                                  handleFormLocationBlur()
                                }} style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 12, cursor: 'pointer' }}>
                                  <svg className={styles.formDropdownIcon} width={20} height={20} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M9.0625 15.625C12.6869 15.625 15.625 12.6869 15.625 9.0625C15.625 5.43813 12.6869 2.5 9.0625 2.5C5.43813 2.5 2.5 5.43813 2.5 9.0625C2.5 12.6869 5.43813 15.625 9.0625 15.625Z" stroke="#959EAE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M13.7031 13.7031L17.5 17.5" stroke="#959EAE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                  </svg>
                                  <p className={styles.dropdownRecentSearchName}>{search}</p>
                                </div>
                                <div onClick={() => handleRemoveLocationRecentSearch(search)} className={styles.recentSearchDelete} style={{ cursor: 'pointer' }}>
                                  <svg width={16} height={16} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M12.5 3.5L3.5 12.5" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M12.5 12.5L3.5 3.5" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                  </svg>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className={styles.searchUtilities}>
                    <div className={styles.searchResult} style={{ marginRight: 16 }}>
                      {initialLoading ? (
                        <>
                          <p>Detecting your location...</p>
                        </>
                      ) : (error ? (
                        <>
                          <p>{error || 'Oops, we hit a snag! Please try refreshing the page.'}</p>
                        </>
                      ) : (loading ? (
                        <>
                          <p>Finding what you're looking for...</p>
                        </>
                      ) : (!!searchListResult.length ? (
                        <>
                          <h4>{searchListResult.length} Results</h4>
                          <p>{searchPayload ? `For "${searchPayload}" ` : ''}{(searchPayload && locationCity) ? 'in ' : ''}{locationCity ? `${locationCity}${locationCountry ? `, ${locationCountry}` : ''}` : ''}</p>
                        </>
                      ) : (
                        <>
                          <p>Sorry, no results match your search.</p>
                        </>
                      ))))}
                    </div>
                    <div className={styles.searchUtilitiesWrapper}>
                      <Link href="#" onClick={handleMapHide} className={`${styles.searchUtilitiesButton} ${styles.searchUtilitiesList} ${isMapVisible ? "d-flex" : "d-none"}`}>
                        <IconRows className={`svgr-icon ${styles.searchUtilitiesIcon} ${styles.IconRows}`} />
                        List
                      </Link>
                      {!!latLong && (
                        <Link href="#" onClick={handleMapShow} className={`${styles.searchUtilitiesButton} ${styles.searchUtilitiesList} ${isMapVisible ? "d-none" : "d-flex"}`}>
                          <IconMapTrifold className={`svgr-icon ${styles.searchUtilitiesIcon} ${styles.IconMapTrifold}`} />
                          Maps
                        </Link>
                      )}
                      <Link href="#" onClick={toggleFilterClass} className={`${styles.searchUtilitiesButton} ${styles.searchUtilitiesFilter}`}>
                        <IconFilter className={`svgr-icon ${styles.searchUtilitiesIcon} ${styles.IconFilter}`} />
                        Filter
                      </Link>
                      <div className={`${styles.dropdownFilter} ${isFilterActive ? styles.active : styles.hidden}`}>
                        <form className={styles.dropdownFilterForm}>
                          <div className={styles.filterHeader}>
                            <h4>Filter</h4>
                            <Link href={'#'} onClick={() => {
                              setFilter(defaultFilter)
                              setFilterPayload(defaultFilter)
                            }} className={styles.filterClearAll} style={{ cursor: 'pointer' }}>
                              Clear Filter
                            </Link>
                          </div>
                          <div className={styles.filterContent}>
                            <div className={styles.filterContentSort}>
                              <p className={styles.filterContentTitle}>Sort By</p>
                              {sortItems.map((sort, index) => (
                                <div key={`filter-sort-by-${index}`} className={styles.filterSortRadio}>
                                  <input
                                    checked={filter.sort === index}
                                    onChange={(e) => e.target.checked && setFilter(prevState => ({ ...prevState, sort: index }))}
                                    type="radio"
                                    id={`filter-sort-by-${sort}`}
                                    name={`filter-sort-by-${sort}`}
                                    value={sort}
                                    className={styles.filterSortRadioInput} />
                                  <label htmlFor={`filter-sort-by-${sort}`} className={styles.filterSortRadioLabel}>{sort}</label>
                                </div>
                              ))}
                            </div>
                            <span className={styles.divider}></span>
                            <div className={styles.filterContentPrice}>
                              <p className={styles.filterContentTitle}>Price</p>
                              <div className={styles.filterPrice}>
                                <div className={styles.filterPriceItem}>
                                  <Form.Label className={styles.filterPriceLabel} htmlFor="minimumPrice">Min Price</Form.Label>
                                  <InputGroup className={`${styles.filterPriceInput} ${styles.filterPriceInputMinimum}`}>
                                    <InputGroup.Text>£</InputGroup.Text>
                                    <Form.Control
                                      value={filter.min || ''}
                                      onChange={(e) => setFilter(prevState => ({ ...prevState, min: parseFloat(e.target.value) }))}
                                      id="minimumPrice" type="number" min="0" placeholder="0" aria-label="Amount (to the nearest pound sterling)" />
                                  </InputGroup>
                                </div>
                                <div className={styles.filterPriceItem}>
                                  <Form.Label className={styles.filterPriceLabel} htmlFor="maximumPrice">Max Price</Form.Label>
                                  <InputGroup className={`${styles.filterPriceInput} ${styles.filterPriceInputMaximum}`}>
                                    <InputGroup.Text>£</InputGroup.Text>
                                    <Form.Control
                                      value={filter.max || ''}
                                      onChange={(e) => setFilter(prevState => ({ ...prevState, max: parseFloat(e.target.value) }))}
                                      id="maximumPrice" type="number" min="0" placeholder="0" aria-label="Amount (to the nearest pound sterling)" />
                                  </InputGroup>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className={styles.filterFooter}>
                            <Button onClick={() => {
                              setFilterPayload(filter)
                              toggleFilterClass()
                            }} type="button" variant="dark" className={styles.buttonDark}>Apply</Button>
                          </div>
                        </form>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={`${styles.searchMain} ${isMapVisible ? styles.mapsView : styles.listView}`}>
                  {!!searchListResult.length && searchListResult.map(({ uuid, company_name, profile_icon, address, country, star_rating, distance }, index) => (
                    <Link href={`/salon/${uuid}`} key={`search-result-partner-list-${index}`} className={styles.searchItem}>
                      <Image className={styles.searchItemThumbnails} src={profile_icon || placeholderImage} priority={true} alt='' width={150} height={150} />
                      <div className={styles.searchItemWrapper}>
                        <div className={styles.searchItemContent}>
                          <h4><Link href={`/salon/${uuid}`}>{company_name || 'Unknown Name'}</Link></h4>
                          <p>{address}{country ? `, ${country}` : ''}</p>
                        </div>
                        <div className={styles.searchItemRatingLocation}>
                          <div className={styles.searchItemRating}>
                            <IconStar className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStar}`} />
                            <p>{star_rating || 'Unrated'}</p>
                          </div>
                          <span></span>
                          <div className={styles.searchItemLocation}>
                            <IconMapPin className={`svgr-icon ${styles.itemIconSrc} ${styles.IconMapPin}`} />
                            <p>{distance ? parseFloat((distance || 0).toFixed(2)) + ' miles' : 'Unknown'}</p>
                          </div>
                        </div>
                        <Link href={`/salon/${uuid}`} className={styles.searchItemLinks}>
                          View Details
                          <svg width={20} height={20} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path className={styles.searchItemPathIcon} d="M3.125 10H16.875" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            <path className={styles.searchItemPathIcon} d="M11.25 4.375L16.875 10L11.25 15.625" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </Link>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
              {/* -- End Of : Section Search  -- */}
            </Col>
          </Row>
        </Container>

        {/* -- Start Of : Section Maps  -- */}
        {!!latLong && (
          <div className={`${styles.maps} ${isMapVisible ? styles.active : styles.hidden}`}>
            {/* <iframe className={styles.mapsIframe} src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d151986.85005373548!2d-2.3882685722106!3d53.47213208276878!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487a4d4c5226f5db%3A0xd9be143804fe6baa!2sManchester%2C%20UK!5e0!3m2!1sen!2ssg!4v1688143129240!5m2!1sen!2ssg" width={600} height={870} style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" /> */}
            <div className={styles.mapsIframe}>
              <GoogleMapsWrapper
                defaultCenter={{ lat: latLong?.latitude || 0, lng: latLong?.longitude || 0 }}
                defaultZoom={10}
              >
                <Marker
                  icon={{
                    url: '/images/icon/marker-circle-icon.svg'
                  }}
                  position={{ lat: latLong.latitude, lng: latLong.longitude }} />

                {!!searchListResult.length && searchListResult.filter(({ latitude: lat, longitude: lng }) => lat && lng).map(({ uuid, company_name, latitude: lat, longitude: lng }, index) => (
                  <Marker
                    key={`map-marker-${index}`}
                    icon={{
                      url: '/images/icon/marker-default-icon.svg'
                    }}
                    position={{ lat: parseFloat(lat), lng: parseFloat(lng) }} />
                ))}
              </GoogleMapsWrapper>
            </div>
          </div>
        )}
        {/* -- End Of : Section Maps  -- */}

      </section>
      {/* -- End Of : Section Main  -- */}
    </InnerLayout>
  )
}


interface GoogleMapsWrapperProps {
  defaultCenter: google.maps.LatLngLiteral
  defaultZoom: number
  children?: React.ReactNode
}

const GoogleMapsWrapper = ({ defaultCenter, defaultZoom, children }: GoogleMapsWrapperProps) => {
  const [clicks, setClicks] = React.useState<google.maps.LatLng[]>([]);
  const [zoom, setZoom] = React.useState(defaultZoom); // initial zoom
  const [center, setCenter] = React.useState<google.maps.LatLngLiteral>(defaultCenter);



  const onClick = (e: google.maps.MapMouseEvent) => {
    // avoid directly mutating state
    setClicks([...clicks, e.latLng!]);
  };

  const onIdle = (m: google.maps.Map) => {
    setZoom(m.getZoom()!);
    setCenter(m.getCenter()!.toJSON());
  };

  return (
    <Wrapper apiKey={"AIzaSyAuz9EC0QERqkasLhBlEL5fmUEUacMAEXY"}>
      <Map
        styles={googleMapStyles}
        center={center}
        onClick={onClick}
        onIdle={onIdle}
        zoom={zoom}
        minZoom={5}
        style={{ flexGrow: "1", height: "100%" }}
      >
        {!!children && children}
      </Map>
    </Wrapper>
  )
}

interface MapProps extends google.maps.MapOptions {
  style: { [key: string]: string };
  onClick?: (e: google.maps.MapMouseEvent) => void;
  onIdle?: (map: google.maps.Map) => void;
  children?: React.ReactNode;
}

const Map: React.FC<MapProps> = ({
  onClick,
  onIdle,
  children,
  style,
  ...options
}) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const [map, setMap] = React.useState<google.maps.Map>();

  React.useEffect(() => {
    if (ref.current && !map) {
      setMap(new window.google.maps.Map(ref.current, {}));
    }

    if (map) {
      map.setOptions(options);
    }
  }, [ref, map]);


  // // because React does not do deep comparisons, a custom hook is used
  // // see discussion in https://github.com/googlemaps/js-samples/issues/946
  // useDeepCompareEffectForMaps(() => {
  //   if (map) {
  //     map.setOptions(options);
  //   }
  // }, [map, options]);

  React.useEffect(() => {
    if (map) {
      ["click", "idle"].forEach((eventName) =>
        google.maps.event.clearListeners(map, eventName)
      );

      if (onClick) {
        map.addListener("click", onClick);
      }

      if (onIdle) {
        map.addListener("idle", () => onIdle(map));
      }
    }
  }, [map, onClick, onIdle]);

  return (
    <>
      <div ref={ref} style={style} />
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          // set the map prop on the child component
          // @ts-ignore
          return React.cloneElement(child, { map });
        }
      })}
    </>
  );
};

const Marker: React.FC<google.maps.MarkerOptions> = (options) => {
  const [marker, setMarker] = React.useState<google.maps.Marker>();

  React.useEffect(() => {
    if (!marker) {
      setMarker(new google.maps.Marker());
    }

    // remove marker from map on unmount
    return () => {
      if (marker) {
        marker.setMap(null);
      }
    };
  }, [marker]);

  React.useEffect(() => {
    if (marker) {
      marker.setOptions(options);
    }
  }, [marker, options]);

  return null;
};

// // Define a function to check if an object is a LatLng instance
// function isLatLng(obj: any): obj is google.maps.LatLng {
//   return obj instanceof google.maps.LatLng;
// }

// // Define the logic for LatLng comparison
// function areLatLngEqual(a: any, b: any): boolean {
//   if (isLatLng(a) && isLatLng(b)) {
//     return a.equals(b);
//   }
//   return false;
// }

// // Extend the CustomEqualCreatorOptions interface
// interface CustomEqualOptionsWithShouldUseEquals<T> extends CustomEqualCreatorOptions<T> {
//   shouldUseEquals?: (a: any, b: any) => boolean;
// }

// // Create the CustomEqualOptions object with shouldUseEquals
// const deepCompareEqualsForMaps: CustomEqualOptionsWithShouldUseEquals<any> = {
//   shouldUseEquals: (a, b) => areLatLngEqual(a, b),
// };

// // Create the custom equal function
// const customEqualForMaps = createCustomEqual(deepCompareEqualsForMaps);

// function useDeepCompareMemoize(value: any) {
//   const ref = React.useRef<any>();

//   if (!customEqualForMaps(value, ref.current)) {
//     ref.current = value;
//   }

//   return ref.current;
// }

// function useDeepCompareEffectForMaps(
//   callback: React.EffectCallback,
//   dependencies: any[]
// ) {
//   React.useEffect(callback, dependencies.map(useDeepCompareMemoize));
// }

export default Page