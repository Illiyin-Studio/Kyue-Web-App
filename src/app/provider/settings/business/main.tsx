'use client'

import React, { useEffect, useState } from 'react'
import styles from './page.module.scss'
import { Button } from 'react-bootstrap'
import Dropdown from 'react-bootstrap/Dropdown';
import DropdownButton from 'react-bootstrap/DropdownButton';
import ReactFlagsSelect from "react-flags-select";
import countryLabels from 'react-phone-number-input/locale/en.json'
import { LabelKey, Country, getCountries} from 'react-phone-number-input'
import { Loader, LoaderOptions } from "@googlemaps/js-api-loader"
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
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { reverseGeocoding } from '@/lib/geocoding'
import Script from 'next/script'
import { autocompleteAddress } from '@/lib/geocoding'
import dynamic from 'next/dynamic'

const AddressMapPicker = dynamic(
  () => import('./components/AddressMapPicker'),
  { ssr: false }
)

const countriesAndCities = _countriesAndCities as CountriesAndCities[]
const modifiedCities: { id: string, city: string, country: string }[] = []
countriesAndCities.map(({ id: countryID, name: country, cities }) => {
  cities.map(({ id: cityID, name: city }) => {
    modifiedCities.push({ id: `${countryID}-${cityID}`, city, country })
  })
})

type FormInputs = {
  company_name: string
  address: string
  postcode: string
  country: string
  city: string
  about: string
  slug: string
  latitude?: string
  longitude?: string
}

interface Props {
  session: Session
}
interface CountryLabelMap {
  [key: string]: Country;
}

const Page = ({ session }: Props) => {
  const { update } = useSession()
  const [addressSuggestions, setAddressSuggestions] = useState<any[]>([])
  const [showAddressSuggestions, setShowAddressSuggestions] = useState(false)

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
  const { register, handleSubmit, watch, formState: { errors }, reset, setValue } = useForm<FormInputs>()

  const [showMapPicker, setShowMapPicker] = useState(false)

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

    const payload1 = {
      id_partner: session.user.id,
      ...((profileImage && profileImage !== data?.profile_icon) ? { profile_icon: profileImage || null } : {}),
      ...formData,
      country: countryLabels[countryCode as LabelKey] || '',
      latitude,
      longitude
    }
    const payload2 = {
      id_partner: session.user.id,
      images: partnerImages
    }

    // Let's hit the API
    const [{ ok: ok1 }, { ok: ok2 }] = await Promise.all([
      callAPI('/partner-settings/store-business', 'POST', payload1, true),
      callAPI('/partner-settings/store-images', 'POST', payload2, true)
    ])

    if (ok1 && ok2) {
      //* Used to re-fetch user data (trigger fetch function in provider layout)
      update({})
      toast.success("Business Settings Updated Successfully!");
    } else {
      setErrorSubmission(error || 'Unknown error')
      toast.error(error);
    }

    setLoadingSubmission(false)
  }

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
    setValue('postcode', data.postcode || '')
    setValue('about', data.about || '')
    setValue('slug', data.slug || '')
    setValue('city', data.city || '')
    setCountryCode(countryLabelToCodeMap[data.country] || 'GB')
    setProfileImage(data.profile_icon || null)
    setPartnerImages(data.partner_images?.length ? data.partner_images.map(({ icon }) => icon) : [])

    // Load coordinates if available and perform reverse geocoding
    if (data.latitude && data.longitude) {
      setLatitude(data.latitude.toString())
      setLongitude(data.longitude.toString())

      // Get fresh address from coordinates
      reverseGeocoding(data.latitude, data.longitude).then((locationData) => {
        if (locationData && locationData.address) {
          setValue('address', locationData.address)
        } else {
          // Fallback to stored address if reverse geocoding fails
          setValue('address', data.address || '')
        }
      })
    } else {
      // No coordinates, use stored address
      setValue('address', data.address || '')
    }
  }, [data, reverseGeocoding])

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

  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      const addressValue = watch('address')

      if (addressValue && addressValue.length > 3) {
        try {
          const suggestions = await autocompleteAddress(addressValue, 5)
          setAddressSuggestions(suggestions)
          setShowAddressSuggestions(true)
        } catch (error) {
          console.error('Autocomplete error:', error)
          setAddressSuggestions([])
        }
      } else {
        setAddressSuggestions([])
        setShowAddressSuggestions(false)
      }
    }, 800)

    return () => clearTimeout(delayDebounceFn)
  }, [watch('address')])

  const handleSelectAddress = (suggestion: any) => {
    setValue('address', suggestion.display_name)
    setValue('city', suggestion.address.city || suggestion.address.town || '')
    setValue('postcode', suggestion.address.postcode || '')

    if (suggestion.address.country_code) {
      setCountryCode(suggestion.address.country_code.toUpperCase())
    }

    // Add coordinates
    if (suggestion.lat && suggestion.lon) {
      setLatitude(suggestion.lat)
      setLongitude(suggestion.lon)
    }

    setShowAddressSuggestions(false)
  }

  const handleOpenMapPicker = () => {
    setShowMapPicker(true)
  }

  const handleMapLocationSelect = (locationData: {
    address: string
    latitude: number
    longitude: number
    city: string
    postcode: string
    countryCode: string
  }) => {
    setValue('address', locationData.address)
    setValue('city', locationData.city)
    setValue('postcode', locationData.postcode)
    setCountryCode(locationData.countryCode)
    setLatitude(locationData.latitude.toString())
    setLongitude(locationData.longitude.toString())

    toast.success('Location selected successfully!')
  }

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
                    <div className={styles.formGroup} style={{ position: 'relative' }}>
                      <label>Address</label>
                      <div style={{ position: 'relative' }}>
                        <input
                          {...register('address')}
                          required
                          type="text"
                          className={`${errors.address && styles.error}`}
                          placeholder="Your Company Address"
                          autoComplete="off"
                          onFocus={() => addressSuggestions.length > 0 && setShowAddressSuggestions(true)}
                          style={{ paddingRight: '120px' }} // Increased padding to fit the button properly
                        />
                        <button
                          type="button"
                          onClick={handleOpenMapPicker}
                          className={styles.mapPickerButton}
                          title="Select location on map"
                        >
                          Pick on Map
                        </button>
                      </div>

                      {/* Address Suggestions Dropdown */}
                      {showAddressSuggestions && addressSuggestions.length > 0 && (
                        <div style={{
                          position: 'absolute',
                          top: '100%',
                          left: 0,
                          right: 0,
                          background: 'white',
                          border: '1px solid #e0e0e0',
                          borderRadius: '8px',
                          marginTop: '4px',
                          maxHeight: '300px',
                          overflowY: 'auto',
                          zIndex: 1000,
                          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                        }}>
                          {addressSuggestions.map((suggestion, index) => (
                            <div
                              key={`address-suggestion-${index}`}
                              onClick={() => handleSelectAddress(suggestion)}
                              style={{
                                padding: '12px',
                                cursor: 'pointer',
                                borderBottom: index < addressSuggestions.length - 1 ? '1px solid #f0f0f0' : 'none'
                              }}
                              onMouseEnter={(e) => e.currentTarget.style.background = '#f5f5f5'}
                              onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
                            >
                              <p style={{ margin: 0, fontSize: '14px', color: '#162238' }}>
                                {suggestion.display_name}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Add City field after Address */}
                    <div className={styles.formGroup}>
                      <label>City</label>
                      <input
                        {...register('city')}
                        type="text"
                        className={`${errors.city && styles.error}`}
                        placeholder="City"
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

        <AddressMapPicker
          isOpen={showMapPicker}
          onClose={() => setShowMapPicker(false)}
          onSelectLocation={handleMapLocationSelect}
          initialPosition={
            latitude && longitude
              ? { lat: parseFloat(latitude), lng: parseFloat(longitude) }
              : { lat: -7.9666, lng: 112.6326 }
          }
          currentAddress={watch('address')}
        />
      </form>
      <ToastContainer
        position="bottom-right"
        autoClose={2000}
        hideProgressBar={true}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  )
}

export default Page
