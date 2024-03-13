'use client'
import React from 'react'
import { useState } from 'react'
import styles from './page.module.scss'
import { Container } from 'react-bootstrap'
import Image from 'next/image'

import kyueLogo from '@/assets/images/logo-kyue-small.png'
import IconArrowLeft from '@/assets/images/icons/icon-arrow-left.svg'
import { useRouter } from 'next/navigation'
import Step1 from './components/steps/1'
import Step2 from './components/steps/2'
import { signIn } from 'next-auth/react'

interface Props {
  token: string,
  email: string,
  geocodingAPIKey: string
}

interface FormData {
  company_name?: string
  address?: string
  postcode?: string
  city?: string
  country?: string
  fullname?: string
  phone?: string
  password?: string
  latitude?: string
  longitude?: string
}

const Page = ({ email, token, geocodingAPIKey }: Props) => {
  const router = useRouter()

  // Our form states
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>('')

  const [currentStep, setCurrentStep] = useState<number>(1)
  const handleNextStep = () => currentStep < 2 && setCurrentStep(currentStep + 1)
  const handlePreviousStep = () => currentStep > 1 && setCurrentStep(currentStep - 1)

  const [formData, setFormData] = useState<FormData>({})
  const handleChangeFormData = async (data: any) => {
    if (currentStep === 1) {
      setFormData({ ...formData, ...data })
      currentStep < 2 && setCurrentStep(currentStep + 1)
    }

    if (currentStep === 2) {
      const payload = { email, ...formData, ...data }

      setError('')
      setLoading(true)

      const result = await signIn('providerStore', {
        ...payload,
        redirect: false
      })

      setLoading(false)

      if (result?.error) {
        return setError(result?.error || 'Unknown error')
      }

      router.replace('/provider/setup')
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
            <div className={styles.signUpCompany}>
              <div className={styles.formPagination}>
                <div onClick={handlePreviousStep} className={styles.formPaginationIcon} style={{ cursor: currentStep === 1 ? 'not-allowed' : 'pointer' }}>
                  <IconArrowLeft />
                </div>
                <p className={styles.formPaginationText}>Profile Setup ({currentStep} of 4)</p>
              </div>

              {currentStep === 1 && <div className={styles.formPaginationLineOne} />}
              {currentStep === 2 && <div className={styles.formPaginationLineTwo} />}

              {currentStep === 1 && (
                <Step1
                  geocodingAPIKey={geocodingAPIKey}
                  email={email}
                  data={{
                    company_name: formData.company_name || '',
                    address: formData.address || '',
                    postcode: formData.postcode || '',
                    city: formData.city || '',
                    country: formData.country || '',
                  }}
                  onDataChange={handleChangeFormData}
                />
              )}

              {currentStep === 2 && (
                <Step2
                  data={{
                    fullname: formData.fullname || '',
                    phone: formData.phone || '',
                    password: formData.password || '',
                  }}
                  onDataChange={handleChangeFormData}
                  loading={loading}
                  error={error}
                />
              )}
            </div>
          </section>
        </Container>
      </section >
    </>
  )
}

export default Page
