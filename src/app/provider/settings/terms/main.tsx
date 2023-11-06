'use client'

import React, { useEffect, useState } from 'react'
import styles from './page.module.scss'
import { Button } from 'react-bootstrap'
import Dropdown from 'react-bootstrap/Dropdown';
import DropdownButton from 'react-bootstrap/DropdownButton';
import { Session } from 'next-auth';
import { callAPI } from '@/lib/axiosHelper';
import LoadingState from '../../components/loading';


interface Props {
  session: Session
}

const Page = ({ session }: Props) => {
  const paymentServiceOptions = [
    "SP pays 0.75% + 25p & customer pays 0.75% + 25p",
    "SP pays 1% + 10p & customer pays 0.5% + 20p",
    "SP pays 0.25% + 30p & customer pays 0.5% + 15p",
    "SP pays 1.5% + 10p & customer pays 1.5% + 10p",
    "SP pays 1% + 5p & customer pays 2% + 5p"
  ]

  const cancellationOptions = [
    12,
    24,
    48,
    72,
  ]

  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')

  const [loadingSubmission, setLoadingSubmission] = useState<boolean>(false)
  const [errorSubmission, setErrorSubmission] = useState<string>('')

  const [selectedPaymentService, setSelectedPaymentService] = useState<string>(paymentServiceOptions[0])
  const [selectedCancellations, setSelectedCancellations] = useState<number[]>([])
  const [otherPolicies, setOtherPolicies] = useState<string>('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    setErrorSubmission('')
    setLoadingSubmission(true)

    // Prepare our payload
    const payload = {
      id_partner: session.user.id,
    }

    // Let's hit the API
    const { data: result, ok, error } = await callAPI('/partner-settings/terms', 'POST', payload, true)

    if (ok) {
    } else {
      setErrorSubmission(error || 'Unknown error')
    }

    setLoadingSubmission(false)
  }

  useEffect(() => {
    setLoading(false)
    // (async () => {
    //   setError('')
    //   setLoading(true)

    //   // Prepare our payload
    //   const payload = {
    //     id_partner: session.user.id
    //   }

    //   // Let's hit the API
    //   const { data: result, ok, error } = await callAPI('/partner-settings/terms', 'POST', payload, true)

    //   if (ok && result) {
    //     // TODO: Insert the result to the data
    //   } else {
    //     setError(error || 'Unknown error')
    //   }

    //   setLoading(false)
    // })()
  }, [])


  return (
    <div className={styles.termsSettingsWrap}>
      <form onSubmit={handleSubmit} className={styles.termsSettings}>
        {loading ? (
          <LoadingState
            title="Loading the data..."
            description="Please wait while we fetch the data, they'll be here shortly."
            style={{ alignItems: 'flex-start', textAlign: 'left', margin: 0, padding: 0 }} />
        ) : (error ? (
          <LoadingState
            title="Oops, we hit a snag!"
            description="Please try refreshing the page, and we'll have your data back on track soon!"
            style={{ alignItems: 'flex-start', textAlign: 'left', margin: 0, padding: 0 }} />
        ) : (
          <>
            <div className={styles.termsSettingsItem}>
              <div className={styles.termsSettingsHeaderWrap}>
                <p className={styles.termsSettingsHeaderValue}>Payment Services</p>
                <DropdownButton id="dropdown-basic-button" className={styles.termsSettingsHeaderDropdown} title={selectedPaymentService}>
                  {paymentServiceOptions.map((value, index) => (
                    <Dropdown.Item key={`payment-service-${index}`} onClick={() => setSelectedPaymentService(value)}>{value}</Dropdown.Item>
                  ))}
                </DropdownButton>
              </div>
            </div>
            <div className={styles.termsSettingsItem}>
              <div className={styles.termsSettingsHeaderWrap}>
                <p className={styles.termsSettingsHeaderValue}>Cancellation policies</p>
                <div className={`${styles.staffDetailItem} ${styles.policies}`}>
                  <div className={`${styles.policiesGroups}`}>
                    {cancellationOptions.map((value, index) => (
                      <div key={`cancellation-${index}`} className={`${styles.policiesItems}`}>
                        <input
                          checked={selectedCancellations.includes(value)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              if (!selectedCancellations.includes(value)) setSelectedCancellations(prevState => [...prevState, value])
                            } else {
                              setSelectedCancellations(prevState => prevState.filter((prevValue) => prevValue !== value))
                            }
                          }}
                          type="checkbox" name="cancellation-policies" id={`cancellation-${index}`} value={value} className={styles.policiesInput} /><label htmlFor={`cancellation-${index}`} className={styles.policiesLabel}>{value} Hr</label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className={styles.termsSettingsItem}>
              <div className={styles.termsSettingsHeaderWrap}>
                <p className={styles.termsSettingsHeaderValue}>Other policies</p>
                <textarea
                  onChange={(e) => setOtherPolicies(e.target.value)}
                  className={styles.termsSettingsTextarea} name="other-policies" placeholder='Describe Policies'>{otherPolicies}</textarea>
              </div>
            </div>

            {errorSubmission && (
              <div className={styles.formError}>{errorSubmission}</div>
            )}

            <Button disabled={loadingSubmission} variant="dark" className={`${styles.termsSettingsButtonBottom}`} type='submit'>{loadingSubmission ? 'Please wait...' : 'Save'}</Button>
          </>
        ))}
      </form>
    </div>
  )
}

export default Page