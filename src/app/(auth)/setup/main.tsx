'use client'
import React, { useEffect } from 'react'
import { useState, useRef } from 'react'
import styles from './page.module.scss'
import { Button, Container, Row, Col, Form } from 'react-bootstrap'
import FormCheckInput from 'react-bootstrap/FormCheckInput'
import Image from 'next/image'

import kyueLogo from '@/assets/images/logo-kyue-small.png'
import CheckCircleCustom from '@/assets/images/illustration/icon-checkmark-circle-custom.svg'
import useFetch from '@/hooks/useFetch'
import { SubmitHandler, useForm } from 'react-hook-form'
import { useRouter } from 'next/navigation'
import { callAPI } from '@/lib/axiosHelper'
import { getSession } from 'next-auth/react'

type Inputs = {
  id_category: string,
}

type Customer = {
  user: any,
}

const Page = () => {
  const router = useRouter()
  const [isSuccess, setIsSuccess] = useState<boolean>(false)

  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const [customer, setCustomer] = useState<Customer>()

  const { register, handleSubmit, formState: { errors } } = useForm<Inputs>()

  const { ok: categoriesOk, loading: isCategoriesLoading, data: categories } = useFetch('/categories/show', 'POST', null, true)

  useEffect(() => {
    retrieveUser()
  }, [])

  const retrieveUser = async () => {
    const userProfile: any = await getSession()
    !userProfile && router.push('signin')
    setCustomer(userProfile)
  }

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    setError('')

    const payload = {
      id_customer: customer?.user.id,
      ...data,
    }

    setLoading(true)

    const { status, data: result, ok, error } = await callAPI('/customer/category-store', 'POST', payload, true)

    setLoading(false)

    if (ok) {
      setIsSuccess(true)
    } else {
      setError(error || 'Unknown error')
    }

  }

  return (
    <>
      <section className={styles.main}>
        <div className={styles.SignInLogo}>
          <Image className="" src={kyueLogo} placeholder='empty' alt='' width={129} height={56} />
        </div>
        <Container className={styles.signUp}>
          <section className={styles.signUpContainer}>
            <form onSubmit={handleSubmit(onSubmit)}>
              {!isSuccess && (
                <div className={styles.formWrapper}>
                  <h4>Choose your interest category of service</h4>
                  <div className={styles.formBody}>
                    <div className={styles.formBodyLinear}></div>
                    <div className={styles.formInterest}>
                      {(categoriesOk && !isCategoriesLoading) && (categories.map((item: any, index: number) => (
                        <label className={styles.formInterestItem} key={index}>
                          <div className={styles.formInterestContent}>
                            <Image className="" src={item.icon} placeholder='empty' alt='' width={32} height={32} />
                            <p>{item.category}</p>
                          </div>
                          <FormCheckInput
                            {...register('id_category')}
                            type="checkbox"
                            value={item.id_category}
                            className={errors.id_category && styles.error}
                          />
                        </label>
                      )))}
                    </div>
                  </div>
                  <div className={styles.formFooter}>
                    <Button disabled={loading} variant="dark" className='' type='submit'>{!loading ? 'Save & Continue' : 'Please wait...'}</Button>
                  </div>
                </div>
              )}
              {isSuccess && (
                <div className={styles.successWrap}>
                  <div className={styles.successInner}>
                    <div className={styles.successRoundedBackground}>
                      <div className={styles.successRounded}></div>
                      <CheckCircleCustom alt='' width={100} height={100} />
                    </div>
                    <div className={styles.successText}>
                      <h4>Welcome, {customer?.user.email ?? 'New User'}!</h4>
                      <p className={styles.successTextDetail}>Your account is now setup and ready for you to make your first booking.</p>
                    </div>
                  </div>
                  <Button disabled={loading} variant="dark" className='' type='button' href={'/staging/signin'}>{!loading ? 'Go to Homepage' : 'Please wait...'}</Button>
                </div>
              )}
            </form>
          </section>
        </Container>
      </section>
    </>
  )
}

export default Page
