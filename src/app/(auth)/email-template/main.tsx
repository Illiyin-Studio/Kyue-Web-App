'use client'
import React, { useEffect, useState } from 'react'
import { Button, Container, Row, Col, Form, InputGroup } from 'react-bootstrap'
import Image from 'next/image'
import Link from 'next/link'
import kyueLogo from '@/assets/images/logo-kyue-white.png'
import IconTwitter from '@/assets/images/icons/logo-twitter.svg'
import IconLinkedin from '@/assets/images/icons/logo-linkedin.svg'
import IconInstagram from '@/assets/images/icons/logo-instagram.svg'
import IconFacebook from '@/assets/images/icons/logo-facebook.svg'
import IconYoutube from '@/assets/images/icons/logo-youtube.svg'

import styles from './page.module.scss'

type Inputs = {
    email: string,
    password: string,
}

const Page = () => {
    

    return (
        <section className={styles.main}>
            <div className={styles.emailCard}>
                <div className={styles.cardHead}>
                    <Image className="" src={kyueLogo} priority={false} placeholder='empty' alt='' width={129} height={56} />
                </div>
                <div className={styles.cardBody}>
                    <div className={styles.cardContent}>
                        <div className={styles.cardContentHead}>
                            <h4 className={styles.cardTitle}>Hello, John Doe</h4>
                            <p className={styles.cardText}>A request has been received to change the password for your Goforumrah account</p>
                        </div>
                        <Button className={styles.cardButton}>Reset Password</Button>
                        <p className={styles.cardText}>if you did not initiate this request  you can ignore this email and you have any questions, please contact us at <Link href='#'>help@kyue.com</Link></p>
                    </div>
                    <div className={styles.cardSocials}>
                        <Link href='#'>
                            <IconFacebook className={`svgr-icon`} />
                        </Link>
                        <Link href='#'>
                            <IconYoutube className={`svgr-icon`} />
                        </Link>
                        <Link href='#'>
                            <IconInstagram className={`svgr-icon`} />
                        </Link>
                        <Link href='#'>
                            <IconTwitter className={`svgr-icon`} />
                        </Link>
                        <Link href='#'>
                            <IconLinkedin className={`svgr-icon`} />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Page
