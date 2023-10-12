'use client'

import React, { useState } from "react"
import { Button, Modal } from 'react-bootstrap'

//DatePicker
import { DateRange, DateRangeProps } from 'react-date-range';
import 'react-date-range/dist/styles.css'; // main style file
import 'react-date-range/dist/theme/default.css'; // theme css file

import styles from './page.module.scss'
import IconXMark24x24 from '@/assets/images/icons/x-mark-24x24.svg'
import IconPencil from '@/assets/images/icons/icon-pencil.svg'


const Page = () => {

  //for modal name pop up 
  const [ModalName, setModalName] = useState(false);
  const handleModalNameClose = () => setModalName(false);
  const handleModalNameShow = () => setModalName(true);

  //for modal email pop up 
  const [ModalEmail, setModalEmail] = useState(false);
  const handleModalEmailClose = () => setModalEmail(false);
  const handleModalEmailShow = () => setModalEmail(true);

  //for modal phone pop up 
  const [ModalPhone, setModalPhone] = useState(false);
  const handleModalPhoneClose = () => setModalPhone(false);
  const handleModalPhoneShow = () => setModalPhone(true);

  //for modal birth pop up 
  const [ModalBirth, setModalBirth] = useState(false);
  const handleModalBirthClose = () => setModalBirth(false);
  const handleModalBirthShow = () => setModalBirth(true);

  //for modal password pop up 
  const [ModalPassword, setModalPassword] = useState(false);
  const handleModalPasswordClose = () => setModalPassword(false);
  const handleModalPasswordShow = () => setModalPassword(true);

  //for datepicker birth
  const [selectedDate, setSelectedDate] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: 'selection'
    }
  ]);

  return (
    <>
      <div className={styles.accountSettingsWrap}>
        <h2>Account Settings</h2>
        <div className={styles.accountSettingsHeader}>
          <p className={styles.accountSettingsHeaderValue}>Account Information</p>
          <p className={styles.accountSettingsHeaderDesc}>Manage your account information</p>
        </div>
        <div className={styles.accountSettings}>
          <div className={styles.accountSettingsContent}>
            <div className={styles.accountSettingsContentItem}>
              <div className={styles.accountSettingsContentWrap}>
                <p className={styles.accountSettingsContentLabel}>Full Name</p>
                <p className={styles.accountSettingsContentValue}>Janneth Alexandra</p>
              </div>
              <button className={styles.accountSettingsToggle} onClick={(e) => { e.preventDefault(); handleModalNameShow(); }}>
                <IconPencil className={`svgr-icon ${styles.accountSettingsIcon}`} width={16} height={16} />
              </button>
            </div>
            <div className={styles.accountSettingsSeparator}></div>
            <div className={styles.accountSettingsContentItem}>
              <div className={styles.accountSettingsContentWrap}>
                <p className={styles.accountSettingsContentLabel}>Email Address</p>
                <p className={styles.accountSettingsContentValue}>johndoe@gmail.com</p>
              </div>
              <button className={styles.accountSettingsToggle} onClick={(e) => { e.preventDefault(); handleModalEmailShow(); }}>
                <IconPencil className={`svgr-icon ${styles.accountSettingsIcon}`} width={16} height={16} />
              </button>
            </div>
            <div className={styles.accountSettingsSeparator}></div>
            <div className={styles.accountSettingsContentItem}>
              <div className={styles.accountSettingsContentWrap}>
                <p className={styles.accountSettingsContentLabel}>Phone Number</p>
                <p className={styles.accountSettingsContentValue}>+1 44 141 141 141</p>
              </div>
              <button className={styles.accountSettingsToggle} onClick={(e) => { e.preventDefault(); handleModalPhoneShow(); }}>
                <IconPencil className={`svgr-icon ${styles.accountSettingsIcon}`} width={16} height={16} />
              </button>
            </div>
            <div className={styles.accountSettingsSeparator}></div>
            <div className={styles.accountSettingsContentItem}>
              <div className={styles.accountSettingsContentWrap}>
                <p className={styles.accountSettingsContentLabel}>Date of Birth</p>
                <p className={styles.accountSettingsContentValue}>August 18, 1998 - 25th</p>
              </div>
              <button className={styles.accountSettingsToggle} onClick={(e) => { e.preventDefault(); handleModalBirthShow(); }}>
                <IconPencil className={`svgr-icon ${styles.accountSettingsIcon}`} width={16} height={16} />
              </button>
            </div>
          </div>
        </div>
        <button className={`btn btn-md ${styles.accountSettingsButton}`} onClick={(e) => { e.preventDefault(); handleModalPasswordShow(); }}>Change Password</button>
      </div>

      {/* Start Of : Modal Name  */}
      <Modal show={ModalName} onHide={handleModalNameClose} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.modalCancel}`}
        contentClassName={`${styles.modalCancelContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.modalCancelWrapper}`}>
          <div className={styles.modalHeader}>
            <h4>Change Full Name</h4>
            <button className={styles.modalClose} onClick={() => { handleModalNameClose() }}>
              <IconXMark24x24 className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark24x24}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentCancel}`}>
              <div className={styles.formGroup}>
                <label htmlFor="formUserEmail">Full Name</label>
                <input type="email" name="userEmail" id="formUserEmail" placeholder='Your full name' />
              </div>
            </div>
            <Button href="#" variant="dark" className={`${styles.modalContentCancelButton}`} onClick={() => { handleModalNameClose() }}>Save Changes</Button>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Name  */}

      {/* Start Of : Modal Email  */}
      <Modal show={ModalEmail} onHide={handleModalEmailClose} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.modalCancel}`}
        contentClassName={`${styles.modalCancelContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.modalCancelWrapper}`}>
          <div className={styles.modalHeader}>
            <h4>Change Email Address</h4>
            <button className={styles.modalClose} onClick={() => { handleModalEmailClose() }}>
              <IconXMark24x24 className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark24x24}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentCancel}`}>
              <div className={styles.formGroup}>
                <label htmlFor="formUserEmail">Email Address</label>
                <input type="email" name="userEmail" id="formUserEmail" placeholder='Your email here' />
              </div>
            </div>
            <Button href="#" variant="dark" className={`${styles.modalContentCancelButton}`} onClick={() => { handleModalEmailClose() }}>Save Changes</Button>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Email  */}

      {/* Start Of : Modal Phone  */}
      <Modal show={ModalPhone} onHide={handleModalPhoneClose} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.modalCancel}`}
        contentClassName={`${styles.modalCancelContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.modalCancelWrapper}`}>
          <div className={styles.modalHeader}>
            <h4>Change Phone Number</h4>
            <button className={styles.modalClose} onClick={() => { handleModalPhoneClose() }}>
              <IconXMark24x24 className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark24x24}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentCancel}`}>
              <div className={styles.formGroup}>
                <label htmlFor="formUserEmail">Phone Number</label>
                <input type="number" name="userEmail" id="formUserEmail" placeholder='Your phone number here' />
              </div>
            </div>
            <Button href="#" variant="dark" className={`${styles.modalContentCancelButton}`} onClick={() => { handleModalPhoneClose() }}>Save Changes</Button>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Phone  */}

      {/* Start Of : Modal Birth  */}
      <Modal show={ModalBirth} onHide={handleModalBirthClose} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.modalDatePicker}`}
        contentClassName={`${styles.modalDatePickerContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.modalDatePickerWrapper}`}>
          <div className={styles.modalHeader}>
            <h4>Calendar</h4>
            <button className={styles.modalClose} onClick={() => { handleModalBirthClose() }}>
              <IconXMark24x24 className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark24x24}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentDatePicker} ${"modalContentDate"}`}>
              <DateRange
                editableDateInputs={true}
                onChange={item => setSelectedDate([{
                  startDate: item.selection.startDate || new Date(),
                  endDate: item.selection.endDate || new Date(),
                  key: 'selection'
                }])}
                moveRangeOnFirstSelection={false}
                ranges={selectedDate.map(date => ({
                  startDate: date.startDate || new Date(),
                  endDate: date.endDate,
                  key: 'selection'
                }))}
              />
              <Button href="#" variant="dark" onClick={() => { handleModalBirthClose() }} className={`${styles.rescheduleSubmit}`}>Save Changes</Button>
            </div>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Birth  */}

      {/* Start Of : Modal Password  */}
      <Modal show={ModalPassword} onHide={handleModalPasswordClose} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.modalCancel}`}
        contentClassName={`${styles.modalCancelContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.modalCancelWrapper}`}>
          <div className={styles.modalHeader}>
            <h4>Change Password</h4>
            <button className={styles.modalClose} onClick={() => { handleModalPasswordClose() }}>
              <IconXMark24x24 className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark24x24}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentCancel}`}>
              <div className={styles.formGroup}>
                <label htmlFor="formUserEmail">Change Password</label>
                <input type="password" name="userEmail" id="formUserEmail" placeholder='Your password' />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="formUserEmail">Confirm New Password</label>
                <input type="password" name="userEmail" id="formUserEmail" placeholder='Your password' />
              </div>
            </div>
            <Button href="#" variant="dark" className={`${styles.modalContentCancelButton}`} onClick={() => { handleModalPasswordClose() }}>Save Changes</Button>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Birth  */}
    </>
  )
}

export default Page
