'use client'

import React, { useEffect, useRef, useState } from 'react'
import styles from '../../page.module.scss'
import { Button } from 'react-bootstrap'
import { SubmitHandler, useForm } from 'react-hook-form'
import ReactFlagsSelect from "react-flags-select"
import { callAPI } from '@/lib/axiosHelper'
import countryLabels from 'react-phone-number-input/locale/en.json'
import { LabelKey } from 'react-phone-number-input'
// import { Loader, LoaderOptions } from "@googlemaps/js-api-loader"

import IconMapPin from '@/assets/images/icons/icon-map-pin.svg'
import IconNavArrow from '@/assets/images/icons/icon-navigation-arrow.svg'
import IconCheck from '@/assets/images/icons/icon-check.svg'

import _countriesAndCities from '@/db/countries+cities.json'
import { CountriesAndCities } from '../../../../../../../../types/types'
import { reverseGeocoding } from '@/lib/geocoding'
import Script from 'next/script'
const countriesAndCities = _countriesAndCities as CountriesAndCities[]
const modifiedCities: { id: string, city: string, country: string }[] = []
countriesAndCities.map(({ id: countryID, name: country, cities }) => {
  cities.map(({ id: cityID, name: city }) => {
    modifiedCities.push({ id: `${countryID}-${cityID}`, city, country })
  })
})

// Define Google Places API key
const apiKey = 'AIzaSyCqlnPLQo8_imU9G8nPfl_FsQr5KGf6KEU'

interface Props {
  geocodingAPIKey: string
  email: string
  data: {
    company_name: string
    address: string
    postcode: string
    city: string
    country: string
  }
  onDataChange: (data: any) => void
}

type Inputs = {
  company_name: string
  address: string
  postcode: string
  city: string
}

const Step1 = ({ geocodingAPIKey, email, data, onDataChange }: Props) => {
  const [countryCode, setCountryCode] = useState<string>('GB')
  const [showCityDropdown, setShowCityDropdown] = useState<boolean>(false)
  const [cityID, setCityID] = useState<string | null>(null)
  const [citiesOptions, setCitiesOptions] = useState<{ id: string, city: string, country: string }[]>([])

  // const [latitude, setLatitude] = useState<string>('')
  // const [longitude, setLongitude] = useState<string>('')

  // Our form states
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>('')

  // Our react hook form
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<Inputs>({ values: data })
  const watchCity = watch('city')

  // Our form submit handler
  // const onSubmit: SubmitHandler<Inputs> = async (data) => {
  //   onDataChange({ ...data, country: countryLabels[countryCode as LabelKey] || '', latitude: latitude, longitude: longitude })
  // }
  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    onDataChange({ ...data, country: countryLabels[countryCode as LabelKey] || '' })
  }

  // Initialize Google Maps Loader
  // const loader = new Loader({
  //   apiKey,
  //   version: 'weekly',
  //   libraries: ['places']
  // })

  // Load Google Maps Places library
  // loader.load().then(() => {
  //   // Check if google.maps is available
  //   if (typeof google === 'undefined' || typeof google.maps === 'undefined') {
  //     console.error('Google Maps API not loaded')
  //     return
  //   }

    // Create autocomplete input field
    const input = document.getElementById('autocomplete') as HTMLInputElement

    // Initialize Google Places Autocomplete
    // const autocomplete = new google.maps.places.Autocomplete(input,{
    //   types: ['geocode'],
    //   componentRestrictions: { country: countryCode.toLowerCase() }
    // })

    // Listen for place selection event
  //   autocomplete.addListener('place_changed', () => {
  //     const place = autocomplete.getPlace()
  //     // Retrieve latitude and longitude
  //     const lat = place.geometry?.location?.lat()
  //     const lng = place.geometry?.location?.lng()

  //     // Handle the selected place data here
  //     setLatitude(String(lat))
  //     setLongitude(String(lng))

  //     // Grab the city name from address components
  //     let city_geo = ''
  //     let postcode = ''
  //     let country = ''
  //     place.address_components?.forEach(component => {
  //       if (component.types.includes('locality') || component.types.includes('administrative_area_level_2')) {
  //         city_geo = component.long_name
  //       }
  //       if (component.types.includes('postal_code')) {
  //         postcode = component.long_name
  //       }
  //       if (component.types.includes('country')) {
  //         country = component.short_name
  //         setCountryCode(country)
  //       }
  //     })

  //     const city_option = modifiedCities.find(({ city }) => city.toLowerCase().trim() === city_geo.toLowerCase().trim())
  //     if (city_option?.id) {
  //       setCitiesOptions([city_option])
  //       setCityID(city_option.id)
  //       setValue('city', city_geo)
  //     }

  //     const city_input = document.getElementById('city') as HTMLInputElement
  //     const postcode_input = document.getElementById('postcode') as HTMLInputElement

  //     city_input.value = city_geo
  //     postcode_input.value = postcode
  //     setValue('postcode', postcode)
  //   })
  // }).catch(error => {
  //   console.error('Error loading Google Maps API', error)
  // })

  useEffect(() => {
    if (watchCity) {
      const value = watchCity.toLowerCase().trim()
      const options = modifiedCities.filter(({ city }) => city.toLowerCase().includes(value)).slice(0, 5)

      setCitiesOptions(options)
    } else {
      setCitiesOptions([])
    }
  }, [watchCity])

  // City field dropdown
  const cityDropdownRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    function handleClickOutside(event: any) {
      if (cityDropdownRef.current && !cityDropdownRef.current.contains(event.target)) {
        setShowCityDropdown(false)
        const city = citiesOptions.find(({ id }) => id === cityID)
        setValue('city', city ? city.city : '')
        if (cityDropdownRef) {
          // const city = citiesOptions.find(({ id }) => id == cityID)

          // setValue('city', city ? city.city : '')
        }
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [cityDropdownRef, cityID, citiesOptions, setValue])

  // Current location config
  const [latLong, setLatLong] = useState<{ latitude: number, longitude: number } | null>(null)
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      position => {
        const latLong = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        }
        setLatLong(latLong)
        localStorage.setItem('location', JSON.stringify(latLong))
      },
      () => {
        const backupLocation = localStorage.getItem('location')
        const backupLocationJSON = JSON.parse(backupLocation || '{}')

        if (backupLocationJSON?.latitude && backupLocationJSON?.longitude) {
          return setLatLong({
            latitude: backupLocationJSON.latitude,
            longitude: backupLocationJSON.longitude
          })
        }
      }
    )
  }, [])

  // const handleClickCurrentLocation = async () => {
  //   if (!latLong) return

  //   try {
  //     const response: any = await reverseGeocoding({
  //       lat: latLong.latitude,
  //       lng: latLong.longitude,
  //       key: geocodingAPIKey
  //     })

  //     let resultCity = ''

  //     if (response?.results?.length) {
  //       response?.results.map((result: any) => {
  //         const { city } = result?.address_components.reduce(
  //           (acc: any, component: any) => {
  //             if (component.types.includes('locality'))
  //               acc.city = component.long_name
  //             return acc
  //           }, {}
  //         )

  //         if (city) resultCity = city
  //       })
  //     }

  //     if (resultCity) {
  //       const city = modifiedCities.find(({ city }) => city.toLowerCase().trim() === resultCity.toLowerCase().trim())

  //       if (city?.id) {
  //         setCityID(city.id)
  //         setValue('city', resultCity)
  //         return
  //       }
  //     }

  //     setError('Sorry, we can\'t find your location.')
  //   } catch (error: any) {
  //     setError('Geocoder failed error. ' + error?.message || '')
  //   } finally {
  //     setShowCityDropdown(false)
  //   }
  // }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <div className={styles.formWrapper}>
        <div className={styles.formHeader}>
          <p className={styles.formHeaderTitle}>Set up your company information</p>
          <p className={styles.formHeaderInfo}>Create your new account for <span className={styles.formHeaderUserEmail}>{email}</span> by completing these details.</p>
        </div>
        <div className={styles.formBody}>
          <div className={styles.formGroup}>
            <label>Company Name</label>
            <input
              {...register('company_name')}
              required
              type="text"
              className={errors.company_name && styles.error}
              placeholder='Your Company Name'
              autoComplete="off"
            />
          </div>
          <div className={styles.formGroup}>
            <label>Address</label>
            <input
              {...register('address')}
              required
              type="text"
              id='autocomplete'
              className={errors.address && styles.error}
              placeholder='Your Company Address'
              autoComplete="off"
            />
          </div>
          <div className={styles.formGroup}>
            <label>City</label>
            <input
              {...register('city')}
              onFocus={() => setShowCityDropdown(true)}
              required
              type="text"
              id='city'
              className={errors.city && styles.error}
              placeholder='Enter your city or area'
              autoComplete="off"
            />
            <IconMapPin className={`svgr-icon ${styles.formInputIcon}`} />
            <div ref={cityDropdownRef} className={`${styles.heroFormDropdownLocation} ${showCityDropdown && (!!latLong || !!citiesOptions.length) ? styles.active : styles.hidden}`}>
              {/* {!!latLong && (
                <div onClick={handleClickCurrentLocation} className={styles.inputTextDropdownAutoCompleteHeader} style={{ cursor: 'pointer' }}>
                  <IconNavArrow />
                  <p className={styles.autoCompleteTitle}>Current Location</p>
                </div>
              )} */}
              {!!citiesOptions.length ? (
                <>
                  <div className={styles.dropdownDivider} />
                  <div className={styles.dropdownRecentSearch}>
                    <div className={styles.dropdownRecentSearchGroups}>
                      {citiesOptions.map(({ id, city, country }, index) => (
                        <div
                          key={`city-option-${index}`}
                          onClick={() => {
                            setCityID(id)
                            setValue('city', city)
                            setShowCityDropdown(false)
                          }}
                          className={`${styles.dropdownRecentSearchItems} ${id === cityID ? styles.selected : ''}`}
                        >
                          <p className={styles.dropdownRecentSearchName}>{city}</p>
                          {id === cityID && (
                            <div className={styles.recentSearchIcon}>
                              <IconCheck />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              ) : (!!watchCity.trim().length && (
                <>
                  {/* <div className={styles.dropdownDivider} />
                  <div className={styles.dropdownRecentSearch}>
                    <div className={styles.dropdownRecentSearchGroups}>
                      <div className={styles.dropdownRecentSearchItems}>
                        <p className={styles.dropdownRecentSearchName}>Loading...</p>
                      </div>
                    </div>
                  </div> */}
                </>
              ))}
            </div>
          </div>
          <div className={styles.formGroup}>
            <label>Postcode</label>
            <input
              {...register('postcode')}
              required
              type="text"
              id='postcode'
              className={errors.postcode && styles.error}
              placeholder='Postcode'
              autoComplete="off"
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="country">Country</label>
            <ReactFlagsSelect
              id="country"
              className="dropdownFlags"
              selected={countryCode}
              onSelect={(countryCode) => setCountryCode(countryCode)}
              searchable={true}
              searchPlaceholder="Search countries"
            />
          </div>

          {error && (
            <div className={styles.formError}>{error}</div>
          )}
        </div>
        <div className={styles.formFooter}>
          <Button variant="dark" className='' type='submit'>Continue</Button>
        </div>
      </div>
    </form>
  )
}

export default Step1
