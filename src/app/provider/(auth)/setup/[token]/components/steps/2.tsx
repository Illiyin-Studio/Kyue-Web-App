'use client'

import React, { useEffect, useState } from 'react'
import styles from '../../page.module.scss'
import { Button } from 'react-bootstrap'
import Link from 'next/link'
import { SubmitHandler, useForm } from 'react-hook-form'

import { callAPI } from '@/lib/axiosHelper'
import { CountryCode } from 'libphonenumber-js/types'
import countryLabels from 'react-phone-number-input/locale/en.json'
import PhoneInput from 'react-phone-number-input'
import PhoneInputIcon, { getCountryCallingCode } from "react-phone-number-input"
import "react-phone-number-input/style.css"
import FormCheckInput from 'react-bootstrap/esm/FormCheckInput'

interface Props {
  data: {
    fullname: string
    phone: string
    password: string
  }
  onDataChange: (data: any) => void
  loading?: boolean
  error?: string
}

type Inputs = {
  fullname: string
  password: string
  phone: string
}

const Step2 = ({ data, onDataChange, loading: fetchLoading, error: fetchError }: Props) => {
  // Our form states
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>('')

  const [phoneCountry, setPhoneCountry] = useState<string>()
  const [phoneNumber, setPhoneNumber] = useState<string>()
  const [activeCode, setActiveCode] = useState<any>(44)
  const defaultPhoneCountry = 'GB';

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

  // Our react hook form
  const { register, handleSubmit, watch, formState: { errors } } = useForm<Inputs>({ values: data })

  // Our form submit handler
  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    if (!phoneNumber) return setError('Phone number is required')

    onDataChange({ ...data, phone: phoneNumber })
  }

  useEffect(() => {
    setLoading(!!fetchLoading)
  }, [fetchLoading])

  useEffect(() => {
    setError(fetchError || '')
  }, [fetchError])

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <div className={styles.formWrapper}>
        <div className={styles.formHeader}>
          <p className={styles.formHeaderTitle}>Set up your personal information</p>
        </div>
        <div className={styles.formBody}>
          <div className={styles.formGroup}>
            <label>Full Name</label>
            <input
              {...register('fullname')}
              required
              type="text"
              className={errors.fullname && styles.error}
              placeholder='Your Full Name'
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
            {/* <div className={`PhoneInput ${styles.formControlWrapper}`}>
              <div className={`${styles.formControlWrapper}`}>
                <div className={`PhoneInputDivider`}>
                </div>
                <PhoneInput className={'phoneInput'} international={true} country={(phoneCountry || defaultPhoneCountry) as CountryCode} value={phone} onChange={setPhone} required placeholder="Phone Number" />
              </div>
            </div> */}
          </div>
          <div className={styles.formGroup}>
            <label>Password</label>
            <input
              {...register('password')}
              required
              type="password"
              className={errors.password && styles.error}
              placeholder='Your Password'
              autoComplete="off"
            />
          </div>
          <label className={styles.formCheck}>
            <FormCheckInput type="checkbox" name="agreement" required />
            <p>I agree with <Link href={'#'}>Terms and Conditions</Link> and <Link href={'#'}>Cancelation policies</Link></p>
          </label>

          {error && (
            <div className={styles.formError}>{error}</div>
          )}
        </div>
        <div className={styles.formFooter}>
          <Button disabled={loading} variant="dark" className='' type='submit'>{loading ? 'Please wait...' : 'Continue'}</Button>
        </div>
      </div>
    </form>
  )
}

export default Step2