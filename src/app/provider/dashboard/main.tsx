'use client'

import React from "react"
import styles from './page.module.scss'
import { Session } from "next-auth"
import CashflowAnalytics from "./components/cashflow"
import AppointmentAnalytics from "./components/appointment"
import ServicesPopularity from "./components/popularity"
import BookingActivity from "./components/booking"
import RecentTransactions from "./components/transactions"

interface Props {
  session: Session
}

const Page = ({ session }: Props) => {
  return (
    <>
      {/* Start of : Booking Section Service Provider */}
      <section className={`${styles.main} ${styles.mainServiceProvider}`}>
        <div className={`${styles.mainWrapper} ${styles.dashboard}`}>
          {/* Cashflow Analytics */}
          <CashflowAnalytics session={session} />

          {/* Appointment Analytics */}
          <AppointmentAnalytics session={session} />

          {/* Recent Transactions */}
          <RecentTransactions session={session} />

          {/* Service Popularity */}
          <ServicesPopularity session={session} />

          {/* Booking Activity */}
          <BookingActivity session={session} />
        </div>
      </section>
      {/* End of : Booking Section Service Provider */}
    </>
  )
}

export default Page