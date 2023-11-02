'use client'

import React, { useEffect, useState } from 'react'
import styles from './page.module.scss'
import { Button } from 'react-bootstrap'
import Image from 'next/image'
import IconPlus from '@/assets/images/icons/icon-plus.svg'
import IconXMark from '@/assets/images/icons/icon-x-mark.svg'
import IconImage from '@/assets/images/icons/icon-image.svg'
import HeaderImage from '@/assets/images/illustration/service-provider-settingsHeader.png'
import ImagePlaceholder1 from '@/assets/images/illustration/service-provider-settingsBusiness-1.png'
import ImagePlaceholder2 from '@/assets/images/illustration/service-provider-settingsBusiness-2.png'
import ImagePlaceholder3 from '@/assets/images/illustration/service-provider-settingsBusiness-3.png'
import { Session } from 'next-auth'
import { ProviderAccount } from '../../types'
import { SubmitHandler, useForm } from 'react-hook-form'
import { callAPI } from '@/lib/axiosHelper'
import LoadingState from '../../components/loading'
import Resizer from "react-image-file-resizer"
import { useSession } from 'next-auth/react'
import { useUserContext } from '../../layout'


type FormInputs = {
  company_name: string,
  address: string,
  postcode: string,
  country: string,
}

interface Props {
  session: Session
}

const Page = ({ session }: Props) => {
  const { account: { loading, error, data: userData } } = useUserContext()
  const { update } = useSession()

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

  const onSubmit: SubmitHandler<FormInputs> = async (data) => {
    setErrorSubmission('')
    setLoadingSubmission(true)

    // Prepare our payload
    const payload = {
      id_partner: session.user.id,
      ...((profileImage && profileImage !== userData?.profile_icon) ? { profile_icon: profileImage || null } : {}),
      ...data
    }

    // Let's hit the API
    const { data: result, ok } = await callAPI('/partner/store', 'POST', payload, true)

    if (ok && result) {
      //* Used to re-fetch user data (trigger fetch function in provider layout)
      update({})
    } else {
      setErrorSubmission(error || 'Unknown error')
    }

    setLoadingSubmission(false)
  }

  useEffect(() => {
    if (!userData) return

    setValue('company_name', userData.company_name || '')
    setValue('address', userData.address || '')
    setValue('postcode', userData.postcode || '')
    setValue('country', userData.country || '')
    setProfileImage(userData.profile_icon || null)
  }, [userData])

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
              {!!profileImage && (
                <div className={styles.businessSettingsHeaderImage}>
                  <Image src={profileImage} priority={true} placeholder='empty' alt={userData?.company_name || ''} width={300} height={300} />
                </div>
              )}
              <div className={styles.businessSettingsHeaderWrap}>
                <IconImage className={`svgr-icon ${styles.businessSettingsIcon}`} width={16} height={16} />
                <label className={styles.customFileInputLabel}>{!!profileImage ? 'Change Image' : 'Upload Image'}</label>
              </div>
              <input onChange={profileImageFileChangeHandler} className={styles.customFileInput} type="file" />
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
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label>Address</label>
                      <input
                        {...register('address')}
                        required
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
                        className={`${errors.postcode && styles.error}`}
                        placeholder="Your Company Postcode"
                        autoComplete="off"
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label>Country</label>
                      <input
                        {...register('country')}
                        required
                        type="text"
                        className={`${errors.country && styles.error}`}
                        placeholder="Country"
                        autoComplete="off"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* 
              //TODO: Implement this feature once the API is ready            
              <div className={styles.businessSettingsSeparator}></div>
              <div className={styles.businessSettingsImage}>
                <p className={styles.businessSettingsHeaderValue}>Image</p>
                <div className={styles.businessSettingsImageWrap}>
                  <div className={`${styles.businessSettingsImageItem} ${styles.Dashed}`}>
                    <IconPlus className={`svgr-icon ${styles.businessSettingsIcon} ${styles.IconPlus}`} width={20} height={20} />
                  </div>
                  <div className={styles.businessSettingsImageContainer}>
                    <div className={styles.businessSettingsImageWrap}>
                      <div className={`${styles.businessSettingsImageItem}`}>
                        <Image src={ImagePlaceholder1} priority={true} placeholder='empty' alt='Salon One' width={100} height={81} />
                        <div className={`${styles.businessSettingsImageXMark}`}>
                          <IconXMark className={`svgr-icon ${styles.businessSettingsIcon} ${styles.IconPlus}`} width={20} height={20} />
                        </div>
                      </div>
                    </div>
                    <div className={styles.businessSettingsImageWrap}>
                      <div className={`${styles.businessSettingsImageItem}`}>
                        <Image src={HeaderImage} priority={true} placeholder='empty' alt='Salon One' width={100} height={81} />
                        <div className={`${styles.businessSettingsImageXMark}`}>
                          <IconXMark className={`svgr-icon ${styles.businessSettingsIcon} ${styles.IconPlus}`} width={20} height={20} />
                        </div>
                      </div>
                    </div>
                    <div className={styles.businessSettingsImageWrap}>
                      <div className={`${styles.businessSettingsImageItem}`}>
                        <Image src={ImagePlaceholder2} priority={true} placeholder='empty' alt='Salon One' width={100} height={81} />
                        <div className={`${styles.businessSettingsImageXMark}`}>
                          <IconXMark className={`svgr-icon ${styles.businessSettingsIcon} ${styles.IconPlus}`} width={20} height={20} />
                        </div>
                      </div>
                    </div>
                    <div className={styles.businessSettingsImageWrap}>
                      <div className={`${styles.businessSettingsImageItem}`}>
                        <Image src={ImagePlaceholder3} priority={true} placeholder='empty' alt='Salon One' width={78} height={152} />
                        <div className={`${styles.businessSettingsImageXMark}`}>
                          <IconXMark className={`svgr-icon ${styles.businessSettingsIcon} ${styles.IconPlus}`} width={20} height={20} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
             */}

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