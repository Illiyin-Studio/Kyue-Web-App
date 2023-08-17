'use client'

import React from 'react'
import styles from './page.module.scss'
import { Button } from 'react-bootstrap'
import FormCheckInput from 'react-bootstrap/FormCheckInput'
import IconPencil from '@/assets/images/icons/icon-pencil.svg'

const Page = () => {
  return (
    <div className={styles.availableSettingsWrap}>
      <div className={styles.availableSettings}>
        <div className={styles.availableSettingsHeaderWrap}>
          <p className={styles.availableSettingsHeaderValue}>Business Hours</p>
          <p className={styles.availableSettingsHeaderDesc}>Manage your business hours</p>
        </div>
        <div className={styles.formBody}>
          <div className={styles.formAvailable}>
            <label htmlFor='userHeard1' className={styles.formAvailableWrap}>
              <div className={styles.formAvailableItem}>
                <FormCheckInput type="checkbox" name="userHeard1" id="userHeard1" />
                <div className={styles.formAvailableContent}>
                  <p>Mon</p>
                  <p>12.00 - 16.00</p>
                </div>
              </div>
              <div className={`${styles.formAvailableIcon}`}>
                <IconPencil className={`svgr-icon ${styles.IconPencil}`} width={16} height={16} />
              </div>
            </label>
            <label htmlFor='userHeard2' className={styles.formAvailableWrap}>
              <div className={styles.formAvailableItem}>
                <FormCheckInput type="checkbox" name="userHeard2" id="userHeard2" />
                <div className={styles.formAvailableContent}>
                  <p>Tue</p>
                  <p>12.00 - 16.00</p>
                </div>
              </div>
              <div className={`${styles.formAvailableIcon}`}>
                <IconPencil className={`svgr-icon ${styles.IconPencil}`} width={16} height={16} />
              </div>
            </label>
            <label htmlFor='userHeard3' className={styles.formAvailableWrap}>
              <div className={styles.formAvailableItem}>
                <FormCheckInput type="checkbox" name="userHeard3" id="userHeard3" />
                <div className={styles.formAvailableContent}>
                  <p>Wed</p>
                  <p>12.00 - 16.00</p>
                </div>
              </div>
              <div className={`${styles.formAvailableIcon}`}>
                <IconPencil className={`svgr-icon ${styles.IconPencil}`} width={16} height={16} />
              </div>
            </label>
            <label htmlFor='userHeard4' className={styles.formAvailableWrap}>
              <div className={styles.formAvailableItem}>
                <FormCheckInput type="checkbox" name="userHeard4" id="userHeard4" />
                <div className={styles.formAvailableContent}>
                  <p>Thu</p>
                  <p>12.00 - 16.00</p>
                </div>
              </div>
              <div className={`${styles.formAvailableIcon}`}>
                <IconPencil className={`svgr-icon ${styles.IconPencil}`} width={16} height={16} />
              </div>
            </label>
            <label htmlFor='userHeard5' className={styles.formAvailableWrap}>
              <div className={styles.formAvailableItem}>
                <FormCheckInput type="checkbox" name="userHeard5" id="userHeard5" />
                <div className={styles.formAvailableContent}>
                  <p>Fri</p>
                  <p>12.00 - 16.00</p>
                </div>
              </div>
              <div className={`${styles.formAvailableIcon}`}>
                <IconPencil className={`svgr-icon ${styles.IconPencil}`} width={16} height={16} />
              </div>
            </label>
            <label htmlFor='userHeard6' className={styles.formAvailableWrap}>
              <div className={styles.formAvailableItem}>
                <FormCheckInput type="checkbox" name="userHeard6" id="userHeard6" />
                <div className={`${styles.formAvailableContent} ${styles.Gray}`}>
                  <p>Sat</p>
                  <p>Closed</p>
                </div>
              </div>
              <div className={`${styles.formAvailableIcon}`}>
                <IconPencil className={`svgr-icon ${styles.IconPencil}`} width={16} height={16} />
              </div>
            </label>
            <label htmlFor='userHeard7' className={styles.formAvailableWrap}>
              <div className={styles.formAvailableItem}>
                <FormCheckInput type="checkbox" name="userHeard7" id="userHeard7" />
                <div className={`${styles.formAvailableContent} ${styles.Gray}`}>
                  <p>Sun</p>
                  <p>Closed</p>
                </div>
              </div>
              <div className={`${styles.formAvailableIcon}`}>
                <IconPencil className={`svgr-icon ${styles.IconPencil}`} width={16} height={16} />
              </div>
            </label>
          </div>
        </div>
        <Button variant="dark" className={`${styles.formButton}`} type='submit'>Save</Button>
      </div>
    </div>
  )
}

export default Page