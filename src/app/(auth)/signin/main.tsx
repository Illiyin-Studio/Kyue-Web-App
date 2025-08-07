'use client'
import React, { useEffect, useState } from 'react'
import { Button, Container, Row, Col, Form, InputGroup } from 'react-bootstrap'
import Image from 'next/image'
import Link from 'next/link'
import kyueLogo from '@/assets/images/logo-kyue-small.png'
import IconEye from '@/assets/images/icons/icon-eye.svg'
import IconEyeSlash from '@/assets/images/icons/icon-eye-slash.svg'

import styles from './page.module.scss'
import { SubmitHandler, useForm } from 'react-hook-form'
import { getSession, signIn, useSession } from 'next-auth/react'
import { useRouter, useSearchParams } from 'next/navigation'

type Inputs = {
    email: string,
    password: string,
}

const Page = () => {
    const params = useSearchParams()
    const callbackurl = params.get('callbackurl') ?? ''
    const router = useRouter()

    const [showPassword, setShowPassword] = useState<boolean>(false)

    const [loading, setLoading] = useState<boolean>(false)
    const [error, setError] = useState<string>('')
    const { register, handleSubmit, formState: { errors } } = useForm<Inputs>()

    const onSubmit: SubmitHandler<Inputs> = async (data) => {
        setError('')

        const payload = {
            ...data
        }

        setLoading(true)

        const result = await signIn('credentials', {
            ...payload,
            redirect: false
        })

        setLoading(false)

        if (result?.error) {
            return setError(result?.error || 'Unknown error')
        }

        const session = await getSession()
        router.push(session?.user?.newUser ? '/setup' : (callbackurl !== '' ? `/salon/${callbackurl}/book` : '/'))
    }

    return (
        <section className={styles.main}>
            <div className={styles.SignInLogo}>
              <a href='/'>
                <Image className="" src={kyueLogo} priority={false} placeholder='empty' alt='' width={129} height={56} />
              </a>
            </div>
            <div className={styles.SignIn}>
                <Container className={styles.SignInContainer}>
                    <form onSubmit={handleSubmit(onSubmit)} className={styles.formWrapper}>
                        <h4>Login to your Account</h4>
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
                            <div className={styles.formGroup}>
                                <label>Password</label>
                                <div className={styles.passwordField}>
                                    <input
                                        {...register('password')}
                                        required
                                        type={showPassword ? 'text' : 'password'}
                                        className={errors.password && styles.error}
                                        placeholder="Your Password"
                                        autoComplete="off"
                                    />
                                    <div onClick={() => setShowPassword(!showPassword)} className={styles.passwordToggleIcon}>
                                        {showPassword ? (
                                            <IconEyeSlash className={`svgr-icon`} />
                                        ) : (
                                            <IconEye className={`svgr-icon`} />
                                        )}
                                    </div>
                                </div>
                            </div>
                            <Link href={'/forgot-password'} className={styles.formForgotPass}>Forgot Password?</Link>

                            {error && (
                                <div className={styles.formError}>{error}</div>
                            )}
                        </div>
                        <div className={styles.formFooter}>
                            <Button disabled={loading} variant="dark" className='' type='submit'>{!loading ? 'Login' : 'Please wait...'}</Button>
                            <p className={styles.formFooterCta}>Don’t have an account? <Link href={'/signup'}>Create Now</Link></p>
                        </div>
                    </form>
                </Container>
            </div>
        </section>
    )
}

export default Page
