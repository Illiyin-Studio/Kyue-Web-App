'use client'
import React from 'react'
import { useState } from 'react'
import styles from './page.module.scss'
import { Button, Container } from 'react-bootstrap'
import Image from 'next/image'

import kyueLogo from '@/assets/images/logo-kyue-small.png'
import IconArrowLeft from '@/assets/images/icons/icon-arrow-left.svg'
import CheckCircleCustom from '@/assets/images/illustration/icon-checkmark-circle-custom.svg'
import { useRouter } from 'next/navigation'
import Step3 from './components/steps/3'
import Step4 from './components/steps/4'
import { Session } from 'next-auth/core/types'
import { callAPI } from '@/lib/axiosHelper'

interface Props {
  categories: {
    id_category: number
    category: string
    icon: string
    soft_delete: number
  }[]
  session: Session
}

const Page = ({ categories, session }: Props) => {
  const router = useRouter()

  // Our form states
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>('')

  const [currentStep, setCurrentStep] = useState<number>(3)
  const handleNextStep = () => currentStep < 4 && setCurrentStep(currentStep + 1)
  const handlePreviousStep = () => currentStep > 3 && setCurrentStep(currentStep - 1)

  const [categoryIDs, setCategoryIDs] = useState<number[]>([])
  const [hearAboutKyue, setHearAboutKyue] = useState<string[]>([])
  const [hearAboutKyueFromOther, setHearAboutKyueFromOther] = useState<string>('')

  const [isSuccess, setIsSuccess] = useState<boolean>(false)

  const handleSubmit = async () => {
    setError('')
    setLoading(true)

    let submitError = ''

    await Promise.all([
      new Promise(async (resolve) => {
        const payload = {
          id_partner: session.user.id,
          id_category: categoryIDs
        }

        const { status, data: result, ok, error } = await callAPI('/partner/category-store', 'POST', payload, true)
        if (error) submitError = error

        resolve(true)
      }),
      new Promise(async (resolve) => {
        const payload = {
          id_partner: session.user.id,
          hear_about_kyue: [...hearAboutKyue, ...(hearAboutKyueFromOther ? [hearAboutKyueFromOther] : [])]
        }

        const { status, data: result, ok, error } = await callAPI('/partner/hear-about/store', 'POST', payload, true)
        if (error) submitError = error

        resolve(true)
      })
    ])

    setLoading(false)

    if (!submitError) {
      setIsSuccess(true)
    } else {
      setError(submitError || 'Unknown error')
    }
  }

  return (
    <>
      <section className={styles.main}>
        <div className={styles.SignInLogo}>
          <Image className="" src={kyueLogo} priority={false} placeholder='empty' alt='' width={129} height={56} />
        </div>
        <Container className={styles.signUp}>
          <section className={styles.signUpContainer}>
            {!isSuccess ? (
              <div className={styles.signUpCompany}>
                <div className={styles.formPagination}>
                  <div onClick={handlePreviousStep} className={styles.formPaginationIcon} style={{ cursor: currentStep === 3 ? 'not-allowed' : 'pointer' }}>
                    <IconArrowLeft />
                  </div>
                  <p className={styles.formPaginationText}>Profile Setup ({currentStep} of 4)</p>
                </div>

                {currentStep === 3 && <div className={styles.formPaginationLineThird} />}
                {currentStep === 4 && <div className={styles.formPaginationLineFourth} />}

                {currentStep === 3 && (
                  <Step3
                    data={{
                      selectedValues: categoryIDs,
                    }}
                    onDataChange={(selectedValues) => setCategoryIDs(selectedValues)}
                    options={categories}
                    onSave={handleNextStep}
                  />
                )}

                {currentStep === 4 && (
                  <Step4
                    data={{
                      selectedValues: hearAboutKyue,
                      otherValue: hearAboutKyueFromOther
                    }}
                    onDataChange={(selectedValues, otherValue) => {
                      setHearAboutKyue(selectedValues)
                      setHearAboutKyueFromOther(otherValue)
                    }}
                    options={[
                      'Recommended by a friend',
                      'Search engine (e.g. Google, Yahoo)',
                      'Social media',
                      'Magazine ad',
                      'Ratings website (e.g. Capterra, Trustpilot)',
                    ]}
                    onSave={handleSubmit}
                    loading={loading}
                    error={error}
                  />
                )}
              </div>
            ) : (
              <div className={styles.successWrap}>
                <div className={styles.successInner}>
                  <div className={styles.successRoundedBackground}>
                    <div className={styles.successRounded}></div>
                    <CheckCircleCustom priority={false} alt='' width={100} height={100} />
                  </div>
                  <div className={styles.successText}>
                    <h4>Your account is created</h4>
                    <p className={styles.successTextDetail}>Please continue to setup up your profile and services</p>
                  </div>
                </div>
                <Button onClick={() => router.replace(`/provider/booking-activity`)} variant="dark" className='' type='button'>Go to Booking Activity</Button>
              </div>
            )}
          </section>
        </Container>
      </section >
    </>
  )
}

export default Page
