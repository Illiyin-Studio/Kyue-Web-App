'use client'

import React from 'react'
import styles from './page.module.scss'
import { Button } from 'react-bootstrap'
import Image from 'next/image'
import IconPlus from '@/assets/images/icons/icon-plus.svg'
import IconXMark from '@/assets/images/icons/icon-x-mark.svg'
import IconImage from '@/assets/images/icons/icon-image.svg'
import HeaderImage from '@/assets/images/illustration/service-provider-settingsHeader.png'
import ImagePlaceholder1 from '@/assets/images/illustration/service-provider-settingsBusiness-1.png'
import ImagePlaceholder2 from '@/assets/images/illustration/service-provider-settingsBusiness-2.png'
import ImagePlaceholder3 from '@/assets/images/illustration/service-provider-settingsBusiness-3.png'

const Page = () => {
  return (
    <div className={styles.businessSettingsWrap}>
      <div className={styles.businessSettings}>
        <p className={styles.businessSettingsHeaderValue}>Business Settings</p>
        <div className={styles.businessSettingsHeader}>
          <div className={styles.businessSettingsHeaderImage}>
            <Image src={HeaderImage} priority={true} placeholder='empty' alt='Salon One' width={167} height={111} />
          </div>
          <div className={styles.businessSettingsHeaderWrap}>
            <IconImage className={`svgr-icon ${styles.businessSettingsIcon}`} width={16} height={16} />
            <label className={styles.customFileInputLabel}>
              <input className={styles.customFileInput} type="file" />
            </label>
          </div>
        </div>
        <div className={styles.businessSettingsContent}>
          <form action="#" className={styles.formMain}>
            <div className={styles.formWrapper}>
              <div className={styles.formBody}>
                <div className={styles.formGroup}>
                  <label htmlFor="formUserEmail">Company Name</label>
                  <input type="text" name="userCompany" id="formUserCompany" placeholder='Your Company Name' />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="formUserPass">Address</label>
                  <input type="text" name="userAddress" id="formUserAdress" placeholder='Your Company Address' />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="formUserPass">Postcode</label>
                  <input type="number" name="userPostCode" id="formUserPostCode" placeholder='Your Company Postcode' />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="formUserPass">Country</label>
                  <input type="text" name="userCountry" id="formUserCountry" placeholder='Country' />
                </div>
              </div>
            </div>
          </form>
        </div>
        <div className={styles.businessSettingsSeparator}></div>
        <div className={styles.businessSettingsImage}>
          <p className={styles.businessSettingsHeaderValue}>Image</p>
          <div className={styles.businessSettingsImageWrap}>
            <div className={`${styles.businessSettingsImageItem} ${styles.Dashed}`}>
              <IconPlus className={`svgr-icon ${styles.businessSettingsIcon} ${styles.IconPlus}`} width={20} height={20} />
            </div>
            <div className={styles.businessSettingsImageContainer}>
              <div className={styles.businessSettingsImageWrap}>
                <div className={`${styles.businessSettingsImageItem}`}>
                  <Image src={ImagePlaceholder1} priority={true} placeholder='empty' alt='Salon One' width={100} height={81} />
                  <div className={`${styles.businessSettingsImageXMark}`}>
                    <IconXMark className={`svgr-icon ${styles.businessSettingsIcon} ${styles.IconPlus}`} width={20} height={20} />
                  </div>
                </div>
              </div>
              <div className={styles.businessSettingsImageWrap}>
                <div className={`${styles.businessSettingsImageItem}`}>
                  <Image src={HeaderImage} priority={true} placeholder='empty' alt='Salon One' width={100} height={81} />
                  <div className={`${styles.businessSettingsImageXMark}`}>
                    <IconXMark className={`svgr-icon ${styles.businessSettingsIcon} ${styles.IconPlus}`} width={20} height={20} />
                  </div>
                </div>
              </div>
              <div className={styles.businessSettingsImageWrap}>
                <div className={`${styles.businessSettingsImageItem}`}>
                  <Image src={ImagePlaceholder2} priority={true} placeholder='empty' alt='Salon One' width={100} height={81} />
                  <div className={`${styles.businessSettingsImageXMark}`}>
                    <IconXMark className={`svgr-icon ${styles.businessSettingsIcon} ${styles.IconPlus}`} width={20} height={20} />
                  </div>
                </div>
              </div>
              <div className={styles.businessSettingsImageWrap}>
                <div className={`${styles.businessSettingsImageItem}`}>
                  <Image src={ImagePlaceholder3} priority={true} placeholder='empty' alt='Salon One' width={78} height={152} />
                  <div className={`${styles.businessSettingsImageXMark}`}>
                    <IconXMark className={`svgr-icon ${styles.businessSettingsIcon} ${styles.IconPlus}`} width={20} height={20} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Button variant="dark" className={`${styles.businessSettingsButtonBottom}`} type='submit'>Save</Button>
      </div>
    </div>
  )
}

export default Page