'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import styles from '../../page.module.scss';
import Link from 'next/link';
import Image from 'next/image';
import { callAPI } from '@/lib/axiosHelper';
import { SearchResult } from './types';
import defaultProfileImage from '@/assets/images/default-profile.jpg';
import { City, getCities } from '@/db/countriesAndCities';
import { usePathname, useRouter } from 'next/navigation';
import reactStringReplace from 'react-string-replace';
import { reverseGeocoding } from '@/lib/geocoding';

interface Props {
  geocodingAPIKey: string
}

const cities = getCities();

const SearchForm = ({ geocodingAPIKey }: Props) => {
  const router = useRouter();
  const pathname = usePathname();

  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [isLocationVisible, setIsLocationVisible] = useState<boolean>(false);

  const handleFormFocus = function () {
    setIsVisible(true);
  };
  const handleFormBlur = function () {
    setIsVisible(false);
  };

  const handleFormLocationFocus = function () {
    setIsLocationVisible(true);
    inputSearchRef.current?.focus();
  };
  const handleFormLocationBlur = function () {
    setIsLocationVisible(false);
  };

  const dopdownSearchRef = useRef<HTMLDivElement>(null);
  const inputSearchRef = useRef<HTMLInputElement>(null);
  const handleFocusInput = () => {
    if (inputSearchRef.current) {
      inputSearchRef.current.focus();
    }
  };

  useEffect(() => {
    function handleClickOutside(event: any) {
      if (dopdownSearchRef.current && !dopdownSearchRef.current.contains(event.target)) handleFormBlur();
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dopdownSearchRef]);

  const dopdownLocationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: any) {
      if (dopdownLocationRef.current && !dopdownLocationRef.current.contains(event.target)) handleFormLocationBlur();
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dopdownLocationRef]);

  const createQueryString = useCallback((name: string, value: string) => {
    const params = new URLSearchParams('');
    params.set(name, value);

    return params.toString();
  }, []);

  const [search, setSearch] = useState<string>('');
  const [searchPayload, setSearchPayload] = useState<string>('');
  const [location, setLocation] = useState<string>('');

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [searchResult, setSearchResult] = useState<SearchResult | null>(null);

  const [latLong, setLatLong] = useState<{ latitude: number, longitude: number } | null>(null)
  const [loadingLocation, setLoadingLocation] = useState<boolean>(false);
  const [locationCity, setLocationCity] = useState<string>('');
  const [locationCountry, setLocationCountry] = useState<string>('');
  const [locationResult, setLocationResult] = useState<City[]>([]);
  const [recentSearch, setRecentSearch] = useState<string[]>([]);

  useEffect(() => {
    let oldRecentSearch = JSON.parse(localStorage.getItem('locationRecentSearch') || '[]');
    setRecentSearch(oldRecentSearch);
  }, []);

  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      setSearchResult(null);
      setError('');
      setLoading(true);
      setSearchPayload(search.trim());

      const payload = {
        city: locationCity || '',
        search: search.trim(),
        limit: search.trim() ? 5 : 3,
      };

      const { ok, data, error } = await callAPI('/search', 'POST', payload);

      if (ok && data) {
        if (data) setSearchResult(data as SearchResult);
      } else {
        setError(error || 'Unknown Error');
      }

      setLoading(false);
    }, 1000);

    return () => clearTimeout(delayDebounceFn);
  }, [search, locationCity]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      setLoadingLocation(true);

      if (!location.trim()) setLocationResult([]);
      // else setLocationResult(cities.filter(({ city, country }) => (city.toLowerCase().includes(location.toLowerCase().trim()) || country.toLowerCase().includes(location.toLowerCase().trim())) && (country.toLowerCase().trim() === 'united kingdom')).filter((_, index) => index < 4));
      else {
      const filtered = cities
        .filter(
          ({ city, country }) =>
            (city.toLowerCase().includes(location.toLowerCase().trim()) ||
              country.toLowerCase().includes(location.toLowerCase().trim())) &&
            country.toLowerCase().trim() === "united kingdom"
        )
        .filter((_, index) => index < 4);
      setLocationResult(filtered);
    }

      setLoadingLocation(false);
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [location]);

  const handleRemoveRecentSearch = (value: string, event: React.MouseEvent) => {
    event.stopPropagation();
    let oldRecentSearch: string[] = JSON.parse(localStorage.getItem('locationRecentSearch') || '[]');

    let newRecentSearch = oldRecentSearch.filter((search) => search !== value);
    setRecentSearch(newRecentSearch);
    localStorage.setItem('locationRecentSearch', JSON.stringify(newRecentSearch));
  };

  useEffect(() => {
    if (!locationCity) return;

    let oldRecentSearch: string[] = JSON.parse(localStorage.getItem('locationRecentSearch') || '[]');
    oldRecentSearch = oldRecentSearch.slice(0, 3);

    let value = `${locationCity}${locationCountry ? `, ${locationCountry}` : ''}`;
    let newRecentSearch = [...(!oldRecentSearch.includes(value) ? [value] : []), ...oldRecentSearch];
    setRecentSearch(newRecentSearch);
    localStorage.setItem('locationRecentSearch', JSON.stringify(newRecentSearch));
  }, [locationCity, locationCountry]);

  useEffect(() => {
    (async () => {
      await navigator.geolocation.getCurrentPosition(
        async position => {
          const latLong = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          }

          setLatLong(latLong)
          localStorage.setItem('location', JSON.stringify(latLong))
        },
        async () => {
          const backupLocation = localStorage.getItem('location')
          const backupLocationJSON = JSON.parse(backupLocation || '{}')

          if (backupLocationJSON?.latitude && backupLocationJSON?.longitude) {
            const latLong = {
              latitude: backupLocationJSON.latitude,
              longitude: backupLocationJSON.longitude
            }

            setLatLong(latLong)
            return
          }
        }
      )
    })()
  }, [])

  useEffect(() => {
    (async () => {
      if (!latLong) return

      const response: any = await reverseGeocoding({
        lat: latLong.latitude,
        lng: latLong.longitude,
        key: geocodingAPIKey
      })

      let resultCity = ''
      let resultCountry = ''

      if (response?.results?.length) {
        response?.results.map((result: any) => {
          const { city, country } = result?.address_components.reduce(
            (acc: any, component: any) => {
              if (component.types.includes('locality'))
                acc.city = component.long_name
              else if (component.types.includes('country'))
                acc.country = component.long_name
              return acc
            }, {}
          )

          if (city) resultCity = city
          if (country) resultCountry = country
        })
      }

      if (resultCity && resultCountry.toLowerCase().trim() === 'united kingdom') {
        setLocation(`${resultCity}${resultCountry ? `, ${resultCountry}` : ''}`)
        setLocationCity(resultCity)
        if (resultCountry) setLocationCountry(resultCountry)
      }else{
        setLocation(`${resultCity}${resultCountry ? `, ${resultCountry}` : ''}`)
        setLocationCity(resultCity)
        if (resultCountry) setLocationCountry(resultCountry)
      }
    })()
  }, [latLong])

  return (
    <div className={styles.heroFormWrapper}>
      <form className={styles.heroForm}>
        <div className={styles.heroTextWrapper}>
          {loading ? (
            <div className={`${styles.heroTextIcon} ${styles.searchFormLoader}`}>
              <div className={styles.loader}>
                <svg className={styles.circularLoader} viewBox='25 25 50 50'>
                  <circle className={styles.loaderPath} cx='50' cy='50' r='20' fill='none' stroke='#162238' strokeWidth='2' />
                </svg>
              </div>
            </div>
          ) : (
            <svg className={styles.heroTextIcon} width={20} height={20} viewBox='0 0 20 20' fill='none' xmlns='http://www.w3.org/2000/svg'>
              <path
                d='M9.0625 15.625C12.6869 15.625 15.625 12.6869 15.625 9.0625C15.625 5.43813 12.6869 2.5 9.0625 2.5C5.43813 2.5 2.5 5.43813 2.5 9.0625C2.5 12.6869 5.43813 15.625 9.0625 15.625Z'
                stroke='#162238'
                strokeWidth='1.5'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
              <path d='M13.7031 13.7031L17.5 17.5' stroke='#162238' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' />
            </svg>
          )}
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onFocus={handleFormFocus}
            onClick={handleFormFocus}
            className={styles.heroFormText}
            type='text'
            name='placeName'
            id='placeName'
            placeholder='Search for services'
            autoComplete='off'
          />
        </div>
        <span></span>
        <div className={styles.heroLocationWrapper}>
          <div className={styles.heroLocationInputWrap}>
            {loadingLocation ? (
              <div className={`${styles.heroLocationIcon} ${styles.searchFormLoader}`}>
                <div className={styles.loader}>
                  <svg className={styles.circularLoader} viewBox='25 25 50 50'>
                    <circle className={styles.loaderPath} cx='50' cy='50' r='20' fill='none' stroke='#66C1EE' strokeWidth='2' />
                  </svg>
                </div>
              </div>
            ) : (
              <svg className={styles.heroLocationIcon} width={20} height={20} viewBox='0 0 20 20' fill='none' xmlns='http://www.w3.org/2000/svg'>
                <path
                  d='M10 10.625C11.3807 10.625 12.5 9.50571 12.5 8.125C12.5 6.74429 11.3807 5.625 10 5.625C8.61929 5.625 7.5 6.74429 7.5 8.125C7.5 9.50571 8.61929 10.625 10 10.625Z'
                  stroke='#66C1EE'
                  strokeWidth='1.5'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
                <path
                  d='M16.25 8.125C16.25 13.75 10 18.125 10 18.125C10 18.125 3.75 13.75 3.75 8.125C3.75 6.4674 4.40848 4.87769 5.58058 3.70558C6.75269 2.53348 8.3424 1.875 10 1.875C11.6576 1.875 13.2473 2.53348 14.4194 3.70558C15.5915 4.87769 16.25 6.4674 16.25 8.125V8.125Z'
                  stroke='#66C1EE'
                  strokeWidth='1.5'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            )}
            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              onFocus={handleFormLocationFocus}
              onClick={handleFormLocationFocus}
              ref={inputSearchRef}
              onBlur={() => {
                setLocation(location ? (locationCity ? `${locationCity}${locationCountry ? `, ${locationCountry}` : ''}` : '') : '');
                if (!location) {
                  setLocationCity('');
                  setLocationCountry('');
                }
              }}
              className={styles.heroLocationText}
              type='text'
              name='place'
              id='place'
              placeholder='Location'
              autoComplete='off'
            />
            <svg className={styles.heroLocationIconArrow} width='12' height='12' onClick={handleFormLocationFocus} viewBox='0 0 12 12' fill='none' xmlns='http://www.w3.org/2000/svg'>
              <path d={isLocationVisible ? "M2.25 7.5L6 3.75L9.75 7.5" : "M9.75 4.5L6 8.25L2.25 4.5"} stroke='#162238' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'></path>
            </svg>
          </div>
        </div>
      </form>
      <div ref={dopdownSearchRef} className={`${styles.heroFormDropdownServices} ${isVisible && !loading && !!searchResult ? styles.active : styles.hidden}`}>
        {!!(searchResult?.service.length || searchResult?.partner.length) ? (
          <>
            {!!searchResult.service.length && (
              <div className={styles.inputTextDropdownAutoComplete}>
                <p className={styles.autoCompleteTitle}>Services</p>
                <div className={styles.autoCompleteGroups}>
                  {searchResult.service.map(({ name_service }, index) => (
                    <div
                      key={`search-service-${index}`}
                      onClick={() => {
                        router.push('/search' + '?' + createQueryString('q', name_service || '') + (locationCity ? '&' + createQueryString('l', `${locationCity}${locationCountry ? `, ${locationCountry}` : ''}`) : ''));
                      }}
                      className={styles.autoCompleteItems}>
                      <svg className={styles.formDropdownIcon} width={20} height={20} viewBox='0 0 20 20' fill='none' xmlns='http://www.w3.org/2000/svg' style={{ flex: 'none' }}>
                        <path
                          d='M9.0625 15.625C12.6869 15.625 15.625 12.6869 15.625 9.0625C15.625 5.43813 12.6869 2.5 9.0625 2.5C5.43813 2.5 2.5 5.43813 2.5 9.0625C2.5 12.6869 5.43813 15.625 9.0625 15.625Z'
                          stroke='#959EAE'
                          strokeWidth='1.5'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                        <path d='M13.7031 13.7031L17.5 17.5' stroke='#959EAE' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' />
                      </svg>
                      <p className={styles.autoCompleteItemsName} style={{ textTransform: 'capitalize' }}>
                        {reactStringReplace(name_service, searchPayload, (match, i) => (
                          <span key={`search-span-${i}`} className={styles.bold}>
                            {match}
                          </span>
                        ))}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {!!searchResult.service.length && !!searchResult.partner.length && <div className={styles.dropdownDivider}></div>}
            {!!searchResult.partner.length && (
              <div className={styles.inputTextDropdownVenue}>
                <p className={styles.venueTitle}>Venue</p>
                <div className={styles.venueGroups}>
                  {searchResult.partner.map(({ uuid, company_name, address, profile_icon }, index) => (
                    <Link key={`search-partner-${index}`} href={`/salon/${uuid}`} className={styles.venueItems}>
                      <Image className={styles.venueItemsImage} src={profile_icon || defaultProfileImage} priority={false} placeholder='empty' alt={company_name} width={100} height={100} />
                      <div className={styles.venueItemsContent}>
                        <p className={styles.venueNames}>{company_name}</p>
                        {!!address && <p className={styles.venueLoct}>{address}</p>}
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
      <div ref={dopdownLocationRef} className={`${styles.heroFormDropdownLocation} ${isLocationVisible && (!!locationResult.length || !!recentSearch.length) ? styles.active : styles.hidden}`}>
        {!!locationResult.length && (
          <div className={styles.inputTextDropdownAutoComplete}>
            <p className={styles.autoCompleteTitle}>Location</p>
            <div className={styles.autoCompleteGroups}>
              {locationResult.map(({ city, country }, index) => (
                <div
                  onClick={() => {
                    setLocation(`${city}${country ? `, ${country}` : ''}`);
                    setLocationCity(city);
                    setLocationCountry(country);
                    handleFormLocationBlur();
                  }}
                  key={`search-location-${index}`}
                  className={styles.autoCompleteItems}>
                  <svg className={styles.formDropdownIcon} width={20} height={20} viewBox='0 0 20 20' fill='none' xmlns='http://www.w3.org/2000/svg' style={{ flex: 'none' }}>
                    <path
                      d='M9.0625 15.625C12.6869 15.625 15.625 12.6869 15.625 9.0625C15.625 5.43813 12.6869 2.5 9.0625 2.5C5.43813 2.5 2.5 5.43813 2.5 9.0625C2.5 12.6869 5.43813 15.625 9.0625 15.625Z'
                      stroke='#959EAE'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path d='M13.7031 13.7031L17.5 17.5' stroke='#959EAE' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' />
                  </svg>
                  <p className={styles.autoCompleteItemsName}>
                    {city}
                    {country ? `, ${country}` : ''}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
        {!!locationResult.length && !!recentSearch.length && <div className={styles.dropdownDivider}></div>}
        {!!recentSearch.length && (
          <div className={styles.dropdownRecentSearch}>
            <p className={styles.dropdownRecentSearchTitle}>Recent Search</p>
            <div className={styles.dropdownRecentSearchGroups}>
              {recentSearch.map((search, index) => (
                <div
                  onClick={() => {
                    setLocation(search || '');
                    setLocationCity((search.split(',')?.[0] || '').trim() || '');
                    setLocationCountry((search.split(',')?.[1] || '').trim() || '');
                    handleFormLocationBlur();
                  }}
                  key={`recent-search-${index}`}
                  className={styles.dropdownRecentSearchItems}>
                  <svg className={styles.formDropdownIcon} width={20} height={20} viewBox='0 0 20 20' fill='none' xmlns='http://www.w3.org/2000/svg'>
                    <path
                      d='M9.0625 15.625C12.6869 15.625 15.625 12.6869 15.625 9.0625C15.625 5.43813 12.6869 2.5 9.0625 2.5C5.43813 2.5 2.5 5.43813 2.5 9.0625C2.5 12.6869 5.43813 15.625 9.0625 15.625Z'
                      stroke='#959EAE'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path d='M13.7031 13.7031L17.5 17.5' stroke='#959EAE' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' />
                  </svg>
                  <p className={styles.dropdownRecentSearchName}>{search}</p>
                  <div onClick={(event) => handleRemoveRecentSearch(search, event)} className={styles.recentSearchDelete} style={{ cursor: 'pointer' }}>
                    <svg width={16} height={16} viewBox='0 0 16 16' fill='none' xmlns='http://www.w3.org/2000/svg'>
                      <path d='M12.5 3.5L3.5 12.5' stroke='#162238' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' />
                      <path d='M12.5 12.5L3.5 3.5' stroke='#162238' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' />
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchForm;
