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
  appointments:
  {
    appointment: number,
    day: number,
    date: string,
    label: string
  }[]
}

interface PeriodOption {
  label: string
  value: number | null
}

interface PaymentOption {
  key: string
  label: string
}

const AppointmentAnalytics = ({ session }: Props) => {
  const periodOptions: PeriodOption[] = [
    {
      label: 'This Week',
      value: 1,
    },
    {
      label: 'Last Week',
      value: 2,
    },
    {
      label: 'This Month',
      value: 3,
    },
    {
      label: 'Last Month',
      value: 4,
    },
    {
      label: 'This Year',
      value: 5,
    },
    {
      label: 'Last Year',
      value: 6,
    },
    {
      label: 'All Time',
      value: null,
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
        type: selectedPeriod.value,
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

  const highestValueOfData = data?.appointments.length ? Math.max(...data.appointments.map(({ appointment }) => appointment)) : null

  const cartData = {
    labels: data?.appointments.length ? data?.appointments.map(({ label }) => label) : [],
    datasets: [
      {
        label: 'Total Appointments',
        data: data?.appointments.length ? data?.appointments.map(({ appointment }) => appointment) : [],
        backgroundColor: data?.appointments.map(({ appointment }) => appointment === highestValueOfData ? '#66C1EE' : '#A6E1FF'),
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