'use client'

import { Dropdown, DropdownButton } from "react-bootstrap"
import styles from "../page.module.scss"
import { Bar } from "react-chartjs-2"
import { useEffect, useState } from "react"
import moment from "moment"
import { callAPI } from "@/lib/axiosHelper"
import { Session } from "next-auth"
import 'chart.js/auto'

interface Props {
  session: Session
}

interface AppointmentData {
  total_appointment: number,
  appointment_per_day:
  {
    appointment: number,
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

const AppointmentAnalytics = ({ session }: Props) => {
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

  const [data, setData] = useState<AppointmentData | null>(null)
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
      const { ok, data, error } = await callAPI('/partner-dashboard/appointment', 'POST', payload, true)

      if (ok && data) setData(data as AppointmentData)
      else setError(error || 'Unknown error')

      setLoading(false)
    })()
  }, [selectedPeriod, selectedPayment])


  const cartOptions = {
    maintainAspectRatio: false,
    responsive: true,
    scales: {
      x: {
        grid: { display: false }
      },
      y: {
        grid: { display: false }
      }
    },
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: false,
        text: 'Chart.js Bar Chart',
      },
    },
    borderRadius: 8,
    barThickness: 24,
  }

  const highestValueOfData = data?.appointment_per_day.length ? Math.max(...data.appointment_per_day.map(({ appointment }) => appointment)) : null

  const cartData = {
    labels: data?.appointment_per_day.length ? data?.appointment_per_day.filter(({ date }) => moment(date).isSameOrAfter(selectedPeriod.startDate) && moment(date).isSameOrBefore(selectedPeriod.endDate)).map(({ formatted_date }) => formatted_date) : [],
    datasets: [
      {
        label: 'Total Appointments',
        data: data?.appointment_per_day.length ? data?.appointment_per_day.filter(({ date }) => moment(date).isSameOrAfter(selectedPeriod.startDate) && moment(date).isSameOrBefore(selectedPeriod.endDate)).map(({ appointment }) => appointment) : [],
        backgroundColor: data?.appointment_per_day.filter(({ date }) => moment(date).isSameOrAfter(selectedPeriod.startDate) && moment(date).isSameOrBefore(selectedPeriod.endDate)).map(({ appointment }) => appointment === highestValueOfData ? '#66C1EE' : '#A6E1FF'),
      }
    ],
  }


  return (
    <>
      {/* Start of : Appointment Analytics */}
      <div className={`${styles.dashboardCard} ${styles.appointmentAnalytics}`}>
        <p className={styles.dashboardCardTitle}>Appointment Analytics</p>
        <div className={`${styles.dashboardCardContent} ${styles.appointmentAnalyticsWrapper}`}>
          <div className={styles.appointmentAnalyticsWallet}>
            <div className={styles.appointmentAnalyticsEarned}>
              <p>Total Appointments : </p>
              <p className={styles.appointmentAnalyticsEarnedValue}>{data && data.total_appointment >= 0 ? `${data?.total_appointment}` : '-'}</p>
            </div>
          </div>
          <div className={styles.appointmentAnalyticsChart} style={{ flex: 1 }}>
            <div className={styles.appointmentAnalyticsChartHeader}>
              <div className={styles.appointmentAnalyticsChartDropwdown}>
                <p>Period</p>
                <DropdownButton id="dropdown-basic-button" className={styles.appointmentAnalyticsChartToggle} title={selectedPeriod.label}>
                  {periodOptions.map((period, index) => (
                    <Dropdown.Item key={`cashflow-filter-period-${index}`} onClick={() => setSelectedPeriod(period)}>{period.label}</Dropdown.Item>
                  ))}
                </DropdownButton>
              </div>
              <div className={styles.appointmentAnalyticsChartDropwdown}>
                <p>Payment Type</p>
                <DropdownButton id="dropdown-basic-button" className={styles.appointmentAnalyticsChartToggle} title={selectedPayment.label}>
                  {paymentOptions.map((payment, index) => (
                    <Dropdown.Item key={`cashflow-filter-payment-${index}`} onClick={() => setSelectedPayment(payment)}>{payment.label}</Dropdown.Item>
                  ))}
                </DropdownButton>
              </div>
            </div>
            {loading ? (
              <div className={`${styles.loadingState}`}>
                <h6>Loading your appointment...</h6>
                <p>Please wait while we fetch your appointment, they'll be here shortly.</p>
              </div>
            ) : (error ? (
              <div className={`${styles.loadingState}`}>
                <h6>Oops, we hit a snag!</h6>
                <p>Please try refreshing the page, and we'll have your data back on track soon!</p>
              </div>
            ) : (
              <>
                <Bar options={cartOptions} data={cartData} height={212} className={styles.appointmentAnalyticsChartContent} />
              </>
            ))}
          </div>
        </div>
      </div>
      {/* End of : Appointment Analytics */}
    </>
  )
}

export default AppointmentAnalytics