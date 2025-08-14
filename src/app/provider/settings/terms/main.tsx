'use client'

import React, { useEffect, useState } from 'react'
import styles from './page.module.scss'
import { Button } from 'react-bootstrap'
import { Session } from 'next-auth';
import { callAPI } from '@/lib/axiosHelper';
import LoadingState from '../../components/loading';
import ReactSlider from 'react-slider'
import { TermsOfPaymentData } from './types';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


interface Props {
  session: Session
}

const Page = ({ session }: Props) => {
  const cancellationOptions = [
    12,
    24,
    48,
    72,
  ]

  const splitFeePercentageMax = 1.5
  const splitFeeAmountMax = 50

  const [data, setData] = useState<TermsOfPaymentData>()
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')

  const [loadingSubmission, setLoadingSubmission] = useState<boolean>(false)
  const [errorSubmission, setErrorSubmission] = useState<string>('')

  const [splitFeePercentage, setSplitFeePercentage] = useState<number>(splitFeePercentageMax / 2)
  const [splitFeeAmount, setSplitFeeAmount] = useState<number>(splitFeeAmountMax / 2)
  const [selectedCancellation, setSelectedCancellation] = useState<number>()
  const [otherPolicies, setOtherPolicies] = useState<string>('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    setErrorSubmission('')
    setLoadingSubmission(true)

    // Prepare our payload
    const payload = {
      id_partner: session.user.id,
      tax_percentage: splitFeePercentageMax - (splitFeePercentage || 0),
      tax_peni: splitFeeAmountMax - (splitFeeAmount || 0),
      cancellation_policy: selectedCancellation || null,
      other_policy: otherPolicies || ''
    }

    // Let's hit the API
    const { data: result, ok, error } = await callAPI('/partner-settings/update-terms-payment', 'POST', payload, true)

    if (ok) {
      setData(result)
      toast.success("Terms Updated Successfully!");
    } else {
      setErrorSubmission(error || 'Unknown error')
      toast.error("Failed to Update Terms!");
    }

    setLoadingSubmission(false)
  }

  useEffect(() => {
    (async () => {
      setError('')
      setLoading(true)

      // Prepare our payload
      const payload = {
        id_partner: session.user.id
      }

      // Let's hit the API
      const { data: result, ok, error } = await callAPI('/partner-settings/show-terms-payment', 'POST', payload, true)

      if (ok && result) {
        setData(result as TermsOfPaymentData)
      } else {
        setError(error || 'Unknown error')
      }

      setLoading(false)
    })()
  }, [])

  useEffect(() => {
    if (!data) return

    setSplitFeePercentage(splitFeePercentageMax - (data.tax_percentage || 0))
    setSplitFeeAmount(splitFeeAmountMax - (data.tax_peni || 0))

    if (data.cancellation_policy) {
      const findOption = cancellationOptions.find((value) => value === data.cancellation_policy)
      if (!findOption) cancellationOptions.push(data.cancellation_policy)

      setSelectedCancellation(data.cancellation_policy)
    }

    if (data.other_policy) setOtherPolicies(data.other_policy)
  }, [data])

  return (
    <div className={styles.termsSettingsWrap}>
      <form onSubmit={handleSubmit} className={styles.termsSettings}>
        {loading ? (
          <LoadingState
            title="Loading the data..."
            description="Please wait while we fetch the data, they'll be here shortly."
            style={{ alignItems: 'flex-start', textAlign: 'left', margin: 0, padding: 0 }} />
        ) : ((error || errorSubmission) ? (
          <LoadingState
            title="Oops, we hit a snag!"
            description="Please try refreshing the page, and we'll have your data back on track soon!"
            style={{ alignItems: 'flex-start', textAlign: 'left', margin: 0, padding: 0 }} />
        ) : (
          <>
            <div className={`${styles.termsSettingsItem} ${styles.stretch}`}>
              <div className={styles.termsSettingsHeaderWrap}>
                <p className={styles.termsSettingsHeaderValue}>Payment Services</p>
                <div className={styles.splitFee}>
                  {/* Split Fee Percentage */}
                  <div className={styles.splitFeeItem}>
                    <div className={styles.splitFeeItemHeader}>Percentage : {parseFloat((splitFeePercentageMax).toFixed(2))}%</div>
                    <div className={styles.splitFeeItemBody}>
                      <div className={styles.splitFeeItemIndicator}>
                        <div className={styles.splitFeeItemIndicatorValue}>{parseFloat((splitFeePercentage).toFixed(2))}%</div>
                        <div className={styles.splitFeeItemIndicatorValue}>{parseFloat((splitFeePercentageMax - splitFeePercentage).toFixed(2))}%</div>
                      </div>
                      <ReactSlider
                        className={styles.slider}
                        thumbClassName={styles.sliderThumb}
                        trackClassName={styles.sliderTrack}
                        value={splitFeePercentage}
                        onChange={(value) => setSplitFeePercentage(value)}
                        min={0}
                        max={splitFeePercentageMax}
                        step={0.01}
                        renderThumb={(props, state) => <div {...props}>{state.valueNow}</div>}
                      />
                      <div className={styles.splitFeeItemIndicator}>
                        <div className={styles.splitFeeItemIndicatorLabel}>Partner</div>
                        <div className={styles.splitFeeItemIndicatorLabel}>Customer</div>
                      </div>
                    </div>
                  </div>

                  {/* Split Fee Fixed Amount */}
                  <div className={styles.splitFeeItem}>
                    <div className={styles.splitFeeItemHeader}>Fixed Amount : {parseFloat((splitFeeAmountMax).toFixed(2))}p</div>
                    <div className={styles.splitFeeItemBody}>
                      <div className={styles.splitFeeItemIndicator}>
                        <div className={styles.splitFeeItemIndicatorValue}>{parseFloat((splitFeeAmount).toFixed(2))}p</div>
                        <div className={styles.splitFeeItemIndicatorValue}>{parseFloat((splitFeeAmountMax - splitFeeAmount).toFixed(2))}p</div>
                      </div>
                      <ReactSlider
                        className={styles.slider}
                        thumbClassName={styles.sliderThumb}
                        trackClassName={styles.sliderTrack}
                        value={splitFeeAmount}
                        onChange={(value) => setSplitFeeAmount(value)}
                        min={0}
                        max={splitFeeAmountMax}
                        step={1}
                        renderThumb={(props, state) => <div {...props}>{state.valueNow}</div>}
                      />
                      <div className={styles.splitFeeItemIndicator}>
                        <div className={styles.splitFeeItemIndicatorLabel}>Partner</div>
                        <div className={styles.splitFeeItemIndicatorLabel}>Customer</div>
                      </div>
                    </div>
                  </div>
                </div>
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
                          checked={selectedCancellation === value}
                          onChange={(e) => {
                            if (e.target.checked) setSelectedCancellation(value)
                          }}
                          type="radio" name="cancellation-policies" id={`cancellation-${index}`} value={value} className={styles.policiesInput} /><label htmlFor={`cancellation-${index}`} className={styles.policiesLabel}>{value} Hr</label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className={`${styles.termsSettingsItem} ${styles.stretch}`}>
              <div className={styles.termsSettingsHeaderWrap}>
                <p className={styles.termsSettingsHeaderValue}>Other policies</p>
                {(() => {
                  const maxLength = 250

                  return (
                    <div className={styles.termsSettingsTextareaWrapper}>
                      <textarea
                        value={otherPolicies}
                        onChange={(e) => setOtherPolicies(e.target.value)}
                        className={styles.termsSettingsTextarea} name="other-policies" placeholder='Describe Policies' maxLength={maxLength}>{otherPolicies}</textarea>
                      <div className={styles.termsSettingsTextareaIndicator}>{otherPolicies.length}/{maxLength}</div>
                    </div>
                  )
                })()}
              </div>
            </div>

            {errorSubmission && (
              <div className={styles.formError}>{errorSubmission}</div>
            )}

            <Button disabled={loadingSubmission} variant="dark" className={`${styles.termsSettingsButtonBottom}`} type='submit'>{loadingSubmission ? 'Please wait...' : 'Save'}</Button>
          </>
        ))}
      </form>
      <ToastContainer
        position="bottom-right"
        autoClose={2000}
        hideProgressBar={true}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  )
}

export default Page
