'use client'

import React, { useEffect, useState } from "react"
import { Button, Modal, Form } from 'react-bootstrap'
import { SubmitHandler, useForm } from 'react-hook-form'

//DatePicker
import { DateRange, DateRangeProps } from 'react-date-range';
import 'react-date-range/dist/styles.css'; // main style file
import 'react-date-range/dist/theme/default.css'; // theme css file
import moment from "moment";
// Toast
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import styles from './page.module.scss'
import IconXMark24x24 from '@/assets/images/icons/x-mark-24x24.svg'
import IconPencil from '@/assets/images/icons/icon-pencil.svg'
import IconEye from '@/assets/images/icons/icon-eye.svg'
import { useSession } from "next-auth/react";
import { callAPI } from "@/lib/axiosHelper";

type passwords = {
  current_password: string,
  new_password: string,
  confirm_new_password: string,
}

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
  const [showCurrent, setShowCurrent] = useState<boolean>(false)
  const [showNew, setshowNew] = useState<boolean>(false)
  const [showNow, setshowNow] = useState<boolean>(false)
  const [newPass, setNewPass] = useState<string>('')
  const [confirmPass, setConfirmPass] = useState<string>('')
  let onChangeNewPass = (event: React.ChangeEvent<HTMLInputElement>) => {
    setNewPass(event.target.value)
}
let onChangeConfirmPass = (event: React.ChangeEvent<HTMLInputElement>) => {
    setConfirmPass(event.target.value)
}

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
      const payload = {
            id_customer: formData.id_customer,
            fullname: formData.fullname,
            email: formData.email,
            phone: formData.phone,
            birth: formData.birth,
            soft_delete: formData.soft_delete,
      };
      console.log('Payload yang dikirim:', payload);
      const { ok, error } = await callAPI('/customer/store', 'POST', payload, true);
      if (ok) {
        console.log('success');
      } else {
        console.log(error);
      }
      window.location.reload();
    }
  }

  const { register, handleSubmit, formState: { errors } } = useForm<passwords>()
  const [loadingFormPassword, setLoadingFormPassword] = useState<boolean>(false)
  const [errorPassword, setErrorPassword] = useState<string>('')
  const onSubmitPassword: SubmitHandler<passwords> = async (data) => {
    setErrorPassword('')
    setLoadingFormPassword(true)

    const payload = {
      id_customer: id_customer,
      current_password: data.current_password,
      new_password: data.new_password
    }

    if(data.new_password == data.confirm_new_password){
      const { ok, error } = await callAPI('/customer/change-password', 'POST', payload, true);

      if(ok){
        setModalPassword(false);
        toast.success("Change Password Success!");
        setTimeout(function(){
          window.location.reload();
        }, 2000);
      }
      if (error) {
        setLoadingFormPassword(false)
        return setErrorPassword(error || 'Unknown error');
      }
    } else {
      setLoadingFormPassword(false)
      setErrorPassword('Password not match');
    }
    setLoadingFormPassword(false)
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

                    const selectedBirthDate = moment(item.selection.startDate).format('YYYY-MM-DD')
                    setFormData((prevData) => ({
                      ...prevData,
                      birth: selectedBirthDate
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
            <Form onSubmit={handleSubmit(onSubmitPassword)} className={styles.modalContent}>
              <div className={`${styles.modalContentCancel}`}>
                <div className={styles.formGroup}>
                  <label htmlFor="formCurrentPassword">Old Password</label>
                  {/* <input type="password" {...register('current_password')} id="formCurrentPassword" placeholder='Your old password' autoComplete="off" required /> */}
                  <div className={`${styles.formControl}`}>
                    <input type={showCurrent ? 'text' : 'password'} {...register('current_password')} placeholder='Your Current Password' autoComplete="off" required/>
                    <IconEye width={20} height={20} onClick={() => { setShowCurrent(prev => !prev) }} />
                  </div>
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="formNewPassword">New Password</label>
                  {/* <input type="password" {...register('new_password')} id="formNewPassword" placeholder='Your new password' autoComplete="off" required onChange={onChangeNewPass} /> */}
                  <div className={`${styles.formControl}`}>
                    <input type={showNew ? 'text' : 'password'} {...register('new_password')} placeholder='Your New Password' onChange={onChangeNewPass}/>
                    <IconEye width={20} height={20} onClick={() => { setshowNew(prev => !prev) }}/>
                  </div>
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="formConfirmNewPassword">Confirm New Password</label>
                  {/* <input type="password" {...register('confirm_new_password')} id="formConfirmNewPassword" placeholder='Confirm Your new password' autoComplete="off" required onChange={onChangeConfirmPass} /> */}
                  <div className={`${styles.formControl} ${newPass !== confirmPass && styles.passwordError}`}>
                    <input type={showNow ? 'text' : 'password'} {...register('confirm_new_password')} placeholder='Confirm Your New Password' onChange={onChangeConfirmPass}/>
                    <IconEye width={20} height={20} onClick={() => { setshowNow(prev => !prev) }}/>
                  </div>
                </div>
              </div>
              {newPass !== confirmPass && <p className={styles.formError}>the password didn't match</p>}
              {errorPassword && (<div className={styles.formError}>{errorPassword}</div>)}
              <Button disabled={loadingFormPassword || newPass !== confirmPass} variant="dark" className={`${styles.modalContentCancelButton}`} type={'submit'}>{!loadingFormPassword ? 'Update Password' : 'Please wait...'}</Button>
            </Form>
          </div>
        </Modal>
        {/* End Of : Modal Birth  */}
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
      </>
    )
  }
}

export default Page
