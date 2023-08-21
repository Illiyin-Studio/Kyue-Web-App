'use client'
import React from 'react'
import { useState, useRef } from 'react'
import styles from './page.module.scss'
import { Button, Container, Row, Col, Form } from 'react-bootstrap'
import FormCheckInput from 'react-bootstrap/FormCheckInput'
import Link from 'next/link'
import Image from 'next/image'
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

import kyueLogo from '@/assets/images/logo-kyue-small.png'
import IconHair from '@/assets/images/icons/icon-services-hair.svg'
import IconNails from '@/assets/images/icons/icon-services-nails.svg'
import IconWax from '@/assets/images/icons/icon-services-waxing.svg'
import IconBeauty from '@/assets/images/icons/icon-services-beauty.svg'
import IconBarber from '@/assets/images/icons/icon-services-barbershop.svg'
import IconEyebrows from '@/assets/images/icons/icon-services-eyebrows.svg'
import IconGym from '@/assets/images/icons/icon-services-gym.svg'
import IconArrowLeft from '@/assets/images/icons/icon-arrow-left.svg'
import IconMapPin from '@/assets/images/icons/icon-map-pin.svg'
import IconNavArrow from '@/assets/images/icons/icon-navigation-arrow.svg'
import IconCheck from '@/assets/images/icons/icon-check.svg'
import CheckCircle from '@/assets/images/illustration/icon-checkmark-circle.svg'
import CheckCircleCustom from '@/assets/images/illustration/icon-checkmark-circle-custom.svg'
import { getCountries, getCountryCallingCode } from 'react-phone-number-input/input'
import { CountryCode } from 'libphonenumber-js/types'
import countryLabels from 'react-phone-number-input/locale/en.json'
import PhoneInput from 'react-phone-number-input'
import ReactFlagsSelect from "react-flags-select";




type wizardStep = 'form' | 'otp' | 'company' | 'personal' | 'interest' | 'heard' | 'complete'

const Page = () => {

  // For country dropdown
  const [Country, setCountry] = useState("GB");
  const onCountry = (code: any) => setCountry(code);
  // console.log("Country", Country);

  // For dropdown City

  const [isVisible, setIsVisible] = useState(false);
  const [isLocationVisible, setIsLocationVisible] = useState(false);

  const handleFormFocus = function () {
    setIsVisible(true);
  };
  const handleFormBlur = function () {
    setIsVisible(false);
  };

  const handleFormLocationFocus = function () {
    setIsLocationVisible(true);
  };
  const handleFormLocationBlur = function () {
    setIsLocationVisible(false);
  };

  // For phone number

  const [phoneCountry, setPhoneCountry] = useState<string>()
  const [phone, setPhone] = useState<string>()
  const [value, setValue] = useState()
  const [error, setError] = useState<string>()

  const defaultPhoneCountry = 'GB';

  // For current step

  const [currentStep, setCurrentStep] = useState<wizardStep>('form')
  const [beforeStep, setBeforeStep] = useState<wizardStep>('heard')

  const handleNextStep = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (currentStep === 'form') {
      return setCurrentStep('otp')
    }
    if (currentStep === 'otp') {
      return setCurrentStep('company')
    }
    if (currentStep === 'company') {
      return setCurrentStep('personal')
    }
    if (currentStep === 'personal') {
      return setCurrentStep('interest')
    }
    if (currentStep === 'interest') {
      return setCurrentStep('heard')
    }
    if (currentStep === 'heard') {
      return setCurrentStep('complete')
    }
    return
  }

  const handlePreviousStep = (event: React.MouseEvent) => {
    event.preventDefault();
    if (currentStep === 'company') {
      return setCurrentStep('otp')
    }
    if (currentStep === 'personal') {
      return setCurrentStep('company')
    }
    if (currentStep === 'interest') {
      return setCurrentStep('personal')
    }
    if (currentStep === 'heard') {
      return setCurrentStep('interest')
    }
    return
  }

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
                      <label htmlFor="formUserEmail">Email Address</label>
                      <input type="email" name="userEmail" id="formUserEmail" placeholder='Email address' />
                    </div>
                  </div>
                  <div className={styles.formFooter}>
                    <Button variant="dark" className='' type='submit'>Continue</Button>
                    <p className={styles.formFooterCta}>Already have an account? <Link href={'/staging/provider/signin'}>Login</Link></p>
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
                    <Button variant="dark" className='' type='submit'>Continue</Button>
                    <p className={styles.formFooterBack}><Link href={'#'}>Resend Code</Link></p>
                  </div>
                </div>

              )}
              {(currentStep === 'company') && (
                <div className={styles.signUpCompany}>
                  {(currentStep === 'company') && (
                    <div className={styles.formPagination}>
                      <Link href={'#'} onClick={handlePreviousStep} className={styles.formPaginationIcon}>
                        <IconArrowLeft />
                      </Link>
                      <p className={styles.formPaginationText}>Profile Setup 1 of 4</p>
                    </div>
                  )}
                  <div className={styles.formPaginationLineOne}></div>
                  <div className={styles.form}>
                    <div className={styles.formWrapper}>
                      <div className={styles.formHeader}>
                        <p className={styles.formHeaderTitle}>Set up your company info</p>
                        <p className={styles.formHeaderInfo}>You’re almost there! Create your new account for <span className={styles.formHeaderUserEmail}>johndo@gmail.com</span> | by completing these details.</p>
                      </div>
                      <div className={styles.formBody}>
                        <div className={styles.formGroup}>
                          <label htmlFor="SetNewPassword">Company Name</label>
                          <input type="text" name="userNewPassword" id="SetNewPassword" placeholder='Your Company Name' autoComplete="nope" />
                        </div>
                        <div className={styles.formGroup}>
                          <label htmlFor="ConfirmNewPassword">Address</label>
                          <input type="text" name="userConfirmPassword" id="ConfirmNewPassword" placeholder='Your Company Address' autoComplete="nope" />
                        </div>
                        <div className={styles.formGroup}>
                          <label htmlFor="ConfirmNewPassword">Postcode</label>
                          <input type="text" name="userConfirmPassword" id="ConfirmNewPassword" placeholder='Postcode' autoComplete="nope" />
                        </div>
                        <div className={styles.formGroup}>
                          <label htmlFor="ConfirmNewPassword">City</label>
                          <input onFocus={handleFormLocationFocus} onBlur={handleFormLocationBlur} name="userConfirmPassword" id="ConfirmNewPassword" placeholder='Enter post code or area' autoComplete="nope" />
                          <IconMapPin className={`svgr-icon ${styles.formInputIcon}`} />
                          <div className={`${styles.heroFormDropdownLocation} ${isLocationVisible ? styles.active : styles.hidden}`}>
                            <div className={styles.inputTextDropdownAutoCompleteHeader}>
                              <IconNavArrow />
                              <p className={styles.autoCompleteTitle}>Current Location</p>
                            </div>
                            <div className={styles.dropdownDivider}></div>
                            <div className={styles.dropdownRecentSearch}>
                              <div className={styles.dropdownRecentSearchGroups}>
                                <div className={styles.dropdownRecentSearchItems}>
                                  <p className={styles.dropdownRecentSearchName}>Birningham</p>
                                  <Link href="#" className={styles.recentSearchIcon}>
                                    <IconCheck />
                                  </Link>
                                </div>
                                <div className={styles.dropdownRecentSearchItems}>
                                  <p className={styles.dropdownRecentSearchName}>Manchester</p>
                                </div>
                                <div className={styles.dropdownRecentSearchItems}>
                                  <p className={styles.dropdownRecentSearchName}>London</p>
                                </div>
                                <div className={styles.dropdownRecentSearchItems}>
                                  <p className={styles.dropdownRecentSearchName}>Liverpool</p>
                                </div>
                                <div className={styles.dropdownRecentSearchItems}>
                                  <p className={styles.dropdownRecentSearchName}>Leeds</p>
                                </div>
                                <div className={styles.dropdownRecentSearchItems}>
                                  <p className={styles.dropdownRecentSearchName}>Newcastle</p>
                                </div>
                                <div className={styles.dropdownRecentSearchItems}>
                                  <p className={styles.dropdownRecentSearchName}>Nottingham</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={styles.formGroup}>
                          <label htmlFor="Country">Country</label>
                          {/* <select name="Country" id="Country">
                            <option value="volvo">Volvo</option>
                            <option value="saab">Saab</option>
                            <option value="mercedes">Mercedes</option>
                            <option value="audi">Audi</option>
                          </select> */}
                          {/* Library */}
                          <ReactFlagsSelect
                            className="dropdownFlags"
                            selected={Country}
                            onSelect={onCountry}
                            searchable={true}
                            searchPlaceholder="Search countries"
                          />
                        </div>
                      </div>
                      <div className={styles.formFooter}>
                        <Button variant="dark" className='' type='submit'>Continue</Button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {(currentStep === 'personal') && (
                <div className={styles.signUpCompany}>
                  {(currentStep === 'personal') && (
                    <div className={styles.formPagination}>
                      <Link href={'#'} onClick={handlePreviousStep} className={styles.formPaginationIcon}>
                        <IconArrowLeft />
                      </Link>
                      <p className={styles.formPaginationText}>Profile Setup 2 of 4</p>
                    </div>
                  )}
                  <div className={styles.formPaginationLineTwo}></div>
                  <div className={styles.form}>
                    <div className={styles.formWrapper}>
                      <div className={styles.formHeader}>
                        <p className={styles.formHeaderTitle}>Set up your personal info</p>
                      </div>
                      <div className={styles.formBody}>
                        <div className={styles.formGroup}>
                          <label htmlFor="SetNewPassword">Full Name</label>
                          <input type="text" name="userNewPassword" id="SetNewPassword" placeholder='Your Full Name' />
                        </div>
                        <div className={styles.formGroup}>
                          <label htmlFor="ConfirmNewPassword">Phone Number</label>
                          <div className={`PhoneInput ${styles.formControlWrapper}`}>
                            <div className={`${styles.formControlWrapper}`}>
                              <div className={`PhoneInputDivider`}>
                              </div>
                              <PhoneInput className={'phoneInput'} international={true} country={(phoneCountry || defaultPhoneCountry) as CountryCode} value={phone} onChange={setPhone} placeholder="Phone Number" />
                            </div>
                          </div>
                        </div>
                        <label className={styles.formCheck}>
                          <FormCheckInput type="checkbox" name="userInteresthair" id="userCheckbox" />
                          <p>I agree with <Link href={'#'}>Terms and Conditions</Link> and <Link href={'#'}>Cancelation policies</Link></p>
                        </label>
                      </div>
                      <div className={styles.formFooter}>
                        <Button variant="dark" className='' type='submit'>Continue</Button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {(currentStep == 'interest') && (
                <div className={styles.signUpCompany}>
                  {(currentStep === 'interest') && (
                    <div className={styles.formPagination}>
                      <Link href={'#'} onClick={handlePreviousStep} className={styles.formPaginationIcon}>
                        <IconArrowLeft />
                      </Link>
                      <p className={styles.formPaginationText}>Profile Setup 3 of 4</p>
                    </div>
                  )}
                  <div className={styles.formPaginationLineThird}></div>
                  <div className={styles.form}>
                    <div className={styles.formWrapper}>
                      <div className={styles.formHeader}>
                        <p className={styles.formHeaderTitle}>Choose main category of service</p>
                      </div>
                      <div className={styles.formBody}>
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
                  </div>
                </div>
              )}
              {(currentStep == 'heard') && (
                <div className={styles.signUpCompany}>
                  {(currentStep === 'heard') && (
                    <div className={styles.formPagination}>
                      <Link href={'#'} onClick={handlePreviousStep} className={styles.formPaginationIcon}>
                        <IconArrowLeft />
                      </Link>
                      <p className={styles.formPaginationText}>Profile Setup 4 of 4</p>
                    </div>
                  )}
                  <div className={styles.formPaginationLineFourth}></div>
                  <div className={styles.form}>
                    <div className={styles.formWrapper}>
                      <div className={styles.formHeader}>
                        <p className={styles.formHeaderTitle}>How did you hear about Kyue?</p>
                      </div>
                      <div className={styles.formBody}>
                        <div className={styles.formHeard}>
                          <label htmlFor='userHeard1' className={styles.formHeardItem}>
                            <FormCheckInput type="checkbox" name="userHeard1" id="userHeard1" />
                            <div className={styles.formHeardContent}>
                              <p>Recommended by a friend</p>
                            </div>
                          </label>
                          <label htmlFor='userHeard2' className={styles.formHeardItem}>
                            <FormCheckInput type="checkbox" name="userHeard2" id="userHeard2" />
                            <div className={styles.formHeardContent}>
                              <p>Search engine (e.g. Google, Yahoo)</p>
                            </div>
                          </label>
                          <label htmlFor='userHeard3' className={styles.formHeardItem}>
                            <FormCheckInput type="checkbox" name="userHeard3" id="userHeard3" />
                            <div className={styles.formHeardContent}>
                              <p>Social media</p>
                            </div>
                          </label>
                          <label htmlFor='userHeard4' className={styles.formHeardItem}>
                            <FormCheckInput type="checkbox" name="userHeard4" id="userHeard4" />
                            <div className={styles.formHeardContent}>
                              <p>Magazine ad</p>
                            </div>
                          </label>
                          <label htmlFor='userHeard5' className={styles.formHeardItem}>
                            <FormCheckInput type="checkbox" name="userHeard5" id="userHeard5" />
                            <div className={styles.formHeardContent}>
                              <p>Ratings website (e.g. Capterra, Trustpilot)</p>
                            </div>
                          </label>
                          <label htmlFor='userHeard6' className={styles.formHeardItem}>
                            <FormCheckInput type="checkbox" name="userHeard6" id="userHeard6" />
                            <div className={styles.formHeardContent}>
                              <p>Other <input type='text' className={styles.formHeardForm} /></p>
                            </div>
                          </label>
                        </div>
                      </div>
                      <div className={styles.formFooter}>
                        <Button variant="dark" className='' type='submit'>Save & Continue</Button>
                      </div>
                    </div>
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
                      <h4>Your account is created</h4>
                      <p className={styles.successTextDetail}>Please continue to setup up your profile and services</p>
                    </div>
                  </div>
                  <Button variant="dark" className='' type='button' href={'/staging/provider/signin'}>Go to Homepage</Button>
                </div>
              )}
            </form>
          </section>
        </Container>
      </section >
    </>
  )
}

export default Page
