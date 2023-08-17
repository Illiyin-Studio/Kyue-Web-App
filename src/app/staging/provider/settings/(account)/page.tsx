'use client'

import React from 'react'
import styles from './page.module.scss'
import { Button } from 'react-bootstrap'
import IconPencil from '@/assets/images/icons/icon-pencil.svg'

const Page = () => {
  return (
    <div className={styles.accountSettingsWrap}>
      <div className={styles.accountSettings}>
        <p className={styles.accountSettingsHeaderValue}>Account Settings</p>
        <div className={styles.accountSettingsHeader}>
          <p className={styles.accountSettingsHeaderValue}>Account Information</p>
          <p className={styles.accountSettingsHeaderDesc}>Manage your account information</p>
        </div>
        <div className={styles.accountSettingsContent}>
          <div className={styles.accountSettingsContentItem}>
            <div className={styles.accountSettingsContentWrap}>
              <p className={styles.accountSettingsContentLabel}>Full Name</p>
              <p className={styles.accountSettingsContentValue}>Janneth Alexandra</p>
            </div>
            <button className={styles.accountSettingsToggle}>
              <IconPencil className={`svgr-icon ${styles.accountSettingsIcon}`} width={16} height={16} />
            </button>
          </div>
          <div className={styles.accountSettingsSeparator}></div>
          <div className={styles.accountSettingsContentItem}>
            <div className={styles.accountSettingsContentWrap}>
              <p className={styles.accountSettingsContentLabel}>Email Address</p>
              <p className={styles.accountSettingsContentValue}>johndoe@gmail.com</p>
            </div>
            <button className={styles.accountSettingsToggle}>
              <IconPencil className={`svgr-icon ${styles.accountSettingsIcon}`} width={16} height={16} />
            </button>
          </div>
          <div className={styles.accountSettingsSeparator}></div>
          <div className={styles.accountSettingsContentItem}>
            <div className={styles.accountSettingsContentWrap}>
              <p className={styles.accountSettingsContentLabel}>Phone Number</p>
              <p className={styles.accountSettingsContentValue}>+1 44 141 141 141</p>
            </div>
            <button className={styles.accountSettingsToggle}>
              <IconPencil className={`svgr-icon ${styles.accountSettingsIcon}`} width={16} height={16} />
            </button>
          </div>
          <div className={styles.accountSettingsSeparator}></div>
          <div className={styles.accountSettingsContentItem}>
            <div className={styles.accountSettingsContentWrap}>
              <p className={styles.accountSettingsContentLabel}>Date of Birth</p>
              <p className={styles.accountSettingsContentValue}>August 18, 1998 - 25th</p>
            </div>
            <button className={styles.accountSettingsToggle}>
              <IconPencil className={`svgr-icon ${styles.accountSettingsIcon}`} width={16} height={16} />
            </button>
          </div>
        </div>
        <div className={styles.accountSettingsSecurity}>
          <p className={styles.accountSettingsHeaderValue}>Security</p>
          <button className={`btn btn-md ${styles.accountSettingsButton}`}>Change Password</button>
        </div>
        <Button variant="dark" className={`${styles.accountSettingsButtonBottom}`} type='submit'>Save</Button>
      </div>
    </div>
  )
}

export default Page