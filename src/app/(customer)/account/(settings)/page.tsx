'use client'

import React, { useEffect, useState } from "react"
import { Button, Modal } from 'react-bootstrap'

//DatePicker
import { DateRange, DateRangeProps } from 'react-date-range';
import 'react-date-range/dist/styles.css'; // main style file
import 'react-date-range/dist/theme/default.css'; // theme css file

import styles from './page.module.scss'
import IconXMark24x24 from '@/assets/images/icons/x-mark-24x24.svg'
import IconPencil from '@/assets/images/icons/icon-pencil.svg'
import { useSession } from "next-auth/react";
import { callAPI } from "@/lib/axiosHelper";


const Page = () => {

  //for modal name pop up 
  const [ModalName, setModalName] = useState(false);
  const handleModalNameClose = () => {
    if (!hasError) {
      setModalName(false)
    }
  };
  const handleModalNameShow = () => setModalName(true);

  //for modal email pop up 
  const [ModalEmail, setModalEmail] = useState(false);
  const handleModalEmailClose = () => {
    if (!hasError) {
      setModalEmail(false)
    }
  }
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

  // Session Login
  const { data: session, status } = useSession();
  const uuid = (status === 'authenticated' || session) ? String(session.user.uuid) : null
  const id_customer = (status === 'authenticated' || session) ? Number(session.user.id) : null

  // Retrive Data
  const [custData, setCustData] = useState<any>(null)
  const [custLoading, setCustLoading] = useState<boolean>(true)
  const [custOk, setCustOk] = useState<boolean>(false)

  const [hasError, setHasError] = useState<boolean>(false)
  const [errorMessage, setErrorMessage] = useState({
    nameValidation: '',
    emailValidation: '',
    phoneValidation: '',
  })

  const [formData, setFormData] = useState({
    id_customer: id_customer,
    fullname: "",
    email: "",
    phone: "",
    birth: "",
    password: "",
    soft_delete: ""
  })

  useEffect(() => {
    if (!uuid) return
    if (custData) return

    const fetchData = async () => {
      const { status, data, ok, error } = await callAPI('/customer/show', 'POST', { "uuid": uuid }, true);
      if (ok) {
        setCustData(data)
        setFormData(() => ({
          id_customer: id_customer,
          fullname: data.fullname,
          email: data.email,
          phone: data.phone,
          birth: data.birth,
          password: data.password,
          soft_delete: data.soft_delete
        }))

        setSelectedDate([
          {
            startDate: new Date(data.birth),
            endDate: new Date(data.birth),
            key: 'selection',
          },
        ]);

        setCustOk(true)
      }
      setCustLoading(false)
    }

    fetchData()
  })

  const onSubmit = async () => {
    console.log('Form Submit', formData);

    if (formData.fullname === '') {
      errorMessage.nameValidation = 'Fullname is required';
      setHasError(true)
    } else {
      errorMessage.nameValidation = '';
    }

    if (formData.email === '') {
      errorMessage.emailValidation = 'Email is required';
      setHasError(true)
    } else {
      errorMessage.emailValidation = '';
    }

    if (formData.phone === '') {
      errorMessage.phoneValidation = 'Phone is required';
      setHasError(true)
    } else {
      errorMessage.phoneValidation = '';
    }

    setErrorMessage({
      nameValidation: errorMessage.nameValidation,
      emailValidation: errorMessage.emailValidation,
      phoneValidation: errorMessage.phoneValidation,
    })

    if (!hasError) {
      const { ok, error } = await callAPI('/customer/store', 'POST', formData, true);
      if (ok) {
        console.log('success');
      } else {
        console.log(error);
      }
      window.location.reload();
    }
  }

  if (custLoading) {
    return <div className="text-center">Loading ...</div>
  }

  if (custOk) {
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
                  <p className={styles.accountSettingsContentValue}>{formData.fullname}</p>
                </div>
                <button className={styles.accountSettingsToggle} onClick={(e) => { e.preventDefault(); handleModalNameShow(); }}>
                  <IconPencil className={`svgr-icon ${styles.accountSettingsIcon}`} width={16} height={16} />
                </button>
              </div>
              <div className={styles.accountSettingsSeparator}></div>
              <div className={styles.accountSettingsContentItem}>
                <div className={styles.accountSettingsContentWrap}>
                  <p className={styles.accountSettingsContentLabel}>Email Address</p>
                  <p className={styles.accountSettingsContentValue}>{formData.email}</p>
                </div>
                <button className={styles.accountSettingsToggle} onClick={(e) => { e.preventDefault(); handleModalEmailShow(); }}>
                  <IconPencil className={`svgr-icon ${styles.accountSettingsIcon}`} width={16} height={16} />
                </button>
              </div>
              <div className={styles.accountSettingsSeparator}></div>
              <div className={styles.accountSettingsContentItem}>
                <div className={styles.accountSettingsContentWrap}>
                  <p className={styles.accountSettingsContentLabel}>Phone Number</p>
                  <p className={styles.accountSettingsContentValue}>{formData.phone}</p>
                </div>
                <button className={styles.accountSettingsToggle} onClick={(e) => { e.preventDefault(); handleModalPhoneShow(); }}>
                  <IconPencil className={`svgr-icon ${styles.accountSettingsIcon}`} width={16} height={16} />
                </button>
              </div>
              <div className={styles.accountSettingsSeparator}></div>
              <div className={styles.accountSettingsContentItem}>
                <div className={styles.accountSettingsContentWrap}>
                  <p className={styles.accountSettingsContentLabel}>Date of Birth</p>
                  <p className={styles.accountSettingsContentValue}>{formData.birth}</p>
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
                  <label htmlFor="fullname">Full Name</label>
                  <input value={formData.fullname} type="text" name="fullname" id="fullname" placeholder='Your full name'
                    onChange={(e) => {
                      // handleChangeInput
                      const newValue = e.target.value
                      setFormData((prevData) => ({
                        ...prevData,
                        fullname: newValue,
                      }))
                      if (!newValue.trim()) {
                        setHasError(true)
                        errorMessage.nameValidation = 'Name is required'
                      } else {
                        setHasError(false)
                        errorMessage.nameValidation = ''
                      }
                    }}
                  />
                </div>
              </div>
              <div className="form-control-message form-control-message--error text-danger">
                {errorMessage.nameValidation}
              </div>
              <Button type="submit" variant="dark" className={`${styles.modalContentCancelButton}`}
                onClick={() => {
                  handleModalNameClose()
                  onSubmit()
                }}>Save Changes</Button>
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
                  <label htmlFor="email">Email Address</label>
                  <input type="email" name="email" id="email" placeholder='Your email here'
                    value={formData.email}
                    onChange={(e) => {
                      const newValue = e.target.value
                      setFormData((prevData) => ({
                        ...prevData,
                        email: newValue,
                      }))
                      if (!newValue.trim()) {
                        setHasError(true)
                        errorMessage.emailValidation = 'Email is required'
                      } else {
                        setHasError(false)
                        errorMessage.emailValidation = ''
                      }
                    }}
                  />
                </div>
              </div>
              <div className="form-control-message form-control-message--error text-danger">
                {errorMessage.emailValidation}
              </div>
              <Button type="submit" variant="dark" className={`${styles.modalContentCancelButton}`}
                onClick={() => {
                  handleModalEmailClose()
                  onSubmit()
                }}
              >Save Changes</Button>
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
                  <label htmlFor="phone">Phone Number</label>
                  <input type="text" name="phone" id="phone" placeholder='Your phone number here'
                    value={formData.phone}
                    onChange={(e) => {
                      const newValue = e.target.value
                      setFormData((prevData) => ({
                        ...prevData,
                        phone: newValue,
                      }))
                      if (!newValue.trim()) {
                        setHasError(true)
                        errorMessage.phoneValidation = 'Phone is required'
                      } else {
                        setHasError(false)
                        errorMessage.phoneValidation = ''
                      }
                    }}
                  />
                </div>
              </div>
              <Button type="submit" variant="dark" className={`${styles.modalContentCancelButton}`}
                onClick={() => {
                  handleModalPhoneClose()
                  onSubmit()
                }}
              >Save Changes</Button>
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
                  onChange={(item) => {
                    setSelectedDate([
                      {
                        startDate: item.selection.startDate || new Date(),
                        endDate: item.selection.endDate || new Date(),
                        key: 'selection',
                      },
                    ]);

                    // Update formData.birth with the selected date
                    const selectedBirthDate = item.selection.startDate || new Date();
                    setFormData((prevData) => ({
                      ...prevData,
                      birth: selectedBirthDate.toISOString(), // Convert the date to ISO string
                    }));
                  }}
                  moveRangeOnFirstSelection={false}
                  ranges={selectedDate.map(date => ({
                    startDate: date.startDate || new Date(),
                    endDate: date.endDate,
                    key: 'selection'
                  }))}
                />
                <Button variant="dark" className={`${styles.rescheduleSubmit}`}
                  onClick={() => {
                    handleModalBirthClose()
                    onSubmit()
                  }}
                >Save Changes</Button>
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
}

export default Page
