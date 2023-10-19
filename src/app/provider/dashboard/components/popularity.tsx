import { Dropdown, DropdownButton } from "react-bootstrap"
import styles from "../page.module.scss"
import { Doughnut } from "react-chartjs-2"
import { useEffect, useState } from "react"
import moment from "moment"
import { callAPI } from "@/lib/axiosHelper"
import { Session } from "next-auth"

interface Props {
  session: Session
}

interface PopularityData {
  total_service: number,
  partner_service:
  {
    id_partner_service: number,
    name_service: string,
    total_popularity: number,
    percentage: string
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

const ServicesPopularity = ({ session }: Props) => {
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

  const paymentTypeInAPI: { [key: string]: number } = {
    credit: 1,
    apple: 2,
    google: 3,
    cash: 4
  }

  const [data, setData] = useState<PopularityData | null>(null)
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
        end_date: moment(selectedPeriod.endDate).format('YYYY-MM-DD'),
        ...(paymentTypeInAPI[selectedPayment.key] ? { payment_type: paymentTypeInAPI[selectedPayment.key] } : {})
      }

      // Let's hit the API
      const { ok, data, error } = await callAPI('/partner-dashboard/popularity', 'POST', payload, true)

      if (ok && data) setData(data as PopularityData)
      else setError(error || 'Unknown error')

      setLoading(false)
    })()
  }, [selectedPeriod, selectedPayment])

  const limitedData = (data?.partner_service || []).filter((_, index) => index < 5)
  const totalServicesOfLimitedData = limitedData.reduce((acc, { total_popularity }) => acc + total_popularity, 0)

  const cartItemColors = [
    '#66C1EE',
    '#6F7DF5',
    '#F47575',
    '#FD964B',
    '#2DC19D',
  ]

  const cartOptions = {
    maintainAspectRatio: false,
    responsive: true,
    scale: {},
    cutout: '85%',
    borderWidth: 0,
    borderAlign: 'inner',
    plugins: {
      legend: {
        display: false,
      },
    },
  }

  const cartData = {
    labels: limitedData.length ? limitedData.map(({ name_service }) => name_service) : [],
    datasets: [
      {
        label: 'Total Appointments',
        data: limitedData.length ? limitedData.map(({ total_popularity }) => total_popularity) : [],
        backgroundColor: limitedData.length ? limitedData.map((_, index) => {
          const colorStylesIndex = index % cartItemColors.length

          return cartItemColors[colorStylesIndex]
        }) : [],
        borderColor: limitedData.length ? limitedData.map((_, index) => {
          const colorStylesIndex = index % cartItemColors.length

          return cartItemColors[colorStylesIndex]
        }) : [],
        borderWidth: 1,
      },
    ],
  }


  return (
    <>
      {/* Start of : Service Popularity */}
      <div className={`${styles.dashboardCard} ${styles.servicePopularity}`}>
        <p className={styles.dashboardCardTitle}>Services Popularity</p>
        <div className={`${styles.dashboardCardContent}`}>
          <div className={styles.servicePopularityChart} style={{ flex: 1 }}>
            <div className={styles.servicePopularityChartHeader}>
              <div className={styles.servicePopularityChartDropwdown}>
                <p>Period</p>
                <DropdownButton id="dropdown-basic-button" className={styles.servicePopularityChartToggle} title={selectedPeriod.label}>
                  {periodOptions.map((period, index) => (
                    <Dropdown.Item key={`cashflow-filter-period-${index}`} onClick={() => setSelectedPeriod(period)}>{period.label}</Dropdown.Item>
                  ))}
                </DropdownButton>
              </div>
              <div className={styles.servicePopularityChartDropwdown}>
                <p>Payment Type</p>
                <DropdownButton id="dropdown-basic-button" className={styles.servicePopularityChartToggle} title={selectedPayment.label}>
                  {paymentOptions.map((payment, index) => (
                    <Dropdown.Item key={`cashflow-filter-payment-${index}`} onClick={() => setSelectedPayment(payment)}>{payment.label}</Dropdown.Item>
                  ))}
                </DropdownButton>
              </div>
            </div>
            {loading ? (
              <div className={`${styles.loadingState}`}>
                <h6>Loading services popularity...</h6>
                <p>Please wait while we fetch services popularity, they'll be here shortly.</p>
              </div>
            ) : (error ? (
              <div className={`${styles.loadingState}`}>
                <h6>Oops, we hit a snag!</h6>
                <p>Please try refreshing the page, and we'll have your data back on track soon!</p>
              </div>
            ) : (
              <>
                <div className={styles.servicePopularityChartWrapper}>
                  <div className={styles.servicePopularityChartWrapperChart}>
                    <Doughnut options={cartOptions} data={cartData} height={190} className={styles.servicePopularityChartContent} />
                    <div className={styles.servicePopularityChartContentBox}>
                      <p className={styles.servicePopularityChartContentTitle}>{data && data.total_service >= 0 ? `${data?.total_service}` : '-'}</p>
                      <p className={styles.servicePopularityChartContentSubitle}>Total Services</p>
                    </div>
                  </div>
                  <div className={styles.servicePopularityChartWrapperList}>
                    {limitedData.map(({ name_service, total_popularity }, index) => {
                      const colorStyles = [
                        '#66C1EE',
                        '#6F7DF5',
                        '#F47575',
                        '#FD964B',
                        '#2DC19D',
                      ]

                      const colorStylesIndex = index % cartItemColors.length

                      return (
                        <div key={`popularity-item-percentage-${index}`} className={`${styles.servicePopularityChartWrapperListItem} ${colorStyles[colorStylesIndex]}`}>
                          <p className={styles.servicePopularityChartWrapperListItemName}>
                            <span className={styles.servicePopularityChartWrapperListItemDots}></span>{name_service}
                          </p>
                          <span className={styles.divider}></span>
                          <p className={styles.servicePopularityChartWrapperListItemValue}>{((total_popularity / totalServicesOfLimitedData) * 100).toFixed(0)}%</p>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </>
            ))}
          </div>
        </div>
      </div>
      {/* End of : Service Popularity */}
    </>
  )
}

export default ServicesPopularity