'use client'

import React, { useEffect, useState } from 'react'
import styles from '../../page.module.scss'
import { Button } from 'react-bootstrap'
import FormCheckInput from 'react-bootstrap/esm/FormCheckInput'

interface Props {
  data: {
    selectedValues: string[]
    otherValue: string
  }
  onDataChange: (selectedValues: string[], otherValue: string) => void
  options: string[]
  onSave: () => void
  loading?: boolean
  error?: string
}

const Step4 = ({ data: { selectedValues, otherValue }, onDataChange, options, onSave, loading: fetchLoading, error: fetchError }: Props) => {
  // Our form states
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>('')

  useEffect(() => {
    setLoading(!!fetchLoading)
  }, [fetchLoading])

  useEffect(() => {
    setError(fetchError || '')
  }, [fetchError])

  return (
    <div className={styles.form}>
      <div className={styles.formWrapper}>
        <div className={styles.formHeader}>
          <p className={styles.formHeaderTitle}>How did you hear about Kyue?</p>
        </div>
        <div className={styles.formBody}>
          <div className={styles.formHeard}>
            {options.map((option, index) => (
              <label key={`option-${index + 1}`} htmlFor={`option-${index + 1}`} className={styles.formHeardItem}>
                <FormCheckInput
                  id={`option-${index + 1}`}
                  type="checkbox"
                  value={option}
                  name="hear_about_kyue"
                  checked={selectedValues.includes(option)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      if (!selectedValues.includes(option)) onDataChange([...selectedValues, option], otherValue)
                    } else {
                      onDataChange(selectedValues.filter((value) => value !== option), otherValue)
                    }
                  }} />
                <div className={styles.formHeardContent}>
                  <p>{option}</p>
                </div>
              </label>
            ))}
            <label htmlFor='option-other' className={styles.formHeardItem}>
              <FormCheckInput
                id="option-other"
                type="checkbox"
                name="hear_about_kyue_from_other"
                checked={!!otherValue.trim().length}
                readOnly
              />
              <div className={styles.formHeardContent}>
                <p>Other <input value={otherValue} onChange={(e) => onDataChange(selectedValues, e.target.value)} type='text' className={styles.formHeardForm} style={{ cursor: 'text' }} /></p>
              </div>
            </label>
          </div>

          {error && (
            <div className={styles.formError}>{error}</div>
          )}
        </div>
        <div className={styles.formFooter}>
          <Button disabled={loading} onClick={onSave} variant="dark" className='' type='submit'>{loading ? 'Please wait...' : 'Save & Continue'}</Button>
        </div>
      </div>
    </div>
  )
}

export default Step4