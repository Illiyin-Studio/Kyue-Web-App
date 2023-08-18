'use client'
import React from 'react'
import { useState, useRef } from 'react'
import styles from './page.module.scss'

import { Button, Container, Row, Col, Form, Modal} from 'react-bootstrap'
import FormCheckInput from 'react-bootstrap/FormCheckInput'
import Link from 'next/link'
import Image from 'next/image'
import InputMask from 'react-input-mask';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";


import { getCountries, getCountryCallingCode } from 'react-phone-number-input'
import { CountryCode } from 'libphonenumber-js/types'
import countryLabels from 'react-phone-number-input/locale/en.json'
import PhoneInput from 'react-phone-number-input'


// Datepicker
import { Calendar } from 'react-date-range';
import 'react-date-range/dist/styles.css'; // main style file
import 'react-date-range/dist/theme/default.css'; // theme css file

import kyueLogo from '@/assets/images/logo-kyue-small.png'
import IconHair from '@/assets/images/icons/icon-services-hair.svg'
import IconNails from '@/assets/images/icons/icon-services-nails.svg'
import IconWax from '@/assets/images/icons/icon-services-waxing.svg'
import IconBeauty from '@/assets/images/icons/icon-services-beauty.svg'
import IconBarber from '@/assets/images/icons/icon-services-barbershop.svg'
import IconEyebrows from '@/assets/images/icons/icon-services-eyebrows.svg'
import IconGym from '@/assets/images/icons/icon-services-gym.svg'
import IconEye from '@/assets/images/icons/Eye.svg'
import CaretDown from '@/assets/images/icons/icon-caret-down.svg'


import CheckCircle from '@/assets/images/illustration/icon-checkmark-circle.svg'
import CheckCircleCustom from '@/assets/images/illustration/icon-checkmark-circle-custom.svg'


type wizardStep = 'form' | 'otp' | 'interest' | 'complete'

const Page = () => {


  // Change Password

  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  // Format Date

  const formatDate = (date: Date): string => {
    const options: Intl.DateTimeFormatOptions = {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    };
    const formattedDate = date.toLocaleDateString(undefined, options);
    const [month, day, year] = formattedDate.split(' ');
    return `${day} ${month} ${year}`;
  };

   //for date picker and time pick
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
    const [selectedTime, setSelectedTime] = useState('');
  
    const handleDateChange = (item: Date) => {
      setSelectedDate(item);
    };
  
    const [isFilterActive, setisFilterActive] = useState(false);
    
  
  //for modal pop up date
    const [ModalDate, setModalDate] = useState(false);
    const handleModalDateClose = () => setModalDate(false);
    const handleModalDateShow = () => setisFilterActive(!isFilterActive);

  // Current Step

  const [currentStep, setCurrentStep] = useState<wizardStep>('form')
  const [startDate, setStartDate] = useState<Date>();

  const handleNextStep = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (currentStep === 'form') {
      return setCurrentStep('otp')
    }
    if (currentStep === 'otp') {
      return setCurrentStep('interest')
    }
    if (currentStep === 'interest') {
      return setCurrentStep('complete')
    }
    return
  }
  const handleSkipStep = (event: React.MouseEvent) => {
    event.preventDefault();
    if (currentStep === 'interest') {
      return setCurrentStep('complete')
    }
    return
  }

  // For phone number

  const [phoneCountry, setPhoneCountry] = useState<string>()
  const [phone, setPhone] = useState<string>()
  const [error, setError] = useState<string>()

  const defaultPhoneCountry = 'US'

  return (
    <>
      <section className={styles.main}>
        <div className={styles.SignInLogo}>
          <Image className="" src={kyueLogo} priority={false} placeholder='empty' alt='' width={129} height={56} />
        </div>
        <Container className={styles.signUp}>
          <section className={styles.signUpContainer}>
            <form onSubmit={handleNextStep}>
              {(currentStep === 'form') && (
                <div className={styles.formWrapper}>
                  <h4>Create your Account</h4>
                  <div className={styles.formBody}>
                    <div className={styles.formGroup}>
                      <label htmlFor="formUserName">Full Name</label>
                      <input type="text" name="userName" id="formUserName" placeholder='Your full name' />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="formUserEmail">Email Address</label>
                      <input type="email" name="userEmail" id="formUserEmail" placeholder='Email address' />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="formUserName">Phone Number</label>
                      <div className={`PhoneInput ${styles.formControlWrapper}`}>
                            <div className={`${styles.formControlField}`}>
                              <div className={`PhoneInputCountry`}>
                                <select
                                  value={phoneCountry}
                                  onChange={event => setPhoneCountry(event.target.value)}
                                  name="phone-code">
                                  {getCountries().map((country) => (
                                    <option key={country} value={country}>
                                      {countryLabels[country]} +{getCountryCallingCode(country)}
                                    </option>
                                  ))}
                                </select>
                                <div className={`phoneInputSelectedValue ${phoneCountry ? `HasValue` : ''}`}>+{getCountryCallingCode((phoneCountry || defaultPhoneCountry) as CountryCode)}</div>
                              </div>
                             <PhoneInput international={true} country={(phoneCountry || defaultPhoneCountry) as CountryCode} value={phone} onChange={setPhone} placeholder="(888) 888-8888" />
                            </div>
                          </div>
                    </div>
                    <div className={styles.formGroup}>
                     <label>Password:</label>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder='Your Password'
                    />
                    <a onClick={toggleShowPassword}>
                        <IconEye className={`${styles.formIcon} ${styles.Eye}`} priority={false} placeholder='empty' alt='' width={32} height={32} />
                    </a>
                    </div>
                    <div className={styles.formGroup}>
                      <div className={styles.signUpDate}>
                      <label htmlFor="">Date of Birth</label>
                      <Link href="#" className={styles.signUpDateInput} onClick={(e) => { e.preventDefault(); handleModalDateShow(); }}>
                        <div className={styles.signUpDateInputContent}>
                          <p className={`${styles.signUpDateInputValue} ${selectedDate || selectedTime ? styles.filled : ''}`}>
                            {selectedDate ? formatDate(selectedDate) : 'Your Date Birth'}
                            {selectedTime ? ` ${selectedTime}` : ''}
                          </p>
                        </div>
                        <div className={styles.signUpDateInputIcon}>
                          <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 20 20" fill="none">
                            <path d="M16.25 7.5L10 13.75L3.75 7.5" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                        </Link>
                        <div className={`${styles.dropdownDate} ${isFilterActive ? styles.active : styles.hidden}`}>
                          <Calendar onChange={handleDateChange} date={selectedDate} />
                        </div>
                    </div>
                    </div>
                  </div>
                  <div className={styles.formFooter}>
                    <Button variant="dark" className='' type='submit'>Continue</Button>
                    <p className={styles.formFooterCta}>Already have an account? <Link href={'/staging/signin'}>Login</Link></p>
                  </div>
                </div>
              )}
              {(currentStep === 'otp') && (
                <div className={styles.formWrapper}>
                  <div className={styles.formHeader}>
                    <h4>Enter OTP Code</h4>
                    <p className={styles.formHeaderText}>We Already have sent you verification code l to john****@gmail.com, please check it!</p>
                  </div>
                  <div className={styles.formBody}>
                    <div className={styles.formOtp}>
                      <input type="text" name="userOTP" id="formuserOTP" maxLength={1} />
                      <input type="text" name="userOTP" id="formuserOTP" maxLength={1} />
                      <input type="text" name="userOTP" id="formuserOTP" maxLength={1} />
                      <input type="text" name="userOTP" id="formuserOTP" maxLength={1} />
                    </div>
                  </div>
                  <div className={styles.formFooter}>
                    <Button className={`${styles.formFooterButton} ${styles.Dark}`} variant="dark" type='submit'>Continue</Button>
                    <Button className={`${styles.formFooterButton} ${styles.White}`} variant="white"  type='submit'>Resend Code</Button>
                  </div>
                </div>
              )}
              {(currentStep == 'interest') && (
                <div className={styles.formWrapper}>
                  <h4>Choose your interest category of service</h4>
                  <div className={styles.formBody}>
                    <div className={styles.formBodyLinear}></div>
                    <div className={styles.formInterest}>
                      <label htmlFor='userInterestHair' className={styles.formInterestItem}>
                        <div className={styles.formInterestContent}>
                          <IconHair priority={false} placeholder='empty' alt='' width={32} height={32} />
                          <p>Hair</p>
                        </div>
                        <FormCheckInput type="checkbox" name="userInteresthair" id="userInterestHair" />
                      </label>
                      <label htmlFor='userInterestNails' className={styles.formInterestItem}>
                        <div className={styles.formInterestContent}>
                          <IconNails priority={false} placeholder='empty' alt='' width={32} height={32} />
                          <p>Nails</p>
                        </div>
                        <FormCheckInput type="checkbox" name="userInterestNails" id="userInterestNails" />
                      </label>
                      <label htmlFor='userInterestWax' className={styles.formInterestItem}>
                        <div className={styles.formInterestContent}>
                          <IconWax priority={false} placeholder='empty' alt='' width={32} height={32} />
                          <p>Waxing</p>
                        </div>
                        <FormCheckInput type="checkbox" name="userInterestWax" id="userInterestWax" />
                      </label>
                      <label htmlFor='userInterestBeauty' className={styles.formInterestItem}>
                        <div className={styles.formInterestContent}>
                          <IconBeauty priority={false} placeholder='empty' alt='' width={32} height={32} />
                          <p>Beauty</p>
                        </div>
                        <FormCheckInput type="checkbox" name="userInterestBeauty" id="userInterestBeauty" />
                      </label>
                      <label htmlFor='userInterestBarber' className={styles.formInterestItem}>
                        <div className={styles.formInterestContent}>
                          <IconBarber priority={false} placeholder='empty' alt='' width={32} height={32} />
                          <p>Barbershop</p>
                        </div>
                        <FormCheckInput type="checkbox" name="userInterestBarber" id="userInterestBarber" />
                      </label>
                      <label htmlFor='userInterestEyebrows' className={styles.formInterestItem}>
                        <div className={styles.formInterestContent}>
                          <IconEyebrows priority={false} placeholder='empty' alt='' width={32} height={32} />
                          <p>eyebrows</p>
                        </div>
                        <FormCheckInput type="checkbox" name="userInterestEyebrows" id="userInterestEyebrows" />
                      </label>
                      <label htmlFor='userInterestGym' className={styles.formInterestItem}>
                        <div className={styles.formInterestContent}>
                          <IconGym priority={false} placeholder='empty' alt='' width={32} height={32} />
                          <p>Gym</p>
                        </div>
                        <FormCheckInput type="checkbox" name="userInterestGym" id="userInterestGym" />
                      </label>
                    </div>
                  </div>
                  <div className={styles.formFooter}>
                    <Button variant="dark" className='' type='submit'>Save & Continue</Button>
                  </div>
                </div>
              )}
              {(currentStep === 'complete') && (
                <div className={styles.successWrap}>
                  <div className={styles.successInner}>
                    <div className={styles.successRoundedBackground}>
                      <div className={styles.successRounded}></div>
                      <CheckCircleCustom priority={false} alt='' width={100} height={100} />
                    </div>
                    <div className={styles.successText}>
                      <h4>Welcome, John Doe!</h4>
                      <p className={styles.successTextDetail}>Your account is now setup and ready for you to make your first booking.</p>
                    </div>
                  </div>
                  <Button variant="dark" className='' type='button' href={'/staging/signin'}>Go to Homepage</Button>
                </div>
              )}
            </form>
          </section>
        </Container>
      </section>

      <Modal show={ModalDate} onHide={handleModalDateClose} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.ModalDate}`}
        contentClassName={`${styles.ModalDateContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.ModalDateWrapper}`}>
          <div className={styles.modalHeader}>
            <h4>Select Time and Date</h4>
            <button className={styles.modalClose} onClick={() => { handleModalDateClose() }}>
                close
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentDate} ${"modalContentDate"}`}>
              {/* <DateRange ranges={selectedDate} onChange={handleSelect} /> */}
              <Calendar onChange={handleDateChange} date={selectedDate} />

              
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
