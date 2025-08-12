'use client'

import moment from 'moment'
import Link from 'next/link'
import React, { useRef } from 'react'
import styles from '../../page.module.scss'
import Image from 'next/image'
import { useReactToPrint } from 'react-to-print'
import IconDateV2 from '@/assets/images/icons/icon-date-v2-20x20.svg'
import IconChat from '@/assets/images/icons/icon-chat-20x20.svg'
import IconXMark from '@/assets/images/icons/x-mark-20x20.svg'
import IconMoney from '@/assets/images/icons/icon-money-24x24.svg'
import IconApplePay from '@/assets/images/icons/icon-apple-pay-20x20.svg'
import IconDownload from '@/assets/images/icons/icon-download-simple.svg'
import kyueLogo from '@/assets/images/logo-kyue-small.png'

interface Props {
  item: any,
  handleModalRescheduledShow: (item: any) => void,
  handleModalCancelShow: (item: any) => void,
  handleModalProfileImageShow: (partnerData: any) => void
}

const BookingItem = ({ item, handleModalRescheduledShow, handleModalCancelShow, handleModalProfileImageShow }: Props) => {
  const durationFormatter = (input: number) => {
    const hours = Math.floor(input / 60)
    const minutes = input % 60

    let durationText
    input >= 60 ? durationText = `${hours}hr` : durationText = ''
    if (minutes > 0) durationText += ` ${minutes}min`
    return durationText
  }
  let datetimeCalendar: any = moment(item.datetime).calendar()
  const duration = moment.duration(moment(item.end_datetime).diff(item.datetime)).asMinutes()
  let mergedCalendar

  if (datetimeCalendar.includes(' at ')) {
    datetimeCalendar = datetimeCalendar.split(' at ')
    let dateCalendar = moment(item.datetime).format('DD MMM YYYY')
    mergedCalendar = `${datetimeCalendar[0] ?? '-'}, ${dateCalendar} at ${datetimeCalendar[1] ?? '-'}`
  } else {
    let dateCalendar = moment(item.datetime).format('DD MMM YYYY')
    let timeCalendar = moment(item.datetime).format('HH:mm')
    mergedCalendar = `${dateCalendar} at ${timeCalendar}`
  }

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
  const receiptRef = useRef<HTMLDivElement>(null)
  const handleDownload = useReactToPrint({
    content: () => receiptRef.current,
    documentTitle: `receipt-${item.booking_code}.pdf`,
    pageStyle
  })


  return (
    <>
      <div className={styles.myBookingsItem}>
        <div className={styles.myBookingsItemHeader}>
          <div className={styles.myBookingsItemHeaderLeft}>
            <div className={styles.myBookingsItemHeaderDate}>
              <p className={styles.myBookingsItemHeaderDateValue}>{mergedCalendar ?? "-"}</p>
            </div>
            <div className={styles.myBookingsItemHeaderBookingRef}>
              <p className={styles.myBookingsItemHeaderBookingRefLabel}>Booking Ref:</p>
              <p className={styles.myBookingsItemHeaderBookingRefValue}>#{item.booking_code}</p>
            </div>
          </div>
          <div className={styles.myBookingsItemHeaderRight}>
            <Link href="#" className={`${styles.myBookingsItemHeaderLink} ${styles.myBookingsItemHeaderLinkReschedule}`} onClick={(e) => { e.preventDefault(); handleModalRescheduledShow(item) }}>
              <IconDateV2 className={`svgr-icon ${styles.myBookingsItemHeaderRightSrc} ${styles.IconDateV2}`} />
            </Link>
            {/* <Link href="#" className={`${styles.myBookingsItemHeaderLink} ${styles.myBookingsItemHeaderLinkComment}`}>
                <IconChat className={`svgr-icon ${styles.myBookingsItemHeaderRightSrc} ${styles.IconChat}`} />
              </Link> */}
            <Link href="#" className={`${styles.myBookingsItemHeaderLink} ${styles.myBookingsItemHeaderLinkCancel}`} onClick={(e) => { e.preventDefault(); handleModalCancelShow(item) }}>
              <IconXMark className={`svgr-icon ${styles.myBookingsItemHeaderRightSrc} ${styles.IconXMark}`} />
            </Link>
          </div>
        </div>
        <div className={styles.myBookingsItemDivider}></div>
        <div className={styles.myBookingsItemContent}>
          <div className={styles.myBookingsItemContentLeft}>
            <div className={styles.checkoutContent}>
              <div className={styles.checkoutContentPlace}>
                {item.partner.profile_icon !== null ? (
                  <Image
                    src={item.partner.profile_icon}
                    width={100}
                    height={100}
                    alt="salon"
                    className={styles.checkoutContentPlaceSrc}
                    onClick={() => handleModalProfileImageShow(item.partner)}
                    style={{ cursor: 'pointer' }}
                  />
                ) : (
                  <div
                    className={styles.checkoutContentPlaceImageHandler}
                    onClick={() => handleModalProfileImageShow(item.partner)}
                    style={{ cursor: 'pointer' }}
                  >
                    <span>{item.partner.fullname.match(/\b(\w)/g)?.join('') ?? 'A'}</span>
                  </div>
                )}
                <Link href={`/salon/${item.partner.uuid}`} className={styles.checkoutContentPlaceName}>
                  {item.partner.fullname ?? '-'}
                </Link>
                {item.status === 0 ? (
                  <span className={`${styles.checkoutContentStatus} ${styles.waiting}`}>Waiting Payment</span>
                ) : (item.status === 1 ? (
                  <span className={`${styles.checkoutContentStatus} ${styles.waiting}`}>Need Acc</span>
                ) : (
                  <span className={styles.checkoutContentStatus}>Confirmed</span>
                )
                )}
              </div>
              <div className={styles.checkoutContentStaffDuration}>
                <div className={styles.checkoutContentItem}>
                  <p className={styles.checkoutContentItemTitle}>Specialist</p>
                  <p className={styles.checkoutContentItemValue}>{item.staff.name}</p>
                </div>
                <div className={styles.checkoutContentItem}>
                  <p className={styles.checkoutContentItemTitle}>Total Duration</p>
                  <p className={styles.checkoutContentItemValue}>{durationFormatter(duration) ?? '-'}</p>
                </div>
              </div>
            </div>
            <div className={styles.checkoutServices}>
              {item.booking_service.map((item_service: any, index_service: number) => (
                <div className={styles.checkoutServicesItem} key={index_service}>
                  <div className={styles.checkoutServicesItemName}>
                    <p className={styles.checkoutServicesItemTitle}>{item_service.name_service}</p>
                    <p className={styles.checkoutServicesItemDuration}>{item_service.range_time} <span className={styles.divider}></span> {durationFormatter(item_service.duration)}</p>
                  </div>
                  <div className={styles.checkoutServicesItemPrice}>
                    <p className={styles.checkoutServicesItemPriceValue}>£{item_service.price.toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.myBookingsItemDivider}></div>
          <div className={styles.myBookingsItemContentTotal}>
            <div className={styles.myBookingsItemContentTotalContent}>
              <div className={styles.myBookingsItemContentTotalContentHeader}>
                <p className={styles.myBookingsItemContentTotalContentHeaderTitle}>Total</p>
                <p className={styles.myBookingsItemContentTotalContentHeaderValue}>£{item.total_payment.toFixed(2)}</p>
              </div>
              <Link href={item.payment_type == null ? `/salon/${item.partner.uuid}/book/checkout/${item.uuid}` : '#'} className={`${styles.myBookingsItemContentTotalButton} ${styles.myBookingsItemContentTotalButtonPaid}`}>
                {item.payment_type === 2 ? (
                  <IconApplePay className={`svgr-icon ${styles.myBookingsItemContentTotalButtonIcon} ${styles.IconMoney}`} />
                ) : (
                  <IconMoney className={`svgr-icon ${styles.myBookingsItemContentTotalButtonIcon} ${styles.IconMoney}`} />
                )}
                <p>{item.payment_type === 1 ? "Paid with Credit Card" : (item.payment_type === 2 ? "Paid with Apple Pay" : (item.payment_type === 3 ? "Paid with Google Pay" : (item.payment_type === 4 ? "Pay in Cash" : "Please select payment")))}</p>
              </Link>
              <Link href="#" className={`${styles.myBookingsItemContentTotalButton} ${styles.myBookingsItemContentTotalButtonInvoice}`} onClick={() => handleDownload()}>
                <IconDownload className={`svgr-icon ${styles.myBookingsItemContentTotalButtonIcon} ${styles.IconDownload}`} />
                <p>Get PDF Invoice</p>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <ReceiptComponent data={item} refComponent={receiptRef} handleModalProfileImageShow={handleModalProfileImageShow} />
    </>
  )
}


interface ReceiptProps {
  data: any,
  refComponent: React.RefObject<HTMLDivElement>,
  handleModalProfileImageShow: (partnerData: any) => void
}

const ReceiptComponent = ({ data, refComponent, handleModalProfileImageShow }: ReceiptProps) => {
  let datetimeCalendar: any = moment(data.datetime).calendar()
  const duration = moment.duration(moment(data.end_datetime).diff(data.datetime)).asMinutes()
  let mergedCalendar

  if (datetimeCalendar.includes(' at ')) {
    datetimeCalendar = datetimeCalendar.split(' at ')
    let dateCalendar = moment(data.datetime).format('DD MMM YYYY')
    mergedCalendar = `${datetimeCalendar[0] ?? '-'}, ${dateCalendar} at ${datetimeCalendar[1] ?? '-'}`
  } else {
    let dateCalendar = moment(data.datetime).format('DD MMM YYYY')
    let timeCalendar = moment(data.datetime).format('HH:mm')
    mergedCalendar = `${dateCalendar} at ${timeCalendar}`
  }
  const durationFormatter = (input: number) => {
    const hours = Math.floor(input / 60)
    const minutes = input % 60

    let durationText
    input >= 60 ? durationText = `${hours}hr` : durationText = ''
    if (minutes > 0) durationText += ` ${minutes}min`
    return durationText
  }


  return (
    <div className={styles.receipt} id='bookingInvoice' ref={refComponent}>
      <main className={styles.receiptWrap} >
        <div className={styles.receiptHeader}>
          <div className={styles.receiptHeaderIcon}>
            <Image src={kyueLogo} alt="kyueLogo" />
          </div>
          <h1>Thanks For Your Booking!</h1>
        </div>
        <div className={`${styles.receiptBody}`}>
          <div className={`${styles.receiptBodyHeader}`}>
            <h5 className={styles.receiptBodyHeaderTitle}>{mergedCalendar ?? '-'}</h5>
            <div className={styles.receiptBodyHeaderBookingRef}>
              <p className={styles.receiptBodyHeaderText}>Booking code:</p>
              <p className={styles.receiptBodyHeaderValue}>{data.booking_code}</p>
            </div>
          </div>
          <div className={`${styles.divider}`}></div>
          <div className={`${styles.receiptBodyDetail}`}>
            <div className={`${styles.receiptBodyDetailHeader}`}>
              <div className={styles.receiptBodyDetailHeaderPlace}>
                {data.partner.profile_icon !== null ? (
                  <Image
                    src={data.partner.profile_icon}
                    width={100}
                    height={100}
                    alt="salon"
                    className={styles.checkoutContentPlaceSrc}
                    onClick={() => handleModalProfileImageShow(data.partner)}
                    style={{ cursor: 'pointer' }}
                  />
                ) : (
                  <div
                    className={styles.checkoutContentPlaceImageHandler}
                    onClick={() => handleModalProfileImageShow(data.partner)}
                    style={{ cursor: 'pointer' }}
                  >
                    <span>{data.partner.fullname.match(/\b(\w)/g)?.join('') ?? 'A'}</span>
                  </div>
                )}
                {/* <Image src={data.partner.profile_icon} width={100} height={100} alt="salon" className={styles.receiptBodyDetailHeaderPlaceSrc} /> */}
                <Link href={`/salon/${data.partner.uuid}`} className={styles.receiptBodyDetailHeaderPlaceName}>
                  {data.partner.fullname ?? '-'}
                </Link>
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
            {data.booking_service.map((item_service: any, index_service: number) => {
              return (
                <div className={`${styles.receiptBodyServicesItem}`} key={index_service}>
                  <div className={`${styles.receiptBodyServicesItemName}`}>
                    <p className={styles.receiptBodyServicesItemTitle}>{item_service.name_service ?? '-'}</p>
                    <p className={styles.receiptBodyServicesItemDuration}>{item_service.range_time ?? '-'} <span className={styles.divider}></span> {durationFormatter(item_service.duration) ?? 0}</p>
                  </div>
                  <div className={`${styles.receiptBodyServicesItemPrice}`}>
                    <p className={styles.receiptBodyServicesItemPriceValue}>£{item_service.price.toFixed(2) ?? '0.00'}</p>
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
            {/* <div className={`${styles.receiptBodyTotalInner}`}>
                <p className={`${styles.receiptBodyTotalDetail}`}>Subtotal</p>
                <p className={`${styles.receiptBodyTotalDetail}`}>£{data.total_booking.toFixed(2) ?? '0.00'}</p>
              </div>
              <div className={`${styles.receiptBodyTotalInner}`}>
                <p className={`${styles.receiptBodyTotalDetail}`}>Booking Fee</p>
                <p className={`${styles.receiptBodyTotalDetail}`}>£{(data.total_payment - data.total_booking).toFixed(2) ?? '0.00'}</p>
              </div> */}
            <div className={`${styles.receiptBodyTotalInner}`}>
              <p className={`${styles.receiptBodyTotalName}`}>Total</p>
              <p className={`${styles.receiptBodyTotalValue}`}>£{data.total_payment.toFixed(2) ?? '0.00'}</p>
            </div>
          </div>
        </div>
        <div className={`${styles.receiptFooter}`}>
          <p>© 2025 Kyue. All Rights Reserved</p>
        </div>
      </main>
    </div>
  )
}


export default BookingItem
