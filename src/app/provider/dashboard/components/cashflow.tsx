'use client'

import { Dropdown, DropdownButton } from "react-bootstrap"
import styles from "../page.module.scss"
import { Line } from "react-chartjs-2"
import { useEffect, useState } from "react"
import moment from "moment"
import { callAPI } from "@/lib/axiosHelper"
import { Session } from "next-auth"
import 'chart.js/auto'

interface Props {
  session: Session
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

const CashflowAnalytics = ({ session }: Props) => {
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
      const { ok, data, error } = await callAPI('/partner-dashboard/cashflow', 'POST', payload, true)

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
            return '£' + value;
          }
        },
        beginAtZero: true,
        grid: { display: false }
      }
    },

    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: false,
        text: 'Chart.js Line Chart',
      },
      customCanvasBackgroundColor: {
        color: 'lightGreen',
      }
    },
  }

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
    <>
      {/* Start of : Cashflow Analytics */}
      <div className={`${styles.dashboardCard} ${styles.cashflowAnalytics}`}>
        <p className={styles.dashboardCardTitle}>Cashflow Analytics</p>
        <div className={`${styles.dashboardCardContent} ${styles.cashflowAnalyticsWrapper}`}>
          <div className={styles.cashflowAnalyticsWallet}>
            <div className={styles.cashflowAnalyticsEarned}>
              <p>Total Earned : </p>
              <p className={styles.cashflowAnalyticsEarnedValue}>{data && data?.total_earning >= 0 ? `£${data?.total_earning}` : '-'}</p>
            </div>
            <button className={`btn btn-lg btn-babyblue-20 ${styles.cashflowAnalyticsButton}`}>View Wallet</button>
          </div>
          <div className={styles.cashflowAnalyticsChart} style={{ flex: 1 }}>
            <div className={styles.cashflowAnalyticsChartHeader}>
              <div className={styles.cashflowAnalyticsChartDropwdown}>
                <p>Period</p>
                <DropdownButton id="dropdown-basic-button" className={styles.cashflowAnalyticsChartToggle} title={selectedPeriod.label}>
                  {periodOptions.map((period, index) => (
                    <Dropdown.Item key={`cashflow-filter-period-${index}`} onClick={() => setSelectedPeriod(period)}>{period.label}</Dropdown.Item>
                  ))}
                </DropdownButton>
              </div>
              <div className={styles.cashflowAnalyticsChartDropwdown}>
                <p>Payment Type</p>
                <DropdownButton id="dropdown-basic-button" className={styles.cashflowAnalyticsChartToggle} title={selectedPayment.label}>
                  {paymentOptions.map((payment, index) => (
                    <Dropdown.Item key={`cashflow-filter-payment-${index}`} onClick={() => setSelectedPayment(payment)}>{payment.label}</Dropdown.Item>
                  ))}
                </DropdownButton>
              </div>
            </div>
            {loading ? (
              <div className={`${styles.loadingState}`}>
                <h6>Loading your cashflow...</h6>
                <p>Please wait while we fetch your cashflow, they'll be here shortly.</p>
              </div>
            ) : (error ? (
              <div className={`${styles.loadingState}`}>
                <h6>Oops, we hit a snag!</h6>
                <p>Please try refreshing the page, and we'll have your data back on track soon!</p>
              </div>
            ) : (
              <>
                <Line options={cartOptions} data={cartData} height={212} className={styles.cashflowAnalyticsChartContent} />
                <div className={styles.cashflowAnalyticsChartType}>
                  {['all', 'apple'].includes(selectedPayment.key) && (
                    <div className={styles.cashflowAnalyticsChartItem1}>
                      <div className={styles.cashflowAnalyticsChartItemRounded1}></div>
                      <p className={styles.cashflowAnalyticsChartItem1}>Apple Pay</p>
                    </div>
                  )}
                  {['all', 'google'].includes(selectedPayment.key) && (
                    <div className={styles.cashflowAnalyticsChartItem2}>
                      <div className={styles.cashflowAnalyticsChartItemRounded2}></div>
                      <p className={styles.cashflowAnalyticsChartItem2}>Google Pay</p>
                    </div>
                  )}
                  {['all', 'credit'].includes(selectedPayment.key) && (
                    <div className={styles.cashflowAnalyticsChartItem3}>
                      <div className={styles.cashflowAnalyticsChartItemRounded3}></div>
                      <p className={styles.cashflowAnalyticsChartItem3}>Credit Card</p>
                    </div>
                  )}
                  {['all', 'cash'].includes(selectedPayment.key) && (
                    <div className={styles.cashflowAnalyticsChartItem4}>
                      <div className={styles.cashflowAnalyticsChartItemRounded4}></div>
                      <p className={styles.cashflowAnalyticsChartItem4}>Cash</p>
                    </div>
                  )}
                </div>
              </>
            ))}
          </div>
        </div>
      </div>
      {/* End of : Cashflow Analytics */}
    </>
  )
}

export default CashflowAnalytics