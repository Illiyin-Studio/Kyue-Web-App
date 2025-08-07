'use client'
import React, { useState } from 'react'
import styles from './page.module.scss'
import { SubmitHandler, useForm } from 'react-hook-form'
import { Button, Container, Modal } from 'react-bootstrap'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import moment from 'moment'
import { Calendar } from 'react-date-range'
import 'react-date-range/dist/styles.css' // main style file
import 'react-date-range/dist/theme/default.css' // theme css file
import PhoneInputIcon, { getCountryCallingCode } from "react-phone-number-input"
import "react-phone-number-input/style.css"

import { callAPI } from '@/lib/axiosHelper'
import kyueLogo from '@/assets/images/logo-kyue-small.png'
import IconXMark from '@/assets/images/icons/icon-x-mark.svg'
import IconEye from '@/assets/images/icons/icon-eye.svg'
import IconEyeSlash from '@/assets/images/icons/icon-eye-slash.svg'

type Inputs = {
  fullname: string,
  email: string,
  phone: string,
  password: string,
}

const Page = () => {
  const router = useRouter()

  // Our custom form data
  const [birth, setBirth] = useState<Date>()
  const [phoneNumber, setPhoneNumber] = useState<string>()
  const [activeCode, setActiveCode] = useState<any>(44)
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined)
  const [ModalDate, setModalDate] = useState(false)
  const handleModalDateClose = () => setModalDate(false)
  const handleModalDateShow = () => setModalDate(true)

  // Our form states
  const [showPassword, setShowPassword] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>('')

  // Our react hook form
  const { register, handleSubmit, watch, formState: { errors } } = useForm<Inputs>()

  const formatDate = (date: Date): string => {
    const options: Intl.DateTimeFormatOptions = {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }
    const formattedDate = date.toLocaleDateString(undefined, options)
    const [month, day, year] = formattedDate.split(' ')
    return `${day} ${month} ${year}`
  }

  const handleNumber = (value: any) => {
    const valuePhone = value.target.value
    valuePhone && setPhoneNumber(`+${activeCode}${valuePhone}`)
  }
  const handleCountryNumber = (value: any) => {}
  const handleCountrySelect = (country: any) => {
    if (country != undefined) {
      setActiveCode(getCountryCallingCode(country))
    }
  }

  // Our form submit handler
  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    // Birth date field validation
    if (!birth) return setError('Date of Birth is required')

    // Reset the error message
    setError('')

    // Prepare our payload
    const payload = {
      ...data,
      phone: phoneNumber,
      birth: birth && moment(birth).format('YYYY-MM-DD')
    }

    // Enable our loading indicator
    setLoading(true)

    // Let's hit the API
    const { status, data: result, ok, error } = await callAPI('/customer/store', 'POST', payload)

    // Disable our loading indicator
    setLoading(false)

    // You just need the 'ok' indicator to detect is it success or not
    if (ok && result?.token) {
      router.push(`/verify/${result.token}`)
    } else {
      setError(error || 'Unknown error')
    }
  }

  return (
    <>
      <section className={styles.main}>
        <div className={styles.SignInLogo}>
          <Image className="" src={kyueLogo} priority={false} placeholder='empty' alt='' width={129} height={56} />
        </div>
        <Container className={styles.signUp}>
          <section className={styles.signUpContainer}>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className={styles.formWrapper}>
                <h4>Create your Account</h4>
                <div className={styles.formBody}>
                  <div className={styles.formGroup}>
                    <label>Full Name</label>
                    <input
                      {...register('fullname')}
                      required
                      type="text"
                      className={errors.fullname && styles.error}
                      placeholder="Your full name"
                      autoComplete="off"
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label>Email Address</label>
                    <input
                      {...register('email')}
                      required
                      type="email"
                      className={errors.email && styles.error}
                      placeholder='Email address'
                      autoComplete="off"
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label>Phone Number</label>
                    <div className={styles.formPhone}>
                      <PhoneInputIcon
                        value={phoneNumber}
                        onChange={handleCountryNumber}
                        defaultCountry="GB"
                        onCountryChange={handleCountrySelect}
                        placeholder="Phone Number"
                      />
                      <p className={styles.countryActive}>+ {activeCode}</p>
                      <div className={styles.formControl}>
                        <input
                          {...register("phone")}
                          onChange={handleNumber}
                          required
                          type="number"
                          className={errors.phone && styles.error}
                          placeholder="Phone Number"
                          autoComplete="off"
                        />
                      </div>
                    </div>
                  </div>
                  <div className={styles.formGroup}>
                    <label>Password</label>
                    <div className={styles.passwordField}>
                      <input
                        {...register('password')}
                        required
                        type={showPassword ? 'text' : 'password'}
                        className={errors.password && styles.error}
                        placeholder='Your Password'
                        autoComplete="off"
                      />
                      <div onClick={() => setShowPassword(!showPassword)} className={styles.passwordToggleIcon}>
                          {showPassword ? (
                              <IconEyeSlash className={`svgr-icon`} />
                          ) : (
                              <IconEye className={`svgr-icon`} />
                          )}
                      </div>
                    </div>
                  </div>
                  <div className={styles.formGroup}>
                    <label>Date of Birth</label>
                    {/* <DatePicker selected={birth} onChange={(date: Date) => setBirth(date)} placeholderText='Date of birth' /> */}
                    <Link href="#" className={styles.bookingDateInput} onClick={(e) => { e.preventDefault(); handleModalDateShow() }}>
                      <div className={styles.bookingDateInputContent}>
                        <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 20 20" fill="none">
                          <path d="M16.25 3.125H3.75C3.40482 3.125 3.125 3.40482 3.125 3.75V16.25C3.125 16.5952 3.40482 16.875 3.75 16.875H16.25C16.5952 16.875 16.875 16.5952 16.875 16.25V3.75C16.875 3.40482 16.5952 3.125 16.25 3.125Z" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M13.75 1.875V4.375" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M6.25 1.875V4.375" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M3.125 6.875H16.875" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <p className={`${styles.bookingDateInputValue} ${birth ? styles.filled : ''}`}>
                          {birth ? formatDate(birth) : 'Date'}
                        </p>
                      </div>
                      <div className={styles.bookingDateInputIcon}>
                        <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 20 20" fill="none" className={ModalDate ? styles.arrowUp : styles.arrowDown}>
                          <path d="M16.25 7.5L10 13.75L3.75 7.5" stroke="#959EAE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                    </Link>
                  </div>

                  {error && (
                    <div className={styles.formError}>{error}</div>
                  )}
                </div>
                <div className={styles.formFooter}>
                  <Button disabled={loading} type="submit" variant="dark">{!loading ? 'Continue' : 'Please wait...'}</Button>
                  <p className={styles.formFooterCta}>Already have an account? <Link href={'/signin'}>Login</Link></p>
                </div>
              </div>
            </form>
          </section>
        </Container>
      </section>
      {/* Start Of : Modal Dates  */}
      <Modal show={ModalDate} onHide={handleModalDateClose} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.ModalDate}`}
        contentClassName={`${styles.ModalDateContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.ModalDateWrapper}`}>
          <div className={styles.modalHeader}>
            <h4>Select Birth Date</h4>
            <button className={styles.modalClose} onClick={() => { handleModalDateClose() }}>
              <IconXMark className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentDate} ${"modalContentDate"}`}>
              {/* <DateRange ranges={selectedDate} onChange={handleSelect} /> */}
              {/* <input type="date" value={birth} placeholder="Select Birth Date" onFocus={(e) => { e.preventDefault(); handleModalDateShow() }} /> */}

              <Calendar onChange={(date: Date) => setBirth(date)} date={birth} />
            </div>
            <div className={styles.modalContentSubmit}>
              <Button onClick={() => { handleModalDateClose() }} variant="dark" className={`${styles.modalContentSubmitButton}`}>Save Change</Button>
            </div>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Dates  */}
    </>
  )
}

export default Page
