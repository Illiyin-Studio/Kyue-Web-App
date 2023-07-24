'use client'

import React, { useState, useEffect, useRef } from "react"
import InnerLayout from '../../components/layout'
import { Button, Container, Row, Col, Tab, Tabs, Nav, Badge } from 'react-bootstrap'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'

import styles from './page.module.scss'

const Page = () => {
  return (
    <InnerLayout isAdmin={false} isServiceProvider={true} isLoggedIn={true} hideFooter={true}>
      {/* -- Start Of : Section Main  -- */}
      <section className={styles.main}>
        <Container className={styles.mainContainer}>
          <Row className={styles.mainRow}>
            <Col xs={12} className={`${styles.mainContentCol} ${styles.mainContentColDashboard}`}>
              {/* -- Start Of : Section My Bookings  -- */}
              {/* -- End Of : Section My Bookings  -- */}
            </Col>
          </Row>
        </Container>
      </section>
      {/* -- End Of : Section Main  -- */}
    </InnerLayout>
  )
}

export default Page