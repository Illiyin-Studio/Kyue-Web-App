'use client'

import React, { useEffect, useState } from 'react'
import styles from './page.module.scss'
import { Button } from 'react-bootstrap'
import Dropdown from 'react-bootstrap/Dropdown';
import DropdownButton from 'react-bootstrap/DropdownButton';
import ReactFlagsSelect from "react-flags-select";
import countryLabels from 'react-phone-number-input/locale/en.json'
import { LabelKey, Country, getCountries} from 'react-phone-number-input'
// import { Loader, LoaderOptions } from "@googlemaps/js-api-loader"
import Image from 'next/image'
import IconImage from '@/assets/images/icons/icon-image.svg'
import { Session } from 'next-auth'
import { SubmitHandler, useForm } from 'react-hook-form'
import { callAPI } from '@/lib/axiosHelper'
import LoadingState from '../../components/loading'
import Resizer from "react-image-file-resizer"
import { useSession } from 'next-auth/react'
import { useUserContext } from '../../layout'
import IconPlus from '@/assets/images/icons/icon-plus.svg'
import IconXMark from '@/assets/images/icons/icon-x-mark.svg'
import { ProviderSettings } from './type'
import _countriesAndCities from '@/db/countries+cities.json'
import { CountriesAndCities } from '../../../../../types/types'
// import { reverseGeocoding } from '@/lib/geocoding'
// import Script from 'next/script'
const countriesAndCities = _countriesAndCities as CountriesAndCities[]
const modifiedCities: { id: string, city: string, country: string }[] = []
countriesAndCities.map(({ id: countryID, name: country, cities }) => {
  cities.map(({ id: cityID, name: city }) => {
    modifiedCities.push({ id: `${countryID}-${cityID}`, city, country })
  })
})

// Define Google Places API key
// const apiKey = 'AIzaSyCqlnPLQo8_imU9G8nPfl_FsQr5KGf6KEU'

type FormInputs = {
  company_name: string,
  address: string,
  postcode: string,
  country: string,
  city: string,
  about: string,
  slug: string,
}

interface Props {
  session: Session
}
interface CountryLabelMap {
  [key: string]: Country;
}

const Page = ({ session }: Props) => {
  const { update } = useSession()

  const [countryCode, setCountryCode] = useState<string>('GB')
  const [showCityDropdown, setShowCityDropdown] = useState<boolean>(false)
  const [cityID, setCityID] = useState<string | null>(null)
  const [citiesOptions, setCitiesOptions] = useState<{ id: string, city: string, country: string }[]>([])

  const [latitude, setLatitude] = useState<string>('')
  const [longitude, setLongitude] = useState<string>('')

  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')
  const [data, setData] = useState<ProviderSettings | null>(null)

  const [loadingSubmission, setLoadingSubmission] = useState<boolean>(false)
  const [errorSubmission, setErrorSubmission] = useState<string>('')
  const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm<FormInputs>()

  const [profileImage, setProfileImage] = useState<string | null>(null)
  const profileImageFileChangeHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files?.length) return

    try {
      Resizer.imageFileResizer(
        event.target.files[0],
        500,
        500,
        "JPEG",
        75,
        0,
        (uri) => {
          setProfileImage(uri as string)
        },
        "base64",
        300,
        300
      );
    } catch (err) {
      console.log(err);
    }
  }

  const [partnerImages, setPartnerImages] = useState<string[]>([])
  const partnerImagesFileChangeHandler = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files?.length) return

    const uploadedImages: string[] = await Promise.all(Array.from(event.target.files).map(async (file): Promise<string> => await (new Promise((resolve, reject) => {
      try {
        Resizer.imageFileResizer(
          file,
          500,
          500,
          "JPEG",
          75,
          0,
          (uri) => {
            resolve(uri as string)
          },
          "base64",
          300,
          300
        );
      } catch (err) {
        resolve('')
      }
    }))).filter((uri) => !!uri))

    setPartnerImages(prevState => ([...prevState, ...uploadedImages]))
  }

  const fetchSettingsData = async () => {
    setError('')
    setLoading(true)

    // Prepare our payload
    const payload = {
      id_partner: session.user.id
    }

    // Let's hit the API
    const { data: result, ok } = await callAPI('/partner-settings/show', 'POST', payload, true)

    if (ok && result) {
      setData(result as ProviderSettings)
      console.log('result', result)
    } else {
      setError(error || 'Unknown error')
    }

    setLoading(false)
  }

  const onSubmit: SubmitHandler<FormInputs> = async (formData) => {
    setErrorSubmission('')
    setLoadingSubmission(true)

    // Prepare our payload
    const payload1 = {
      id_partner: session.user.id,
      ...((profileImage && profileImage !== data?.profile_icon) ? { profile_icon: profileImage || null } : {}),
      ...formData,
      country: countryLabels[countryCode as LabelKey] || ''
    }
    const payload2 = {
      id_partner: session.user.id,
      images: partnerImages
    }

    try {
      // Let's hit the API
    const [response1, response2] = await Promise.all([
      callAPI('/partner-settings/store-business', 'POST', payload1, true),
      callAPI('/partner-settings/store-images', 'POST', payload2, true)
    ])

    if (response1.ok && response2.ok) {
      //* Used to re-fetch user data (trigger fetch function in provider layout)
      update({})
    } else {
      console.error('Error from store-business:', response1.error, response1);
      console.error('Error from store-images:', response2.error, response2);
      setErrorSubmission(
        response1.error || response2.error || 'Gagal menyimpan data. Silakan coba lagi.'
      )
    }
    } catch (error) {
      console.error('Unexpected error:', error)
      setErrorSubmission('Terjadi kesalahan tak terduga. Silakan coba lagi.')
    }

    setLoadingSubmission(false)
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

  //   // Create autocomplete input field
  //   const input = document.getElementById('autocomplete') as HTMLInputElement

  //   // Initialize Google Places Autocomplete
  //   const autocomplete = new google.maps.places.Autocomplete(input,{
  //     types: ['geocode'],
  //     componentRestrictions: { country: 'uk' }
  //   })

  //   // Listen for place selection event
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
  //       setCitiesOptions(city_option as any)
  //       setCityID(city_option.id)
  //       setValue('city', city_geo)
  //     }


  //     const postcode_input = document.getElementById('postcode') as HTMLInputElement


  //     postcode_input.value = postcode
  //     setValue('postcode', postcode)
  //   })
  // }).catch(error => {
  //   console.error('Error loading Google Maps API', error)
  // })

  const createCountryLabelMap = () => {
    const countries = getCountries();
    const labelMap: CountryLabelMap = {};

    countries.forEach((code) => {
      const label = countryLabels[code as LabelKey];
      labelMap[label] = code;
    });
    return labelMap;
  };

  const countryLabelToCodeMap = createCountryLabelMap();

  useEffect(() => {
    if (!data) return

    setValue('company_name', data.company_name || '')
    setValue('address', data.address || '')
    setValue('postcode', data.postcode || '')
    setValue('about', data.about || '')
    setValue('slug', data.slug || '')
    setCountryCode(countryLabelToCodeMap[data.country] || '')
    setProfileImage(data.profile_icon || null)
    setPartnerImages(data.partner_images?.length ? data.partner_images.map(({ icon }) => icon) : [])
    console.log('data.about', data.about, data.slug);
  }, [data])

  useEffect(() => {
    fetchSettingsData()
  }, [])

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    setValue('company_name', name || '')
    setValue('slug', generateSlug(name) || '')
  };
  const handleSlugChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target.value;
    const filteredSlug = input.replace(/[^a-z0-9-&]/g, ''); // Remove invalid characters

    setValue('slug', generateSlug(filteredSlug) || '');
  };

  const generateSlug = (name: string) => {
    return name.toLowerCase().replace(/ /g, '-').replace(/[^\w-&]+/g, '');
  };

  return (
    <div className={styles.businessSettingsWrap}>
      <form onSubmit={handleSubmit(onSubmit)} className={styles.businessSettings}>
        {loading ? (
          <LoadingState
            title="Loading the data..."
            description="Please wait while we fetch the data, they'll be here shortly."
            style={{ alignItems: 'flex-start', textAlign: 'left', margin: 0, padding: 0 }} />
        ) : (error ? (
          <LoadingState
            title="Oops, we hit a snag!"
            description="Please try refreshing the page, and we'll have your data back on track soon!"
            style={{ alignItems: 'flex-start', textAlign: 'left', margin: 0, padding: 0 }} />
        ) : (
          <>
            <p className={styles.businessSettingsHeaderValue}>Business Settings</p>
            <div className={styles.businessSettingsHeader}>
              <label className={styles.businessSettingsHeaderImageLabel}>Company Logo</label>
              {!!profileImage && (
                <div className={styles.businessSettingsHeaderImage}>
                  <Image src={profileImage} priority={true} placeholder='empty' alt={data?.company_name || ''} width={300} height={300} />
                </div>
              )}
              <div className={styles.businessSettingsHeaderWrap}>
                <div className={styles.businessSettingsLabelWrap}>
                  <IconImage className={`svgr-icon ${styles.businessSettingsIcon}`} width={16} height={16} />
                  <label className={styles.customFileInputLabel}>{!!profileImage ? 'Change Logo' : 'Upload Logo'}</label>
                </div>
                <span className={styles.businessSettingsLabelInfo}>We recommend to use 100x100 Image</span>
              </div>
              <input onChange={profileImageFileChangeHandler} className={styles.customFileInput} type="file" accept="image/*" />
            </div>
            <div className={styles.businessSettingsContent}>
              <div className={styles.formMain}>
                <div className={styles.formWrapper}>
                  <div className={styles.formBody}>
                    <div className={styles.formGroup}>
                      <label>Company Name</label>
                      <input
                        {...register('company_name')}
                        required
                        type="text"
                        className={`${errors.company_name && styles.error}`}
                        placeholder="Your Company Name"
                        autoComplete="off"
                        onChange={handleNameChange}
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label>Company Slug</label>
                      <div>
                        <input
                          {...register('slug')}
                          required
                          type="text"
                          className={`${errors.slug && styles.error} w-100`}
                          placeholder="Your Company Links"
                          autoComplete="off"
                          onChange={handleSlugChange}
                        />
                        <p className={'fs-xs'}>Use only lowercase letters, numbers, and hyphens.</p>
                      </div>
                    </div>
                    <div className={`${styles.formGroup} ${styles.expand}`}>
                      <label>Address</label>
                      <input
                        {...register('address')}
                        required
                        id='autocomplete'
                        type="text"
                        className={`${errors.address && styles.error}`}
                        placeholder="Your Company Address"
                        autoComplete="off"
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label>Postcode</label>
                      <input
                        {...register('postcode')}
                        required
                        type="text"
                        id='postcode'
                        className={`${errors.postcode && styles.error}`}
                        placeholder="Your Company Postcode"
                        autoComplete="off"
                      />

                    </div>
                    <div className={styles.formGroup}>
                      <label>Country</label>
                      <ReactFlagsSelect
                        id="country"
                        className="dropdownFlags"
                        selected={countryCode}
                        onSelect={(countryCode) => setCountryCode(countryCode)}
                        searchable={true}
                        searchPlaceholder="Search countries"
                      />
                      {/* <input
                        {...register('country')}
                        required
                        type="text"
                        className={`${errors.country && styles.error}`}
                        placeholder="Country"
                        autoComplete="off"
                      /> */}
                      {/* <DropdownButton id="dropdown-basic-button" className={styles.formSelectCountry} title={selectedBusinessCountry}>
                        {businessCountry.map((value, index) => (
                          <Dropdown.Item key={`payment-service-${index}`} onClick={() => setSelectedBusinessCountry(value)}>{value}</Dropdown.Item>
                        ))}
                      </DropdownButton> */}
                    </div>
                    <div className={`${styles.formGroup} ${styles.expand}`}>
                      <label>Company Description</label>
                      <textarea
                        {...register('about')}
                        required
                        className={`${errors.about && styles.error}`}
                        placeholder="Your Company Description"
                        autoComplete="off"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.businessSettingsSeparator}></div>
            <div className={styles.businessSettingsImage}>
              <p className={styles.businessSettingsHeaderValue}>Image</p>
              <div className={styles.businessSettingsImageWrap}>
                <div className={`${styles.businessSettingsImageItem} ${styles.Dashed}`} style={{ position: 'relative', cursor: 'pointer' }}>
                  <IconPlus className={`svgr-icon ${styles.businessSettingsIcon} ${styles.IconPlus}`} width={20} height={20} />
                  <input onChange={partnerImagesFileChangeHandler} className={styles.customFileInput} type="file" multiple={true} accept="image/*" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }} />
                </div>
                <div className={styles.businessSettingsImageContainer}>
                  {partnerImages.map((image, index) => (
                    <div key={`partner-image-${index}`} className={styles.businessSettingsImageWrap}>
                      <div className={`${styles.businessSettingsImageItem}`}>
                        <Image src={image} placeholder='empty' alt='' width={100} height={100} />
                        <div onClick={() => setPartnerImages(prevState => prevState.filter((_, prevIndex) => prevIndex !== index))} className={`${styles.businessSettingsImageXMark}`} style={{ cursor: 'pointer' }}>
                          <IconXMark className={`svgr-icon ${styles.businessSettingsIcon} ${styles.IconPlus}`} width={20} height={20} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {errorSubmission && (
              <div className={styles.formError}>{errorSubmission}</div>
            )}

            <Button disabled={loadingSubmission} variant="dark" className={`${styles.businessSettingsButtonBottom}`} type='submit'>{loadingSubmission ? 'Please wait...' : 'Save'}</Button>
          </>
        ))}
      </form>
    </div>
  )
}

export default Page
