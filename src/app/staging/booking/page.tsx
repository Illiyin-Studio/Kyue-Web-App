'use client'

import React, { useState } from "react"
import InnerLayout from '../components/layout'
import { Button, Container, Row, Col, Form, InputGroup } from 'react-bootstrap'
import Image from 'next/image'
import Link from 'next/link'

import styles from './page.module.scss'
import featuredImageOne from '@/assets/images/illustration/booking-featured-image-1.png'
import featuredImageTwo from '@/assets/images/illustration/booking-featured-image-2.png'
import featuredImageThree from '@/assets/images/illustration/booking-featured-image-3.png'

const Page = () => {
  return (
    <InnerLayout isAdmin={true} isLoggedIn={false} hideFooter={true}>
    {/* -- Start Of : Section Main  -- */}
    <section className={styles.main}>
      <Container className={styles.mainContainer}>
        <Row className={styles.mainRow}>
          <Col xs={12} className={styles.mainContentCol}>
            {/* -- Start Of : Section Featured Image  -- */}
            <div className={styles.featuredImage}>
              <Link className={styles.featuredImageMain} href="#">
                <Image className={styles.featuredImageSrc} src={featuredImageOne} alt=''/>   
              </Link>
              <Link className={styles.featuredImageSub} href="#">
                <Image className={styles.featuredImageSrc} src={featuredImageTwo} alt=''/>   
              </Link>
              <Link className={styles.featuredImageSub} href="#">
                <Image className={styles.featuredImageSrc} src={featuredImageThree} alt=''/>   
              </Link>
            </div>
            {/* -- End Of : Section Featured Image  -- */}
          </Col>
        </Row>
      </Container>
    </section>
    {/* -- End Of : Section Main  -- */}
    </InnerLayout>
  )
}

export default Page