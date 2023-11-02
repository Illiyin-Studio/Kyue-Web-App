'use client'

import React, { useState } from 'react'
import styles from '../../page.module.scss'
import { Button } from 'react-bootstrap'
import Image from 'next/image'
import FormCheckInput from 'react-bootstrap/esm/FormCheckInput'

interface Props {
  data: {
    selectedValues: number[]
  }
  onDataChange: (selectedValues: number[]) => void
  options: {
    id_category: number
    category: string
    icon: string
    soft_delete: number
  }[]
  onSave: () => void
}

const Step3 = ({ data: { selectedValues }, onDataChange, options, onSave }: Props) => {
  return (
    <div className={styles.form}>
      <div className={styles.formWrapper}>
        <div className={styles.formHeader}>
          <p className={styles.formHeaderTitle}>Choose main category of service</p>
        </div>
        <div className={styles.formBody}>
          <div className={styles.formInterest}>
            {options.map((option, index) => option.soft_delete !== 1 && (
              <label className={styles.formInterestItem} htmlFor={`option-${index + 1}`} key={index}>
                <div className={styles.formInterestContent}>
                  {!!option.icon && (
                    <Image className="" src={option.icon} placeholder='empty' alt='' width={32} height={32} />
                  )}
                  <p>{option.category}</p>
                </div>
                <FormCheckInput
                  id={`option-${index + 1}`}
                  type="checkbox"
                  value={option.id_category}
                  name="category"
                  checked={selectedValues.includes(option.id_category)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      if (!selectedValues.includes(option.id_category)) onDataChange([...selectedValues, option.id_category])
                    } else {
                      onDataChange(selectedValues.filter((value) => value !== option.id_category))
                    }
                  }}
                />
              </label>
            ))}
          </div>
        </div>
        <div className={styles.formFooter}>
          <Button onClick={onSave} variant="dark" type="button">Save & Continue</Button>
        </div>
      </div>
    </div>
  )
}

export default Step3