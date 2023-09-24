'use client'

import React, { useEffect, useRef, useState } from 'react'
import styles from '../../page.module.scss'
import { Button } from 'react-bootstrap'
import { SubmitHandler, useForm } from 'react-hook-form'
import ReactFlagsSelect from "react-flags-select";
import { callAPI } from '@/lib/axiosHelper'
import countryLabels from 'react-phone-number-input/locale/en.json'
import { LabelKey } from 'react-phone-number-input'

import IconMapPin from '@/assets/images/icons/icon-map-pin.svg'
import IconNavArrow from '@/assets/images/icons/icon-navigation-arrow.svg'
import IconCheck from '@/assets/images/icons/icon-check.svg'

import _countriesAndCities from '@/db/countries+cities.json'
import { CountriesAndCities } from '../../../../../../../../types/types'
const countriesAndCities = _countriesAndCities as CountriesAndCities[]
const modifiedCities: { id: string, city: string, country: string }[] = []
countriesAndCities.map(({ id: countryID, name: country, cities }) => {
  cities.map(({ id: cityID, name: city }) => {
    modifiedCities.push({ id: `${countryID}-${cityID}`, city, country })
  })
})

interface Props {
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

const Step1 = ({ email, data, onDataChange }: Props) => {
  const [countryCode, setCountryCode] = useState<string>('GB')
  const [showCityDropdown, setShowCityDropdown] = useState<boolean>(false)
  const [cityID, setCityID] = useState<string | null>(null)
  const [citiesOptions, setCitiesOptions] = useState<{ id: string, city: string, country: string }[]>([])

  // Our form states
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>('')

  // Our react hook form
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<Inputs>({ values: data })
  const watchCity = watch('city')

  // Our form submit handler
  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    onDataChange({ ...data, country: countryLabels[countryCode as LabelKey] || '' })
  }

  useEffect(() => {
    if (watchCity) {
      const value = watchCity.toLowerCase().trim()
      const options = modifiedCities.filter(({ city, country }) => city.toLowerCase().includes(value) || country.toLowerCase().includes(value)).slice(0, 5)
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

        if (cityDropdownRef) {
          const city = citiesOptions.find(({ id }) => id == cityID)

          setValue('city', city ? city.city : '')
        }
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [cityDropdownRef, cityID])


  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <div className={styles.formWrapper}>
        <div className={styles.formHeader}>
          <p className={styles.formHeaderTitle}>Set up your company info</p>
          <p className={styles.formHeaderInfo}>You’re almost there! Create your new account for <span className={styles.formHeaderUserEmail}>{email}</span> | by completing these details.</p>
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
              className={errors.address && styles.error}
              placeholder='Your Company Address'
              autoComplete="off"
            />
          </div>
          <div className={styles.formGroup}>
            <label>Postcode</label>
            <input
              {...register('postcode')}
              required
              type="text"
              className={errors.postcode && styles.error}
              placeholder='Postcode'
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
              className={errors.city && styles.error}
              placeholder='Enter your city or area'
              autoComplete="off"
            />
            <IconMapPin className={`svgr-icon ${styles.formInputIcon}`} />
            <div ref={cityDropdownRef} className={`${styles.heroFormDropdownLocation} ${showCityDropdown ? styles.active : styles.hidden}`}>
              <div className={styles.inputTextDropdownAutoCompleteHeader}>
                <IconNavArrow />
                <p className={styles.autoCompleteTitle}>Current Location</p>
              </div>
              {citiesOptions.length ? (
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