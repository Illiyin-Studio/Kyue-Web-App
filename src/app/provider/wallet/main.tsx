'use client'

import React, { useState, useEffect, useRef, Fragment } from "react"
import { Button, Container, Row, Col, Tab, Tabs, Nav, Modal } from 'react-bootstrap'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'
import Dropdown from 'react-bootstrap/Dropdown';
import DropdownButton from 'react-bootstrap/DropdownButton';
import styles from './page.module.scss'
import RecentTransactionPeople1 from '@/assets/images/illustration/service-provider-wallet-1.png'
import RecentTransactionPeople2 from '@/assets/images/illustration/service-provider-wallet-2.png'
import IconDollar from '@/assets/images/icons/icon-dollar-2.svg'
import IconCreditCard from '@/assets/images/icons/icon-credit-card-outline.svg'
import IconXMark from '@/assets/images/icons/icon-x-mark.svg'
import ArrowUpRight from '@/assets/images/icons/ArrowUpRight.svg'
import defaultProfileImage from '@/assets/images/default-profile.jpg'

// Chart Js
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { TransactionHistoryItem, Wallet } from "./types"
import { Session } from "next-auth"
import { callAPI } from "@/lib/axiosHelper"
import moment from "moment"
import { euroFormatter } from "@/lib/currencyHelper"

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);


interface Props {
  session: Session
}

const Page = ({ session }: Props) => {
  //for modal pop up Filter
  const [ModalWithdrawal, setModalWithdrawal] = useState(false);
  const handleModalWithdrawalClose = () => setModalWithdrawal(false);
  const handleModalWithdrawalShow = () => setModalWithdrawal(true);

  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')
  const [data, setData] = useState<Wallet | null>()

  const fetchData = async () => {
    setError('')
    setLoading(true)

    // Prepare our payload
    const payload = {
      id_partner: session.user.id
    }

    // Let's hit the API
    const { ok, data, error } = await callAPI('/partner-wallet/show', 'POST', payload, true)

    if (ok) setData(data as Wallet)
    else setError(error || 'Unknown error')

    setLoading(false)
  }

  useEffect(() => {
    fetchData()
  }, [])


  return (
    <>
      {/* Start of : Main Service Wallet Content */}
      <section className={styles.mainContent}>
        <div className={styles.leftMainContent}>
          {loading ? (
            <div className={styles.leftMainContentTop}>
              <div className={`${styles.loadingState}`} style={{ margin: 0, padding: 0, alignItems: 'start', textAlign: 'left' }}>
                <p>Please wait while we fetch your balance, they'll be here shortly.</p>
              </div>
            </div>
          ) : (error ? (
            <div className={styles.leftMainContentTop}>
              <div className={`${styles.loadingState}`} style={{ margin: 0, padding: 0, alignItems: 'start', textAlign: 'left' }}>
                <p>Please try refreshing the page, and we'll have your data back on track soon!</p>
              </div>
            </div>
          ) : (
            <>
              {(() => {
                const percentage: number = (data?.balance && data?.prev_balance) ? ((((data?.balance || 0) - (data?.prev_balance || 0)) / data?.prev_balance || 0) * 100) : 0

                return (
                  <div className={styles.leftMainContentTop}>
                    <div className={styles.leftMainContentTopWallet}>
                      <div className={styles.leftMainContentTopBalance} style={{ alignItems: 'start' }}>
                        <p>Your Balance</p>
                        <div className={styles.leftMainContentTopCurrency}>£<span className={styles.leftMainContentTopPrice}>{euroFormatter(data?.balance || 0)}</span></div>
                      </div>
                      {!!percentage && (
                        <div className={`${styles.leftMainContentTopGrowth} ${!(percentage >= 0) ? styles.down : ''}`}>
                          <div className={styles.leftMainContentTopGrowthIcon}>
                            <ArrowUpRight className={`svgr-icon ${styles.growthIcon}`} />
                          </div>
                          <p>{parseFloat(percentage.toFixed(2))}% (£{euroFormatter(data?.prev_balance || 0)})</p>
                        </div>
                      )}
                    </div>
                    <button className={`btn btn-md btn-babyblue-20 ${styles.leftMainContentTopButton}`} onClick={(e) => { e.preventDefault(); handleModalWithdrawalShow(); }}>Withdraw</button>
                  </div>
                )
              })()}
            </>
          ))}
          <Cashflow session={session} />
        </div>
        <TransactionHistory loading={loading} error={error} histories={data?.transaction_history || []} />
      </section >
      {/* End of : Main Service Wallet Content */}

      {/* Start Of : Modal Withdrawal  */}
      {!!data && (
        <WithdrawalModal
          show={ModalWithdrawal}
          onHide={handleModalWithdrawalClose}
          balance={data?.balance || 0}
          session={session}
          successCallback={fetchData}
        />
      )}
      {/* End Of : Modal Withdrawal  */}
    </>
  )
}


interface CashflowData {
  total_earning: number,
  earning_per_day:
  {
    earning_credit: number,
    earning_apple: number,
    earning_google: number,
    earning_cash: number,
    day: number,
    date: string,
    formatted_date: string
  }[]
}

interface PeriodOption {
  label: string
  startDate: Date
  endDate: Date
}

interface PaymentOption {
  key: string
  label: string
}

const Cashflow = ({ session }: Props) => {
  const periodOptions: PeriodOption[] = [
    {
      label: 'This Week',
      startDate: moment().startOf('week').toDate(),
      endDate: moment().endOf('week').toDate(),
    },
    {
      label: 'Last Week',
      startDate: moment().subtract(1, 'weeks').startOf('week').toDate(),
      endDate: moment().subtract(1, 'weeks').endOf('week').toDate(),
    },
    {
      label: 'This Month',
      startDate: moment().startOf('month').toDate(),
      endDate: moment().endOf('month').toDate(),
    },
    {
      label: 'Last Month',
      startDate: moment().subtract(1, 'months').startOf('month').toDate(),
      endDate: moment().subtract(1, 'months').endOf('month').toDate(),
    }
  ]

  const paymentOptions: PaymentOption[] = [
    {
      key: 'all',
      label: 'All',
    },
    {
      key: 'apple',
      label: 'Apple Pay',
    },
    {
      key: 'google',
      label: 'Google Pay',
    },
    {
      key: 'credit',
      label: 'Credit Card',
    },
    {
      key: 'cash',
      label: 'Cash',
    },
  ]

  const [data, setData] = useState<CashflowData | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')

  const [selectedPeriod, setSelectedPeriod] = useState<PeriodOption>(periodOptions[2])
  const [selectedPayment, setSelectedPayment] = useState<PaymentOption>(paymentOptions[0])

  useEffect(() => {
    (async () => {
      setError('')
      setLoading(true)

      // Prepare our payload
      const payload = {
        id_partner: session.user.id,
        start_date: moment(selectedPeriod.startDate).format('YYYY-MM-DD'),
        end_date: moment(selectedPeriod.endDate).format('YYYY-MM-DD')
      }

      // Let's hit the API
      const { ok, data, error } = await callAPI('/partner-wallet/cashflow', 'POST', payload, true)

      if (ok && data) setData(data as CashflowData)
      else setError(error || 'Unknown error')

      setLoading(false)
    })()
  }, [selectedPeriod])

  const cartOptions = {
    maintainAspectRatio: false,
    responsive: true,
    locale: 'en',
    scales: {
      x: {
        ticks: {
          fontFamily: "Outfit",
          color: '#959EAE',
        },
        grid: { display: false }
      },
      y: {
        ticks: {
          fontFamily: "Outfit",
          color: '#959EAE',
          stepSize: 200,
          maxTicksLimit: 6,
          callback: function (value: any, index: any, values: any) {
            return '€' + value;
          }
        },
        beginAtZero: true,
        grid: { display: false }
      }
    },

    plugins: {
      legend: {
        display: false,
        position: 'bottom' as const,
      },
      title: {
        display: false,
        text: 'Chart.js Line Chart',
      },
      customCanvasBackgroundColor: {
        color: 'lightGreen',
      }
    },
  };

  const cartData = {
    labels: data?.earning_per_day.length ? data?.earning_per_day.filter(({ date }) => moment(date).isSameOrAfter(selectedPeriod.startDate) && moment(date).isSameOrBefore(selectedPeriod.endDate)).map(({ formatted_date }) => formatted_date) : [],
    datasets: [
      ...(['all', 'apple'].includes(selectedPayment.key) ? [{
        label: 'Apple Pay',
        data: data?.earning_per_day.length ? data?.earning_per_day.filter(({ date }) => moment(date).isSameOrAfter(selectedPeriod.startDate) && moment(date).isSameOrBefore(selectedPeriod.endDate)).map(({ earning_apple }) => earning_apple) : [],
        borderColor: '#66C1EE',
        pointRadius: 0,
        borderWidth: 1.5,
      }] : []),
      ...(['all', 'google'].includes(selectedPayment.key) ? [{
        label: 'Google Pay',
        data: data?.earning_per_day.length ? data?.earning_per_day.filter(({ date }) => moment(date).isSameOrAfter(selectedPeriod.startDate) && moment(date).isSameOrBefore(selectedPeriod.endDate)).map(({ earning_google }) => earning_google) : [],
        borderColor: '#6F7DF5',
        pointRadius: 0,
        borderWidth: 1.5,
      }] : []),
      ...(['all', 'credit'].includes(selectedPayment.key) ? [{
        label: 'Credit Card',
        data: data?.earning_per_day.length ? data?.earning_per_day.filter(({ date }) => moment(date).isSameOrAfter(selectedPeriod.startDate) && moment(date).isSameOrBefore(selectedPeriod.endDate)).map(({ earning_credit }) => earning_credit) : [],
        borderColor: '#FD964B',
        pointRadius: 0,
        borderWidth: 1.5,
      }] : []),
      ...(['all', 'cash'].includes(selectedPayment.key) ? [{
        label: 'Cash',
        data: data?.earning_per_day.length ? data?.earning_per_day.filter(({ date }) => moment(date).isSameOrAfter(selectedPeriod.startDate) && moment(date).isSameOrBefore(selectedPeriod.endDate)).map(({ earning_cash }) => earning_cash) : [],
        borderColor: '#2DC19D',
        pointRadius: 0,
        borderWidth: 1.5,
      }] : []),
    ],
  }


  return (
    <div className={styles.leftMainContentBottomWrap}>
      <p className={styles.leftMainContentBottomDesc}>{loading ? 'Loading your cashflow...' : (error ? 'Oops, we hit a snag!' : 'Cashflow Analytics')}</p>
      <div className={styles.leftMainContentBottom}>
        {loading ? (
          <div className={`${styles.loadingState}`} style={{ margin: 0, padding: 0, alignItems: 'start', textAlign: 'left' }}>
            <p>Please wait while we fetch your cashflow, they'll be here shortly.</p>
          </div>
        ) : (error ? (
          <div className={`${styles.loadingState}`} style={{ margin: 0, padding: 0, alignItems: 'start', textAlign: 'left' }}>
            <p>Please try refreshing the page, and we'll have your data back on track soon!</p>
          </div>
        ) : (
          <>
            <div className={styles.leftMainContentBottomWallet}>
              <div className={styles.leftMainContentBottomEarned}>
                <p>Total Earned : </p>
                <p className={styles.leftMainContentBottomEarnedValue}>£{data?.total_earning || 0}</p>
              </div>
              {/* <button className={`btn btn-lg btn-babyblue-20 ${styles.leftMainContentBottomButton}`}>View Wallet</button> */}
            </div>
            <div className={styles.leftMainContentBottomChart}>
              <div className={styles.leftMainContentBottomChartHeader}>
                <div className={styles.leftMainContentBottomChartDropwdown}>
                  <p>Period</p>
                  <DropdownButton id="dropdown-basic-button" className={styles.leftMainContentBottomChartToggle} title={selectedPeriod.label}>
                    {periodOptions.map((period, index) => (
                      <Dropdown.Item key={`cashflow-filter-period-${index}`} onClick={() => setSelectedPeriod(period)}>{period.label}</Dropdown.Item>
                    ))}
                  </DropdownButton>
                </div>
                <div className={styles.leftMainContentBottomChartDropwdown}>
                  <p>Payment Type</p>
                  <DropdownButton id="dropdown-basic-button" className={styles.leftMainContentBottomChartToggle} title={selectedPayment.label}>
                    {paymentOptions.map((payment, index) => (
                      <Dropdown.Item key={`cashflow-filter-payment-${index}`} onClick={() => setSelectedPayment(payment)}>{payment.label}</Dropdown.Item>
                    ))}
                  </DropdownButton>
                </div>
              </div>
              <Line options={cartOptions} data={cartData} height={212} className={styles.leftMainContentBottomChartContent} />
              <div className={styles.leftMainContentBottomChartType}>
                {['all', 'apple'].includes(selectedPayment.key) && (
                  <div className={styles.leftMainContentBottomChartItem1}>
                    <div className={styles.leftMainContentBottomChartItemRounded1}></div>
                    <p className={styles.leftMainContentBottomChartItem1}>Apple Pay</p>
                  </div>
                )}
                {['all', 'google'].includes(selectedPayment.key) && (
                  <div className={styles.leftMainContentBottomChartItem2}>
                    <div className={styles.leftMainContentBottomChartItemRounded2}></div>
                    <p className={styles.leftMainContentBottomChartItem2}>Google Pay</p>
                  </div>
                )}
                {['all', 'credit'].includes(selectedPayment.key) && (
                  <div className={styles.leftMainContentBottomChartItem3}>
                    <div className={styles.leftMainContentBottomChartItemRounded3}></div>
                    <p className={styles.leftMainContentBottomChartItem3}>Credit Card</p>
                  </div>
                )}
                {['all', 'cash'].includes(selectedPayment.key) && (
                  <div className={styles.leftMainContentBottomChartItem4}>
                    <div className={styles.leftMainContentBottomChartItemRounded4}></div>
                    <p className={styles.leftMainContentBottomChartItem4}>Cash</p>
                  </div>
                )}
              </div>
            </div>
          </>
        ))}
      </div>
    </div>
  )
}


interface TransactionHistoryProps {
  loading: boolean
  error: string
  histories: TransactionHistoryItem[]
}

const TransactionHistory = ({ loading, error, histories }: TransactionHistoryProps) => {
  const [data, setData] = useState<{ [key: string]: TransactionHistoryItem[] }>({})

  useEffect(() => {
    const formattedData: { [key: string]: TransactionHistoryItem[] } = {}

    histories.map((history) => {
      const date = history.trasnsaction_date
      const formattedDate = moment(date).isValid() ? moment(date).format('MMM D, YYYY') : date

      formattedData[formattedDate] = [...(formattedData?.[formattedDate] || []), history]
    })

    setData(formattedData)
  }, [histories])



  return (
    <div className={styles.rightMainContentBottomWrap}>
      <p className={styles.rightMainContentBottomDesc}>{loading ? 'Loading your transactions...' : (error ? 'Oops, we hit a snag!' : 'Recent Trancastions')}</p>
      {loading ? (
        <div className={`${styles.loadingState}`} style={{ margin: 0, padding: 0, alignItems: 'start', textAlign: 'left' }}>
          <p>Please wait while we fetch your transactions, they'll be here shortly.</p>
        </div>
      ) : (error ? (
        <div className={`${styles.loadingState}`} style={{ margin: 0, padding: 0, alignItems: 'start', textAlign: 'left' }}>
          <p>Please try refreshing the page, and we'll have your data back on track soon!</p>
        </div>
      ) : (!!Object.keys(data).length ? (
        <div className={styles.rightMainContentBottom}>
          {Object.keys(data).map((key, index) => (
            <Fragment key={`transaction-history-${index}`}>
              {index !== 0 && (
                <div className={styles.rightMainContentBottomSeparator}></div>
              )}
              <p>{key}</p>
              {data[key].map(({ trasnsaction_date, trasnsaction_time, booking, amount }, historyIndex) => (
                <div key={`transaction-history-${index}-${historyIndex}`} className={styles.rightMainContentBottomItem}>
                  <div className={styles.rightMainContentBottomItemDesc}>
                    {!!booking ? (
                      <div className={styles.rightMainContentBottomItemImage}>
                        <Image src={booking?.customer?.profile_icon || defaultProfileImage} priority={true} placeholder='empty' alt='' width={100} height={100} />
                      </div>
                    ) : (
                      <div className={styles.rightMainContentBottomItemIcon}>
                        <IconDollar />
                      </div>
                    )}
                    <div className={styles.rightMainContentBottomItemInfo}>
                      <p className={styles.rightMainContentBottomItemInfoMinus} style={{ textTransform: 'capitalize' }}>{!!booking ? booking?.customer?.fullname || 'Unknown Name' : 'Card Withdrawal'}</p>
                      <div className={styles.rightMainContentBottomItemDate}>
                        <p>{moment(trasnsaction_date).isValid() ? moment(trasnsaction_date).format('MMM D, YYYY') : trasnsaction_date}</p>
                        <div className={styles.rightMainContentBottomItemRounded}></div>
                        <p>{trasnsaction_time}</p>
                      </div>
                    </div>
                  </div>
                  {!!booking ? (
                    <p className={styles.rightMainContentBottomItemInfoIncrease}>+£{(booking?.total_payment || 0).toFixed(2)}</p>
                  ) : (
                    <p className={styles.rightMainContentBottomItemInfoMinus}>-£{euroFormatter(amount || 0)}</p>
                  )}
                </div>
              ))}
            </Fragment>
          ))}
        </div>
      ) : (
        <div className={`${styles.loadingState}`} style={{ margin: 0, padding: 0, alignItems: 'start', textAlign: 'left' }}>
          <p>There's no transactions found.</p>
        </div>
      )))}
    </div>
  )
}

interface WithdrawalModalProps {
  show: boolean
  onHide: () => void
  balance: number
  session: Session
  successCallback?: () => void
}

const WithdrawalModal = ({ show, onHide, balance, session, successCallback }: WithdrawalModalProps) => {
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>('')

  const [currentStep, setCurrentStep] = useState<'options' | 'form' | 'confirmation'>('options')

  const [selectedOption, setSelectedOption] = useState<'debit' | null>()

  const [cardNumber, setCardNumber] = useState<string>('')
  const [cardName, setCardName] = useState<string>('')
  const [withdrawAmount, setWithdrawAmount] = useState<number>(0)

  const onModalHide = () => {
    onHide()
    setCurrentStep('options')
  }

  useEffect(() => {
    if (balance <= 0) {
      setError('You can\'t withdraw with £0 balance')
    }
  }, [balance])

  const onWithdraw = async () => {
    setError('')
    setLoading(true)

    // Prepare our payload
    const payload = {
      id_partner: session.user.id,
      card_number: cardNumber,
      card_holder: cardName,
      amount: withdrawAmount
    }

    // Let's hit the API
    const { ok, error } = await callAPI('/partner-wallet/request-withdraw', 'POST', payload, true)

    if (ok) {
      onModalHide()
      setCardNumber('')
      setCardName('')
      setWithdrawAmount(0)
      successCallback && successCallback()
    } else {
      setError(error || 'Unknown error')
    }

    setLoading(false)
  }


  return (
    <Modal show={show} onHide={onModalHide} animation={true} centered={true}
      dialogClassName={`${styles.modalBootstrap} ${styles.modalFilter}`}
      contentClassName={`${styles.modalFilterContainer}`} >
      <div className={`${styles.modalWrapper} ${styles.modalFilterWrapper}`}>
        <div className={styles.modalHeader}>
          <h4>Choose withdrawal method</h4>
          <button className={styles.modalClose} onClick={onModalHide}>
            <IconXMark className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark}`} />
          </button>
        </div>
        <div className={styles.modalContent}>
          {currentStep === 'options' && (
            <div className={`${styles.modalContentFilter}`}>
              <div className={`${styles.cardGroups}`}>
                <div className={`${styles.cardItems}`}>
                  <div className={`${styles.cardItemsIconWrap}`}>
                    <IconCreditCard className={`svgr-icon ${styles.cardItemsIcon} ${styles.IconXMark}`} />
                  </div>
                  <div className={`${styles.cardItemsDesc}`}>
                    <p className={`${styles.cardItemsDescHeader}`}>Debit card or Bank Account</p>
                    <div className={`${styles.cardItemsDescWrap}`}>
                      <ul>
                        <li className={`${styles.cardItemsDescValue}`}>You'll be redirected to the Stripe website</li>
                      </ul>
                      <ul>
                        <li className={`${styles.cardItemsDescValue}`}>Up to 5-7 business days to receive funds</li>
                      </ul>
                    </div>

                  </div>
                </div>
                <div className={styles.modalSelectPaymentItem}>
                  <input
                    checked={selectedOption === 'debit'}
                    onChange={(e) => e.target.checked && setSelectedOption('debit')}
                    type="radio" id="debit-card" name="selectPayment" value="debit-card" />
                  <label className={styles.modalSelectPaymentItemLabel} htmlFor="debit-card">
                    <div className={styles.modalSelectPaymentItemRadio}>
                    </div>
                  </label>
                </div>
              </div>
              <Button disabled={!selectedOption || balance <= 0} onClick={() => setCurrentStep('form')} variant="dark" className={`${styles.rescheduleSubmit}`}>Continue</Button>
            </div>
          )}
          {currentStep === 'form' && (
            <form onSubmit={(e) => {
              e.preventDefault()
              setCurrentStep('confirmation')
            }} className={`${styles.modalContentFilter}`}>
              <div className={styles.withdrawForm}>
                <div className={styles.withdrawFormItem}>
                  <label htmlFor="withdrawName" className={styles.withdrawFormLabel}>Cardholder Name</label>
                  <input
                    id="withdrawName"
                    required
                    type="text"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    className={`${styles.withdrawFormInput}`}
                    placeholder="Your Cardholder Name"
                    autoComplete="off"
                  />
                </div>
                <div className={styles.withdrawFormItem}>
                  <label htmlFor="withdrawNumber" className={styles.withdrawFormLabel}>Card Number</label>
                  <input
                    id="withdrawNumber"
                    required
                    minLength={10}
                    maxLength={19}
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value.replace(/\D/, ''))}
                    className={`${styles.withdrawFormInput}`}
                    placeholder="XXXX XXXX XXXX XXXX"
                    autoComplete="off"
                  />
                </div>
                <div className={styles.withdrawFormItem}>
                  <label htmlFor="withdrawAmount" className={styles.withdrawFormLabel}>Withdraw Amount</label>
                  <input
                    id="withdrawAmount"
                    required
                    min={0}
                    max={balance}
                    type="number"
                    value={withdrawAmount || ''}
                    onChange={(e) => setWithdrawAmount(parseFloat(e.target.value))}
                    className={`${styles.withdrawFormInput}`}
                    placeholder={`£${euroFormatter(balance || 0)}`}
                    autoComplete="off"
                  />
                </div>
              </div>

              <Button disabled={!(!!cardName && cardNumber.length && withdrawAmount > 0) || balance <= 0} type="submit" variant="dark" className={`${styles.rescheduleSubmit}`}>Process to Confirmation</Button>
            </form>
          )}
          {currentStep === 'confirmation' && (
            <div className={`${styles.modalContentFilter}`}>
              <div className={`${styles.cardWithdraw}`}>
                <div className={`${styles.cardConfirm}`}>
                  <div className={`${styles.cardConfirmIconWrap}`}>
                    <IconCreditCard className={`svgr-icon ${styles.cardConfirmIcon} ${styles.IconXMark}`} />
                  </div>
                  <div className={`${styles.cardConfirmDesc}`}>
                    <p className={`${styles.cardConfirmDescHeader}`}>{cardName}</p>
                    <p className={`${styles.cardConfirmDescDate}`}>{cardNumber.slice(0, 4)} **** **** ****</p>
                  </div>
                </div>
                <div className={`${styles.cardWithdrawSeparator}`}></div>
                <div className={`${styles.cardConfirmBottom}`}>
                  <p className={`${styles.cardConfirmBottomDesc}`}>Total</p>
                  <p className={`${styles.cardConfirmBottomPrice}`}>£{withdrawAmount}</p>
                </div>
              </div>
              <Button disabled={loading || balance <= 0} onClick={onWithdraw} variant="dark" className={`${styles.rescheduleSubmit}`}>{loading ? 'Please wait...' : 'Withdraw Balance'}</Button>
            </div>
          )}

          {error && (
            <div className={styles.formError}>{error}</div>
          )}
        </div>
      </div>
    </Modal>
  )
}

export default Page