'use client'

import React, { useState, useEffect, useRef } from "react"
import InnerLayout from '@/app/(customer)/components/layout'
import { Button, Container, Row, Col, Tab, Tabs, Nav, Modal } from 'react-bootstrap'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'
import Script from "next/script"
import { useReactToPrint } from 'react-to-print'
import { toast } from 'react-toastify';

import styles from './page.module.scss'
import './mollieComponent.css'
import kyueLogo from '@/assets/images/logo-kyue-small.png'
import GooglePlay from '@/assets/images/buttons/google-play-button.svg'
import AppStore from '@/assets/images/buttons/app-store-button.svg'
import salonOne from '@/assets/images/illustration/salon-1.png'
import salonFive from '@/assets/images/illustration/salon-5.png'
import IconNotePencil from '@/assets/images/icons/icon-note-pencil.svg'
import IconDiscount from '@/assets/images/icons/icon-discount.svg'
import IconArrowLeft from '@/assets/images/icons/icon-arrow-left.svg'
import IconArrowRight from '@/assets/images/icons/icon-arrow-right.svg'
import IconApplePay from '@/assets/images/icons/icon-apple-pay.svg'
import IconCreditCard from '@/assets/images/icons/icon-credit-card.svg'
import IconMoney from '@/assets/images/icons/icon-money.svg'
import IconCheck from '@/assets/images/icons/check.svg'
import IconCaretRight from '@/assets/images/icons/icon-caret-right.svg'
import IconVisa from '@/assets/images/icons/icon-visa.svg'
import IconMasterCard from '@/assets/images/icons/icon-mastercard.svg'
import IconCheckoutSuccess from '@/assets/images/icons/icon-date-success.svg'
import IconDownloadSimple from '@/assets/images/icons/icon-download-simple.svg'
import IconXMark from '@/assets/images/icons/icon-x-mark.svg'
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useSession } from "next-auth/react"
import moment from "moment"
import { callAPI } from "@/lib/axiosHelper"

interface Props {
  data: any,
}

const Page = ({ data }: Props) => {
  // go back to previous page
  function goBack() {
    window.history.back()
  }

  //for modal pop up payment method
  const [ModalPaymentMethod, setModalPaymentMethod] = useState(false)
  const handleModalPaymentMethodClose = () => setModalPaymentMethod(false)
  const handleModalPaymentMethodShow = () => setModalPaymentMethod(true)

  //for modal pop up credit card
  const [ModalCreditCard, setModalCreditCard] = useState(false)
  const handleModalCreditCardClose = () => setModalCreditCard(false)
  const handleModalCreditCardShow = () => setModalCreditCard(true)

  //for modal pop up success
  const [ModalSuccess, setModalSuccess] = useState(false)
  const handleModalSuccessClose = () => setModalSuccess(false)
  const handleModalSuccessShow = () => setModalSuccess(true)

  // for payment method
  const [disablePaymentMethod, setDisablePaymentMethod] = useState(false)

  // Handler
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(4)
  const [agreementCheckbox, setAgreementCheckbox] = useState(false)
  const [loading, setLoading] = useState<boolean>(false)

  const router = useRouter()
  const pathName = usePathname()
  const searchParams = useSearchParams()
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false)
  const [currentUrl, setCurrentUrl] = useState<string | null>(null)

  // for mollie payment
  // const mollieClient = createMollieClient({ apiKey: 'test_wmbWQ6rsckz7B9bnSqjTw7hfvdCmTj' });
  const [paymentUrl, setPaymentUrl] = useState<string | null>(null)
  const [creditCardData, setCreditCardData] = useState({
    number: '',
    name: '',
    expiry: '',
    cvc: '',
  })
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setCreditCardData({
      ...creditCardData,
      [name]: value,
    })
  }

  const [mollieInitialized, setMollieInitialized] = useState<boolean>(false)
  const [mollieCreditEntered, setMollieCreditEntered] = useState<boolean>(false)
  const [mollieMethodEntered, setMollieMethodEntered] = useState<boolean>(false)

  // for discount code
  const [discountCode, setDiscountCode] = useState<string>('');
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0);
  const [discountError, setDiscountError] = useState<string | null>(null);
  const [showDiscountModal, setShowDiscountModal] = useState<boolean>(false);
  const [discountModalMessage, setDiscountModalMessage] = useState<string>('');

  const handleApplyDiscount = async () => {
    if (!discountCode) return;
    setDiscountError(null);
    setLoading(true);

    const payload = {
      id_booking: data.id_booking,
      discount_code: discountCode,
    };

    const { status, data: discountData, ok, error } = await callAPI('/booking/apply-discount', 'POST', payload, true);

    setLoading(false);

    let message = '';
    if (ok && discountData?.discount_amount) {
      setAppliedDiscount(discountData.discount_amount);
      message = 'Discount applied successfully!';
      toast.success(message);
    } else {
      setAppliedDiscount(0);
      message = error || 'Failed to apply discount';
      setDiscountError(message);
      toast.error(message);
    }

    setDiscountModalMessage(message);
    setShowDiscountModal(true);
  };

  useEffect(() => {
    if (mollieCreditEntered && mollieInitialized) {
      const initMollie = (window as any)?.initMollie
      if (initMollie) initMollie()
    }
    if (mollieInitialized) {

      // handleCreditCardPayment().then(data => {
      //   console.log(data, "data")
      // })
    }
  }, [mollieCreditEntered, mollieInitialized])

  useEffect(() => {
    const form = document.getElementById('creditCardForm') as HTMLFormElement

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      console.log('Form submitted!')
      console.log('start to get value')
      // const inputValue = await getInputValue(form);
      // handleCreditCardPayment(inputValue)
      const inputValue = await getInputValue(form)

      handleCreditCardPayment(inputValue).then(data => {
        console.log(data, "data")
        // console.log(data.data._links.checkout.href, "link")
        window.location.href = data.data._links.checkout.href
      })
    }

    if (form) {
      form.addEventListener('submit', handleSubmit as unknown as EventListener)

      return () => {
        // Remove the event listener when the component is unmounted
        form.removeEventListener('submit', handleSubmit as unknown as EventListener)
      }
    }
  }, [mollieCreditEntered, mollieInitialized])

  const changeAgreeCheckbox = (el: any) => setAgreementCheckbox(el.target.checked)
  const changePayment = (el: any) => setSelectedPaymentMethod(el.target.value)
  const processConfirmation = async (el: any) => {
    setLoading(true)
    el.preventDefault()

    if (data.status < 1) {
      const paymentPayload = {
        id_booking: data.id_booking,
        payment_type: selectedPaymentMethod,
        discount_code: appliedDiscount > 0 ? discountCode : null,
      }
      const { status: paymentStatus, data: paymentData, ok, error } = await callAPI(`/booking/request-payment`, 'POST', paymentPayload, true)
      if (ok) {
        setLoading(false)
        handleModalSuccessShow()
      }

    } else {
      setLoading(false)
      handleModalSuccessShow()
    }
  }

  const getInputValue = async (form: HTMLFormElement) => {
    return new Promise<string>((resolve, reject) => {
      const checkInputValue = () => {
        console.log('start check input')
        const inputElement = form.querySelector('#secretCreditCardToken') as HTMLInputElement | null

        if (inputElement && inputElement.value !== null && inputElement.value !== undefined) {
          console.log('token get', inputElement)
          resolve(inputElement.value)
        } else {
          console.log('try to get token')
          setTimeout(checkInputValue, 1000)
        }
      }
      checkInputValue()
    })
  }

  const handleCreditCardPayment = async (ccToken: any) => {
    try {
      const cardToken = JSON.stringify({
        holderName: creditCardData.name,
        number: creditCardData.number,
        expiryMonth: creditCardData.expiry.split('/')[0],
        expiryYear: creditCardData.expiry.split('/')[1],
        cvc: creditCardData.cvc,
      })

      const payload = {
        test: "test",
        booking_uuid: uuid,
        booking_code: data?.booking_code,
        total_payment: data?.total_payment,
        cc_token: ccToken,
        redirectUrl: currentUrl
      }
      const url = '/api/mollie'
      const method = 'POST'
      const response = await fetch(url, {
        method: method,
        body: JSON.stringify(payload),
        headers: {
          "Content-Type": "application/json",
        },
      })

      return response.json()
    } catch (error) {
      console.error('Error creating credit card payment:', error)
    }
  }

  const handlePaymentStatus = async () => {
    const { status, data: dataResult, ok, error } = await callAPI(`/booking/webhook-mollie/accept?uuid=${uuid}`, 'GET', true)

    console.log(status, dataResult, ok, error, uuid)
  }

  const [userProfile, setUserProfile] = useState({
    firstname: "",
    lastname: "",
    email: "",
    phone: "",
  })

  const fetchUserProfile = async () => {
    const { status, data, ok, error } = await callAPI('/customer/show', 'POST', { "uuid": session?.user.uuid }, true);
    if (ok) {
      const { firstName, lastName } = splitFullName(data.fullname);
      setUserProfile(() => ({
        firstname: firstName,
        lastname: lastName,
        email: data.email,
        phone: data.phone,
      }))

    }
  }

  const splitFullName = (fullName:string) => {
    const nameParts = fullName.trim().split(' ');

    let firstName = '';
    let lastName = '';

    if (nameParts.length === 1) {
      firstName = nameParts[0];
    } else if (nameParts.length === 2) {
      firstName = nameParts[0];
      lastName = nameParts[1];
    } else if (nameParts.length >= 3) {
      firstName = nameParts[0];
      lastName = nameParts[nameParts.length - 1];
    }

    return { firstName, lastName };
  };

  // useEffect(() => {
  //   if (mollieMethodEntered && mollieInitialized) {
  //     const initMollie = (window as any)?.paymentMollie
  //     if (initMollie) initMollie()
  //   }
  // }, [mollieMethodEntered, mollieInitialized])

  // useEffect(() => {
  //   const initiatePayment = async () => {
  //     try {
  //         const paymentResult = await createMolliePayment();;


  //       if (paymentResult) {

  //         console.log('Payment response:', paymentResult);
  //         // Handle the response as needed
  //       } else {
  //         console.error('Error initiating payment:');
  //       }
  //     } catch (error) {
  //       console.error('Error initiating payment:', error);
  //     }
  //   };

  //   initiatePayment();
  // }, []);

  useEffect(() => {
    setCurrentUrl(window.location.href)
    const paymentStatus = searchParams.get('paymentStatus')
    if (paymentStatus === 'paid') {
      handlePaymentStatus()
      handleModalSuccessShow()
      setDisablePaymentMethod(true)
      const baseUrl = window.location.pathname
      router.replace(baseUrl)
    }

    if (data.status >= 1) {
      setSelectedPaymentMethod(data.payment_type)
      setDisablePaymentMethod(true)
    }

  }, [])

  const { data: session, status } = useSession()
  useEffect(() => {
    if (status === 'authenticated') setIsLoggedIn(true)
    else router.replace('/signin')
    fetchUserProfile();
  }, [session])

  let splittedDatetime = moment(data.datetime).calendar().split(' at ')
  const splittedTime = data.datetime.split(' ')[1].split(':')
  const time = `${splittedTime[0]}:${splittedTime[1]}`
  const datetime = `${splittedDatetime.length > 1 ? splittedDatetime[0] : ''}${splittedDatetime.length > 1 ? ',' : ''} ${moment(data.datetime).format('DD MMM YYYY')} at ${splittedDatetime[1] ?? time}`
  const duration = data.many_booking_service.reduce((pv: any, cv: any) => parseInt(pv) + parseInt(cv.one_partner_service.duration), 0)
  const uuid = data.uuid

  const durationFormatter = (input: number) => {
    const hours = Math.floor(input / 60)
    const minutes = input % 60

    let durationText
    input >= 60 ? durationText = `${hours}hr` : durationText = ''
    if (minutes > 0) durationText += ` ${minutes}min`
    return durationText
  }

  const onEditButton = async () => {
    const payload = {
      uuid
    }

    const { status, data: dataResult, ok, error } = await callAPI('/booking/delete', 'POST', payload, true)

    goBack()
  }

  // Receipt
  const pageStyle = `
    @page {
        size: A4;
    }

    @media all {
        .pagebreak {
          display: none;
        }
      }

    @media print {

    .pagebreak {
      page-break-before: always;
    }

    @supports (-webkit-print-color-adjust: exact) {
      body {
        -webkit-print-color-adjust: exact;
      }
    }
  }
  `

  // Handle print
  const componentRef = useRef<HTMLDivElement>(null)
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: `receipt-${data.booking_code}.pdf`,
    pageStyle
  })

  return (
    <InnerLayout isAdmin={true} isLoggedIn={isLoggedIn} hideFooter={true}>
      {/* -- Start Of : Section Main  -- */}
      <section className={styles.main}>
        <Container className={styles.mainContainer}>
          <Row className={styles.mainRow}>
            <Col xs={12} className={styles.mainContentCol}>
              {/* -- Start Of : Section Booking  -- */}
              <div className={styles.booking}>
                <div className={styles.bookingHeader}>
                  <div onClick={goBack} className={styles.bookingHeaderBack}>
                    <IconArrowLeft className={`svgr-icon ${styles.IconArrowLeft}`} />
                  </div>
                  <h2>Confirm Booking</h2>
                </div>
                <div className={styles.bookingCheckout}>
                  <div className={styles.bookingCheckoutWrapper}>
                    <div className={`${styles.bookingCheckoutContent} ${styles.checkout}`}>
                      <div className={styles.checkoutHeader}>
                        <p className={styles.checkoutHeaderTitle}>{datetime ?? '-'}</p>
                        <IconNotePencil onClick={onEditButton} className={`svgr-icon ${styles.IconNotePencil}`} />
                      </div>
                      <div className={styles.checkoutContent}>
                        <div className={styles.checkoutContentPlace}>
                          <Image src={data.partner.profile_icon} width={100} height={100} alt="salon" className={styles.checkoutContentPlaceSrc} />
                          <p className={styles.checkoutContentPlaceName}>{data.partner.company_name ?? '-'}</p>
                        </div>
                        <div className={styles.checkoutContentStaffDuration}>
                          <div className={styles.checkoutContentItem}>
                            <p className={styles.checkoutContentItemTitle}>Specialist</p>
                            <p className={styles.checkoutContentItemValue}>{data.staff.name ?? '-'}</p>
                          </div>
                          <div className={styles.checkoutContentItem}>
                            <p className={styles.checkoutContentItemTitle}>Total Duration</p>
                            <p className={styles.checkoutContentItemValue}>{durationFormatter(duration) ?? 0}</p>
                          </div>
                        </div>
                      </div>
                      <div className={styles.checkoutServices}>
                        {data.many_booking_service.map((item: any, index: number) => {
                          return (<div className={styles.checkoutServicesItem} key={index}>
                            <div className={styles.checkoutServicesItemName}>
                              <p className={styles.checkoutServicesItemTitle}>{item.one_partner_service.name_service ?? '-'}</p>
                              <p className={styles.checkoutServicesItemDuration}>{item.range_time ?? '-'} <span className={styles.divider}></span> {durationFormatter(item.one_partner_service.duration) ?? 0}</p>
                            </div>
                            <div className={styles.checkoutServicesItemPrice}>
                              <p className={styles.checkoutServicesItemPriceValue}>£{item.one_partner_service.price.toFixed(2) ?? '0.00'}</p>
                            </div>
                          </div>)
                        })}
                      </div>
                      <div className={styles.checkoutNotes}>
                        <p className={styles.checkoutNotesDetail}>{data.comment ?? '-'}</p>
                      </div>
                      <div className={styles.checkoutDivider}>
                      </div>
                      <form onSubmit={(e) => { e.preventDefault(); handleApplyDiscount(); }} className={styles.checkoutDiscount}>
                        <IconDiscount className={`svgr-icon ${styles.IconDiscount}`} />
                        <input
                          className={styles.checkoutDiscountText}
                          type="text"
                          name="discountCode"
                          id="discountCode"
                          placeholder='Discount Code'
                          autoComplete="off"
                          value={discountCode}
                          onChange={(e) => setDiscountCode(e.target.value.toUpperCase())}
                        />
                        <Button variant="dark" type="submit" disabled={loading} className={`${styles.checkoutDiscountButton}`}>{loading ? 'Applying...' : 'Apply'}</Button>
                      </form>
                      {discountError && <p className="text-danger">{discountError}</p>}
                      <div className={styles.checkoutTotal}>
                        <div className={styles.checkoutTotalItem}>
                          <p className={styles.checkoutTotalItemTitle}>Subtotal</p>
                          <p className={styles.checkoutTotalItemValue}>£{data.total_booking.toFixed(2) ?? '0.00'}</p>
                        </div>
                        {appliedDiscount > 0 && (
                          <div className={styles.checkoutTotalItem}>
                            <p className={styles.checkoutTotalItemTitle}>Discount</p>
                            <p className={styles.checkoutTotalItemValue}>-£{appliedDiscount.toFixed(2)}</p>
                          </div>
                        )}
                        <div className={styles.checkoutTotalItem}>
                          <p className={styles.checkoutTotalItemTitle}>Tax</p>
                          <p className={styles.checkoutTotalItemValue}>£{((data.total_payment - appliedDiscount) - data.total_booking).toFixed(2) ?? '0.00'}</p>
                        </div>
                        <div className={`${styles.checkoutTotalItem} ${styles.checkoutTotalItemFinal}`}>
                          <p className={styles.checkoutTotalItemTitle}>Total</p>
                          <p className={styles.checkoutTotalItemValue}>£{(data.total_payment - appliedDiscount).toFixed(2) ?? '0.00'}</p>
                        </div>
                      </div>
                    </div>
                    <Link href="#" className={`${styles.bookingCheckoutPayment} ${styles.paymentMethod} ${disablePaymentMethod && styles.methodDisabled}`} onClick={(e) => { e.preventDefault(); (!disablePaymentMethod && handleModalPaymentMethodShow()) }}>
                      <div className={styles.paymentMethodHeader}>
                        <p className={styles.paymentMethodHeaderTitle}>Payment Method</p>
                        <IconArrowRight className={`svgr-icon ${styles.IconArrowRight}`} />
                      </div>
                      <div className={styles.paymentMethodContent}>
                        {selectedPaymentMethod !== null && (
                          <div className={styles.paymentMethodContentIcons}>
                            {selectedPaymentMethod == 2 ? <IconApplePay className={`svgr-icon ${styles.paymentMethodContentIconsSrc} ${styles.IconApplePay}`} />
                              : (<IconMoney className={`svgr-icon ${styles.paymentMethodContentIconsSrc}`} />)
                            }
                          </div>
                        )}
                        <div className={styles.paymentMethodContentDetail}>
                          {selectedPaymentMethod == 1 ? <p className={styles.paymentMethodContentDetailTitle}>Credit Card</p>
                            : (selectedPaymentMethod == 2 ? <p className={styles.paymentMethodContentDetailTitle}>Apple Pay</p>
                              : (selectedPaymentMethod == 3 ? <p className={styles.paymentMethodContentDetailTitle}>Google Pay</p>
                                : (selectedPaymentMethod == 4 ? <p className={styles.paymentMethodContentDetailTitle}>Pay in Cash</p>
                                  : (<p className={styles.paymentMethodContentDetailTitle}>Please select payment method...</p>))))}
                          {selectedPaymentMethod != 4 && selectedPaymentMethod !== null && (
                            <p className={styles.paymentMethodContentDetailValue}>johndoe@icloud.com</p>
                          )}
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
              {/* -- End Of : Section Booking  -- */}
              {/* -- Start Of : Section Policies  -- */}
              <div className={styles.policies}>
                <p className={styles.policiesTitle}>Cancellation policy</p>
                <p className={styles.policiesContent}>Cancel for free up to <span className={styles.dark}>{data.partner.cancellation_policy} hours ahead</span>, otherwise, you will lose your deposit. For <span className={styles.dark}>not showing up</span> you’ll lose the full deposit too. {data.partner.other_policy}</p>
              </div>
              {/* -- End Of : Section Policies  -- */}
              {/* -- Start Of : Section TOS  -- */}
              <div className={styles.tos}>
                {!disablePaymentMethod && (
                  <div className={styles.tosCheckbox}>
                    <input type="checkbox" name="tos" id="tos" onChange={changeAgreeCheckbox} />
                    <label htmlFor="tos">I agree to the <Link href="/terms-use" className={styles.tosLink} target={'_blank'}>Terms of Use</Link>, <Link href="/terms" className={styles.tosLink} target={'_blank'}>Terms of Service</Link> and <Link href="/privacy" className={styles.tosLink} target={'_blank'}>Privacy Policy</Link>
                      <div className={styles.checkboxLabelIcon}>
                        <IconCheck className={`svgr-icon ${styles.IconCheck}`} />
                      </div>
                    </label>
                  </div>
                )}
              </div>
              {/* -- End Of : Section TOS  -- */}
            </Col>
          </Row>
        </Container>
        {/* -- Start Of : Section Booking Confrim  -- */}
        <div className={styles.bookingConfrim}>
          <Container className={styles.bookingConfrimContainer}>
            <Row className={styles.bookingConfrimRow}>
              <Col xs={12} className={styles.bookingConfrimContentCol}>
                <Button type="button" variant="success" disabled={data.status < 1 && (!agreementCheckbox || !selectedPaymentMethod)} className={`${styles.bookingConfrimButton} ${(data.status < 1 && (!agreementCheckbox || !selectedPaymentMethod)) && styles.disabled}`} onClick={processConfirmation}>{loading ? 'Loading...' : (data.status < 1 ? 'Confirm Booking' : 'Show My Booking')}</Button>
              </Col>
            </Row>
          </Container>
        </div>
        {/* -- End Of : Section Booking Confrim  -- */}
      </section>
      {/* -- End Of : Section Main  -- */}
      {/* Start Of : Receipt PDF  */}
      <div className={styles.receipt} id='bookingInvoice' ref={componentRef}>
        <main className={styles.receiptWrap} >
          <div className={styles.receiptHeader}>
            <div className={styles.receiptHeaderIcon}>
              <Image src={kyueLogo} alt="kyueLogo" />
            </div>
            <h1>Thanks For Your Booking!</h1>
          </div>
          <div className={`${styles.receiptBody}`}>
            <div className={`${styles.receiptBodyHeader}`}>
              <h5 className={styles.receiptBodyHeaderTitle}>{datetime ?? '-'}</h5>
              <div className={styles.receiptBodyHeaderBookingRef}>
                <p className={styles.receiptBodyHeaderText}>Booking code:</p>
                <p className={styles.receiptBodyHeaderValue}>{data.booking_code}</p>
              </div>
            </div>
            <div className={`${styles.divider}`}></div>
            <div className={`${styles.receiptBodyDetail}`}>
              <div className={`${styles.receiptBodyDetailHeader}`}>
                <div className={styles.receiptBodyDetailHeaderPlace}>
                  <Image src={data.partner.profile_icon} width={100} height={100} alt="salon" className={styles.receiptBodyDetailHeaderPlaceSrc} />
                  <p className={styles.receiptBodyDetailHeaderPlaceName}>{data.partner.company_name ?? '-'}</p>
                </div>
              </div>
              <div className={`${styles.receiptBodyDetailGroups}`}>
                <div className={`${styles.receiptBodyDetailItem}`}>
                  <p className={styles.receiptBodyDetailItemTitle}>Specialist</p>
                  <p className={styles.receiptBodyDetailItemValue}>{data.staff.name ?? '-'}</p>
                </div>
                <div className={`${styles.receiptBodyDetailItem}`}>
                  <p className={styles.receiptBodyDetailItemTitle}>Total Duration</p>
                  <p className={styles.receiptBodyDetailItemValue}>{durationFormatter(duration) ?? 0}</p>
                </div>
              </div>
            </div>
            <div className={`${styles.divider}`}></div>
            <div className={`${styles.receiptBodyServices}`}>
              {data.many_booking_service.map((item: any, index: number) => {
                return (
                  <div className={`${styles.receiptBodyServicesItem}`} key={index}>
                    <div className={`${styles.receiptBodyServicesItemName}`}>
                      <p className={styles.receiptBodyServicesItemTitle}>{item.one_partner_service.name_service ?? '-'}</p>
                      <p className={styles.receiptBodyServicesItemDuration}>{item.range_time ?? '-'} <span className={styles.divider}></span> {durationFormatter(item.one_partner_service.duration) ?? 0}</p>
                    </div>
                    <div className={`${styles.receiptBodyServicesItemPrice}`}>
                      <p className={styles.receiptBodyServicesItemPriceValue}>£{item.one_partner_service.price.toFixed(2) ?? '0.00'}</p>
                    </div>
                  </div>
                )
              })}
            </div>
            <div className={`${styles.receiptBodyNotes}`}>
              <p className={styles.receiptBodyNotesDetail}>{data.comment ?? '-'}</p>
            </div>
            <div className={`${styles.divider}`}></div>
            <div className={`${styles.receiptBodyTotal}`}>
              <div className={`${styles.receiptBodyTotalInner}`}>
                <p className={`${styles.receiptBodyTotalDetail}`}>Subtotal</p>
                <p className={`${styles.receiptBodyTotalDetail}`}>£{data.total_booking.toFixed(2) ?? '0.00'}</p>
              </div>
              {appliedDiscount > 0 && (
                <div className={`${styles.receiptBodyTotalInner}`}>
                  <p className={`${styles.receiptBodyTotalDetail}`}>Discount</p>
                  <p className={`${styles.receiptBodyTotalDetail}`}>-£{appliedDiscount.toFixed(2)}</p>
                </div>
              )}
              <div className={`${styles.receiptBodyTotalInner}`}>
                <p className={`${styles.receiptBodyTotalDetail}`}>Tax</p>
                <p className={`${styles.receiptBodyTotalDetail}`}>£{((data.total_payment - appliedDiscount) - data.total_booking).toFixed(2) ?? '0.00'}</p>
              </div>
              <div className={`${styles.receiptBodyTotalInner}`}>
                <p className={`${styles.receiptBodyTotalName}`}>Total</p>
                <p className={`${styles.receiptBodyTotalValue}`}>£{(data.total_payment - appliedDiscount).toFixed(2) ?? '0.00'}</p>
              </div>
            </div>
          </div>
          <div className={`${styles.receiptFooter}`}>
            <p>© 2024 Kyue. All Rights Reserved</p>
          </div>
        </main>
      </div>
      {/* End Of : Receipt PDF  */}
      {/* Start Of : Modal Payment Method  */}
      <Modal onEnter={() => setMollieMethodEntered(true)} onExit={() => setMollieMethodEntered(false)} show={ModalPaymentMethod} onHide={handleModalPaymentMethodClose} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.ModalPaymentMethod}`}
        contentClassName={`${styles.ModalPaymentMethodContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.ModalPaymentMethodWrapper}`}>
          <div className={styles.modalHeader}>
            <h4>Payment Method</h4>
            <button className={styles.modalClose} onClick={() => { handleModalPaymentMethodClose() }}>
              <IconXMark className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <form id="paymentMethodForm" className={`${styles.modalContentPaymentMethod}`}>
              <div className={`${styles.modalContentPaymentMethodItem} ${styles.modalBookingInformation}`}>
                <p className={styles.modalContentPaymentMethodItemTitle}>Booking Information</p>
                <div className={styles.modalBookingInformationGroups}>
                  <div className={styles.modalBookingInformationItem}>
                    <label className={styles.modalBookingInformationItemLabel} htmlFor="FirstName">First Name</label>
                    <input className={styles.modalBookingInformationItemInput} type="text" defaultValue={userProfile.firstname} id="FirstName" name="FirstName" placeholder="First Name" autoComplete="off" />
                  </div>
                  <div className={styles.modalBookingInformationItem}>
                    <label className={styles.modalBookingInformationItemLabel} htmlFor="LastName">Last Name</label>
                    <input className={styles.modalBookingInformationItemInput} type="text" defaultValue={userProfile.lastname} id="LastName" name="LastName" placeholder="Last Name" autoComplete="off" />
                  </div>
                </div>
                <div className={styles.modalBookingInformationItem}>
                  <label className={styles.modalBookingInformationItemLabel} htmlFor="PhoneNumber">Phone Number</label>
                  <input className={styles.modalBookingInformationItemInput} type="text" defaultValue={userProfile.phone} id="PhoneNumber" name="PhoneNumber" placeholder="Phone Number" autoComplete="off" />
                </div>
                <div className={styles.modalBookingInformationItem}>
                  <label className={styles.modalBookingInformationItemLabel} htmlFor="EmailAddress">Email Address</label>
                  <input className={styles.modalBookingInformationItemInput} type="text" defaultValue={userProfile.email} id="EmailAddress" name="EmailAddress" placeholder="Email Address" autoComplete="off" />
                </div>
              </div>
              <div className={`${styles.modalContentPaymentMethodItem} ${styles.modalSelectPayment}`}>
                <p className={styles.modalContentPaymentMethodItemTitle}>Select Payment</p>
                <div className={styles.modalSelectPaymentGroups}>
                  <div className={styles.modalSelectPaymentItem}>
                    {/* <Link href="#" className={`${styles.modalSelectPaymentItemLabel}  ${styles.modalSelectPaymentItemLabelLink} ${styles.disabled}`} onClick={(e) => { e.preventDefault(); handleModalPaymentMethodClose(); handleModalCreditCardShow() }}> */}
                    <Link href="#" className={`${styles.modalSelectPaymentItemLabel}  ${styles.modalSelectPaymentItemLabelLink} ${styles.disabled}`}>
                      <div className={styles.modalSelectPaymentItemIcon}>
                        <IconCreditCard className={`svgr-icon ${styles.modalSelectPaymentItemIconSrc} ${styles.IconCreditCard}`} />
                      </div>
                      <div className={styles.modalSelectPaymentItemDetail}>
                        <p className={styles.modalSelectPaymentItemDetailTitle}>Credit Card</p>
                      </div>
                      <p className={styles.modalSelectPaymentItemDetailTitle}>(available soon)</p>
                      {/* <IconCaretRight className={`svgr-icon ${styles.modalSelectPaymentItemIconLink} ${styles.IconCaretRight}`} /> */}
                    </Link>
                  </div>
                  <div className={styles.modalSelectPaymentItem}>
                    <input type="radio" id="ApplePay" name="selectPayment" value="ApplePay" disabled />
                    <label className={`${styles.modalSelectPaymentItemLabel} ${styles.disabled}`} htmlFor="ApplePay">
                      <div className={styles.modalSelectPaymentItemIcon}>
                        <IconApplePay className={`svgr-icon ${styles.modalSelectPaymentItemIconSrc} ${styles.IconApplePay}`} />
                      </div>
                      <div className={styles.modalSelectPaymentItemDetail}>
                        <p className={styles.modalSelectPaymentItemDetailTitle}>Apple Pay</p>
                      </div>
                      <p className={styles.modalSelectPaymentItemDetailTitle}>(available soon)</p>
                      {/* <div className={styles.modalSelectPaymentItemRadio}>
                      </div> */}
                    </label>
                  </div>
                  <div className={styles.modalSelectPaymentItem}>
                    <input type="radio" id="payVenue" name="selectPayment" value="4" onChange={changePayment} checked={selectedPaymentMethod == 4} />
                    <label className={styles.modalSelectPaymentItemLabel} htmlFor="payVenue">
                      <div className={styles.modalSelectPaymentItemIcon}>
                        <IconMoney className={`svgr-icon ${styles.modalSelectPaymentItemIconSrc} ${styles.IconMoney}`} />
                      </div>
                      <div className={styles.modalSelectPaymentItemDetail}>
                        <p className={styles.modalSelectPaymentItemDetailTitle}>Pay in Cash</p>
                      </div>
                      <div className={styles.modalSelectPaymentItemRadio}>
                      </div>
                    </label>
                  </div>
                </div>
                <Button type="button" variant="dark" id="paymenMethodFormSubmit" className={`${styles.bookingConfrimButton}`} onClick={handleModalPaymentMethodClose}>Confirm</Button>
              </div>
            </form>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Payment Method  */}


      {/* Start Of : Modal Credit Card  */}
      <Modal onEnter={() => setMollieCreditEntered(true)} onExit={() => setMollieCreditEntered(false)} show={ModalCreditCard} onHide={handleModalCreditCardClose} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.ModalCreditCard}`}
        contentClassName={`${styles.ModalCreditCardContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.ModalCreditCardWrapper}`}>
          <div className={styles.modalHeader}>
            <h4>Payment Method</h4>
            <button className={styles.modalClose} onClick={() => { handleModalCreditCardClose() }}>
              <IconXMark className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentCreditCard}`}>
              <Link href="#" onClick={(e) => { e.preventDefault(); handleModalCreditCardClose(); handleModalPaymentMethodShow() }} className={`${styles.modalContentCreditCardHeader}`}>
                <div className={styles.bookingHeaderBack}>
                  <IconArrowLeft className={`svgr-icon ${styles.IconArrowLeft}`} />
                </div>
                <p className={styles.modalContentCreditCardHeaderTitle}>Credit Card / Debit</p>
              </Link>
              <form id="creditCardForm" className={`${styles.modalContentCreditCardContent} mollie-form`}>
                <p className={styles.modalContentCreditCardContentTitle}>Card Information</p>
                <div className={`${styles.modalContentCreditCardGroups}`}>
                  <div className={`${styles.modalContentCreditCardItem}`}>
                    <label className={styles.modalContentCreditCardItemLabel} htmlFor="CreditCardHolder">Name on Card</label>
                    <div className={styles.modalContentCreditCardItemGroup}>
                      <div id="CreditCardHolder"></div>
                      <p id="CreditCardHolderError" className="field-error" role="alert"></p>
                    </div>
                  </div>
                  <div className={`${styles.modalContentCreditCardItem}`}>
                    <label className={styles.modalContentCreditCardItemLabel} htmlFor="CreditCardNumber">Card Information
                      <div className={styles.modalContentCreditCardItemLabelIcon}>
                        <IconVisa className={`svgr-icon ${styles.IconVisa}`} />
                        <IconMasterCard className={`svgr-icon ${styles.IconMasterCard}`} />
                      </div>
                    </label>
                    <div className={styles.modalContentCreditCardItemGroup}>
                      <div id="CreditCardNumber"></div>
                      <p id="CreditCardNumberError" className="field-error"></p>
                    </div>
                    <div className={styles.modalContentCreditCardItemMonthCVC}>
                      <div className={`${styles.modalContentCreditCardItem}`}>
                        <label className={styles.modalContentCreditCardItemLabel} htmlFor="CreditCardExpiry">Expiry date</label>
                        <div>
                          <div id="CreditCardExpiry"></div>
                          <p id="CreditCardExpiryError" className="field-error"></p>
                        </div>
                      </div>
                      <div className={`${styles.modalContentCreditCardItem}`}>
                        <label className={styles.modalContentCreditCardItemLabel} htmlFor="CreditCardVerification">CVC</label>
                        <div>
                          <div id="CreditCardVerification"></div>
                          <p id="CreditCardVerificationError" className="field-error"></p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div id="form-error" className="field-error" role="alert"></div>
                  <div className={`${styles.modalContentCreditCardItem}`}>
                    <Button type="submit" variant="dark" id="creditCardFormSubmit" className={`${styles.bookingConfrimButton}`}>Confirm</Button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Credit Card  */}


      {/* Start Of : Modal Success Checkout  */}
      <Modal show={ModalSuccess} onHide={handleModalSuccessClose} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.ModalSuccess}`}
        contentClassName={`${styles.ModalSuccessContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.ModalSuccessWrapper}`}>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentSuccess}`}>
              <div className={`${styles.modalContentSuccessHeader}`}>
                <IconCheckoutSuccess className={`svgr-icon ${styles.IconCheckoutSuccess}`} />
                <div className={styles.modalContentSuccessHeaderContent}>
                  <h4 className={styles.modalContentSuccessHeaderTitle}>Your appointment has been booked!</h4>
                  <p className={styles.modalContentSuccessHeaderSubtitle}>You have finished booking</p>
                </div>
              </div>
              <div className={`${styles.modalContentSuccessContentWrapper}`}>
                <div className={`${styles.modalContentSuccessContent}`}>
                  <div className={`${styles.modalContentSuccessContentHeader}`}>
                    <p className={styles.modalContentSuccessContentHeaderTitle}>{datetime ?? '-'}</p>
                    <div className={styles.modalContentSuccessContentHeaderBookingRef}>
                      <p className={styles.modalContentSuccessContentHeaderText}>Booking ref:</p>
                      <p className={styles.modalContentSuccessContentHeaderValue}>#{data.booking_code}</p>
                    </div>
                  </div>
                  <div className={`${styles.divider}`}></div>
                  <div className={`${styles.modalContentSuccessContentDetail}`}>
                    <div className={`${styles.modalContentSuccessContentDetailHeader}`}>
                      <div className={styles.modalContentSuccessContentDetailHeaderPlace}>
                        <Image src={data.partner.profile_icon} width={100} height={100} alt="salon" className={styles.modalContentSuccessContentDetailHeaderPlaceSrc} />
                        <p className={styles.modalContentSuccessContentDetailHeaderPlaceName}>{data.partner.company_name ?? '-'}</p>
                      </div>
                      <div className={styles.modalContentSuccessContentDetailHeaderBadge}>
                        {data.status === 0 ? (
                          <p className={`${styles.modalContentSuccessContentDetailHeaderBadgeValue} ${styles.waiting}`}>
                            Waiting Payment
                          </p>
                        ) : (data.status === 1 ? (
                          <p className={`${styles.modalContentSuccessContentDetailHeaderBadgeValue} ${styles.waiting}`}>
                            Need Acc
                          </p>
                        ) : (data.status === 2 ? (
                          <p className={`${styles.modalContentSuccessContentDetailHeaderBadgeValue} ${styles.primary}`}>
                            Confirmed
                          </p>
                        ) : (data.status === 4 ? (
                          <p className={`${styles.modalContentSuccessContentDetailHeaderBadgeValue} ${styles.canceled}`}>
                            Canceled
                          </p>
                        ) : (
                          <p className={`${styles.modalContentSuccessContentDetailHeaderBadgeValue} ${styles.success}`}>
                            Completed
                          </p>
                        ))))}
                      </div>
                    </div>
                    <div className={`${styles.modalContentSuccessContentDetailGroups}`}>
                      <div className={`${styles.modalContentSuccessContentDetailItem}`}>
                        <p className={styles.modalContentSuccessContentDetailItemTitle}>Specialist</p>
                        <p className={styles.modalContentSuccessContentDetailItemValue}>{data.staff.name ?? '-'}</p>
                      </div>
                      <div className={`${styles.modalContentSuccessContentDetailItem}`}>
                        <p className={styles.modalContentSuccessContentDetailItemTitle}>Total Duration</p>
                        <p className={styles.modalContentSuccessContentDetailItemValue}>{durationFormatter(duration) ?? 0}</p>
                      </div>
                    </div>
                  </div>
                  <div className={`${styles.divider}`}></div>
                  <div className={`${styles.modalContentSuccessContentServices}`}>
                    {data.many_booking_service.map((item: any, index: number) => {
                      return (
                        <div className={`${styles.modalContentSuccessContentServicesItem}`} key={index}>
                          <div className={`${styles.modalContentSuccessContentServicesItemName}`}>
                            <p className={styles.modalContentSuccessContentServicesItemTitle}>{item.one_partner_service.name_service ?? '-'}</p>
                            <p className={styles.modalContentSuccessContentServicesItemDuration}>{item.range_time ?? '-'} <span className={styles.divider}></span> {durationFormatter(item.one_partner_service.duration) ?? 0}</p>
                          </div>
                          <div className={`${styles.modalContentSuccessContentServicesItemPrice}`}>
                            <p className={styles.modalContentSuccessContentServicesItemPriceValue}>£{item.one_partner_service.price.toFixed(2) ?? '0.00'}</p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                  <div className={`${styles.modalContentSuccessContentNotes}`}>
                    <p className={styles.modalContentSuccessContentNotesDetail}>{data.comment ?? '-'}</p>
                  </div>
                  <div className={`${styles.divider}`}></div>
                  <div className={`${styles.modalContentSuccessContentTotal}`}>
                    <p className={`${styles.modalContentSuccessContentTotalName}`}>Total</p>
                    <p className={`${styles.modalContentSuccessContentTotalValue}`}>£{data.total_payment.toFixed(2) ?? '0.00'}</p>
                  </div>
                </div>
              </div>
              <div className={`${styles.modalContentSuccessFooter}`}>
                <Button href={"/account/bookings"} variant="dark" className={`${styles.modalContentSuccessButton} ${styles.modalContentSuccessButtonViewBookings}`}>View my Bookings</Button>
                <Link href="#" className={`${styles.modalContentSuccessDownloadInvoice}`} onClick={() => handlePrint()} >
                  <IconDownloadSimple className={`svgr-icon ${styles.modalContentSuccessDownloadInvoiceIcon} ${styles.IconDownloadSimple}`} />
                  Get PDF Invoice
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Success Checkout  */}
      <Script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js" />
      <Script type="text/javascript" src="https://js.mollie.com/v1/mollie.js" />
      <Script type="text/javascript" src="/js/molliePayment.js" onReady={() => setMollieInitialized(true)} />

    </InnerLayout>
  )
}

export default Page
