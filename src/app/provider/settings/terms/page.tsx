'use client'

import React from 'react'
import styles from './page.module.scss'
import { Button } from 'react-bootstrap'
import Dropdown from 'react-bootstrap/Dropdown';
import DropdownButton from 'react-bootstrap/DropdownButton';

const Page = () => {
  return (
    <div className={styles.termsSettingsWrap}>
      <div className={styles.termsSettings}>
        <div className={styles.termsSettingsItem}>
          <div className={styles.termsSettingsHeaderWrap}>
            <p className={styles.termsSettingsHeaderValue}>Payment Services</p>
            <DropdownButton id="dropdown-basic-button" className={styles.termsSettingsHeaderDropdown} title="SP pays 0.75% + 25p & customer pays 0.75% + 25p">
              <Dropdown.Item href="#" name="" value="">Action</Dropdown.Item>
              <Dropdown.Item href="#" name="" value="">Another action</Dropdown.Item>
              <Dropdown.Item href="#" name="" value="">Something else</Dropdown.Item>
            </DropdownButton>
          </div>
        </div>
        <div className={styles.termsSettingsItem}>
          <div className={styles.termsSettingsHeaderWrap}>
            <p className={styles.termsSettingsHeaderValue}>Cancellation policies</p>
            <div className={`${styles.staffDetailItem} ${styles.policies}`}>
              <div className={`${styles.policiesGroups}`}>
                <div className={`${styles.policiesItems}`}>
                  <input type="checkbox" name="policiesInput" id="ServiceHairCut" value="HairCut" className={styles.policiesInput} /><label htmlFor="ServiceHairCut" className={styles.policiesLabel}>12 Hr</label>
                </div>
                <div className={`${styles.policiesItems}`}>
                  <input type="checkbox" name="policiesInput" id="ServiceWaxing" value="Waxing" className={styles.policiesInput} /><label htmlFor="ServiceWaxing" className={styles.policiesLabel}>24 Hr</label>
                </div>
                <div className={`${styles.policiesItems}`}>
                  <input type="checkbox" name="policiesInput" id="ServiceNails" value="Nails" className={styles.policiesInput} /><label htmlFor="ServiceNails" className={styles.policiesLabel}>48 Hr</label>
                </div>
                <div className={`${styles.policiesItems}`}>
                  <input type="checkbox" name="policiesInput" id="Service" value="Nails" className={styles.policiesInput} /><label htmlFor="Service" className={styles.policiesLabel}>72 Hr</label>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.termsSettingsItem}>
          <div className={styles.termsSettingsHeaderWrap}>
            <p className={styles.termsSettingsHeaderValue}>Other policies</p>
            <textarea className={styles.termsSettingsTextarea} name="" id="" placeholder='Describe Policies'></textarea>
          </div>
        </div>

        <Button variant="dark" className={`${styles.termsSettingsButtonBottom}`} type='submit'>Save</Button>
      </div>
    </div>
  )
}

export default Page