'use client'
import React, { useCallback, useEffect, useState } from 'react'
import styles from './page.module.scss'
import { Button, Container, Row, Col, Form } from 'react-bootstrap'
import Link from 'next/link'
import Image from 'next/image'

import kyueLogo from '@/assets/images/logo-kyue-small.png'
import CheckCircle from '@/assets/images/illustration/icon-checkmark-circle.svg'
import CheckCircleCustom from '@/assets/images/illustration/icon-checkmark-circle-custom.svg'
import { SubmitHandler, useForm } from 'react-hook-form'
import { callAPI } from '@/lib/axiosHelper'
import moment from 'moment'

type wizardStep = 'sendEmail' | 'checkEmail'
type Inputs = {
    email: string,
}

const Page = () => {
    const [currentStep, setCurrentStep] = useState<wizardStep>('sendEmail')
    const [loading, setLoading] = useState<boolean>(false)
    const [error, setError] = useState<string>('')
    const [currentEmail, setCurrentEmail] = useState<string>('')
    
    const [resendCodeLoading, setResendCodeLoading] = useState<boolean>(false)
    const [resendCodeCountdown, setResendCodeCountdown] = useState<number>(0)
    const intervalIDRef = React.useRef<NodeJS.Timer | null>(null)

    const { register, handleSubmit, watch, formState: { errors } } = useForm<Inputs>()

    const checkStorage = (key: string) => {
        const storedData = localStorage.getItem(key);
        console.log(storedData);

        if (storedData) startTimer(parseInt(storedData))
    }

    const onSubmit: SubmitHandler<Inputs> = async (data) => {
        setError('')

        const payload = {
            ...data,
        }
        setCurrentEmail(data.email)

        setLoading(true)

        const { status, data: result, ok, error } = await callAPI('/customer/forgot-password/request', 'POST', payload)

        setLoading(false)

        if (ok) {
            setCurrentStep('checkEmail')
        } else {
            setError(error || 'Unknown error')
        }
    }

    const onResendCode = async () => {
        setError('')

        const payload = {
            email: currentEmail
        }

        setResendCodeLoading(true)

        const { status, data, ok, error } = await callAPI('/customer/forgot-password/request', 'POST', payload)

        setResendCodeLoading(false)

        if (!ok) {
            setResendCodeCountdown(300)
            startTimer(300)
            setError(error || 'Unknown error')
        }
    }

    const stopTimer = useCallback(() => {
        intervalIDRef.current && clearInterval(intervalIDRef.current)
        intervalIDRef.current = null
    }, [])

    const startTimer = useCallback((totalWaiting: number) => {
        let waitingTime = totalWaiting

        stopTimer()
        setResendCodeCountdown(waitingTime)

        intervalIDRef.current = setInterval(() => {
            let time = waitingTime--
            setResendCodeCountdown(time)
            console.log(time);


            if (time <= 0) stopTimer()
        }, 1000)
    }, [])

    useEffect(() => {
        if (resendCodeCountdown > 0) localStorage.setItem('resendForgotCodeCountdown', resendCodeCountdown?.toString())
        else localStorage.removeItem('resendForgotCodeCountdown')

    }, [resendCodeCountdown])

    useEffect(() => {
        checkStorage('resendForgotCodeCountdown')
    }, [])

    return (
        <section className={styles.main}>
            <div className={styles.SignInLogo}>
                <Image className="" src={kyueLogo} priority={false} placeholder='empty' alt='' width={129} height={56} />
            </div>
            <Container className={styles.forgotPass}>
                <section className={styles.forgotPassContainer}>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        {(currentStep === 'sendEmail') && (
                            <div className={styles.form}>
                                <div className={styles.formHeader}>
                                    <h4>Forgot Password</h4>
                                    <p className={styles.formHeaderInfo}>Enter your email and we will send you a link to reset your password.</p>
                                </div>
                                <div className={styles.formWrapper}>
                                    <div className={styles.formBody}>
                                        <div className={styles.formGroup}>
                                            <label>Email Address</label>
                                            <input
                                                {...register('email')}
                                                required
                                                type="email"
                                                className={errors.email && styles.error}
                                                placeholder="Your Email Address"
                                                autoComplete="off"
                                            />

                                        </div>
                                        {error && (
                                            <div className={styles.formError}>{error}</div>
                                        )}
                                    </div>
                                    <div className={styles.formFooter}>
                                        <Button disabled={loading} variant="dark" className='' type='submit'>{!loading ? 'Send Email' : 'Please wait...'}</Button>
                                        <p className={styles.formFooterCta}><Link href={'/signin'}>Book To Sign In</Link></p>
                                    </div>
                                </div>
                            </div>
                        )}
                        {(currentStep === 'checkEmail') && (
                            <div className={styles.form}>
                                <div className={styles.formHeader}>
                                    <h4>Check Your Email</h4>
                                    <div>
                                        <p className={styles.formHeaderInfo}>We send a password reset link to</p>
                                        <p className={styles.formHeaderUserEmail}>{currentEmail}</p>
                                    </div>
                                </div>
                                <div className={styles.formWrapper}>
                                    <div className={styles.formFooter}>
                                        <Button variant="dark" className='' type='button' href='mailto:'>Open Email App</Button>

                                        <p className={styles.formFooterCta}>{
                                            resendCodeCountdown > 0 ? (() => {
                                                const minutes = moment.duration(resendCodeCountdown, 'seconds').minutes()
                                                const seconds = moment.duration(resendCodeCountdown, 'seconds').seconds()
                                                return `Wait ${minutes > 0 ? `${minutes} minute${minutes > 1 ? 's' : ''}` : ''} ${seconds > 0 ? `${seconds} second${seconds > 1 ? 's' : ''}` : ''} before requesting a new code`
                                            })() : ('Didn’t receive the email?')}
                                            {resendCodeCountdown > 0 ? '' : (<Link href='#' onClick={onResendCode}>{!resendCodeLoading ? 'Resend It' : 'Please wait...'}</Link>)}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </form>
                </section>
            </Container>
        </section>
    )
}

export default Page
