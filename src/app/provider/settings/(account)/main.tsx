'use client'

import React, { Fragment, useEffect, useState } from 'react'
import styles from './page.module.scss'
import { Button, Modal } from 'react-bootstrap'
import IconPencil from '@/assets/images/icons/icon-pencil.svg'
import IconCheck from '@/assets/images/icons/IconCheck.svg'
import IconXMark from '@/assets/images/icons/icon-x-mark.svg'
import { Session } from 'next-auth'
import { ProviderAccount } from '../../types'
import { callAPI } from '@/lib/axiosHelper'
import { useForm } from 'react-hook-form'
import LoadingState from '../../components/loading'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

type FormInputs = {
  [key: string]: {
    value: any
    isEditable: boolean
    hasChanged: boolean
  }
}

interface Props {
  session: Session
}

const Page = ({ session }: Props) => {
  const forms: { [key: string]: { label: string } } = {
    fullname: {
      label: 'Full Name'
    },
    email: {
      label: 'Email Address'
    },
    phone: {
      label: 'Phone Number'
    },
    birth: {
      label: 'Date of Birth'
    },
  }

  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')
  const [userData, setUserData] = useState<ProviderAccount | null>(null)
  const [formData, setFormData] = useState<FormInputs>()

  //for modal pop up change password
  const [ModalChangePassword, setModalChangePassword] = useState(false);
  const handleModalChangePasswordClose = () => setModalChangePassword(false);
  const handleModalChangePasswordShow = () => setModalChangePassword(true);

  const [loadingSubmission, setLoadingSubmission] = useState<boolean>(false)
  const [errorSubmission, setErrorSubmission] = useState<string>('')

  useEffect(() => {
    if (!userData) return

    const filteredFormData = formData || {}

    Object.keys(forms).map((key) => {
      if (Object.keys(forms).includes(key)) {
        filteredFormData[key] = {
          value: userData[key as keyof ProviderAccount],
          isEditable: false,
          hasChanged: false
        }
      }
    })

    setFormData(filteredFormData)
  }, [userData])

  const fetchAccountData = async () => {
    setError('')
    setLoading(true)

    // Prepare our payload
    const payload = {
      id_partner: session.user.id
    }

    // Let's hit the API
    const { data: result, ok } = await callAPI('/partner/show', 'POST', payload, true)

    if (ok && result) {
      setUserData(result as ProviderAccount)
    } else {
      setError(error || 'Unknown error')
    }

    setLoading(false)
  }

  const handleSubmit = async () => {
    const filteredFormData = formData || {}

    Object.keys(forms).map((key) => {
      if (Object.keys(forms).includes(key)) {
        console.log(filteredFormData[key]);
        filteredFormData[key] = { ...filteredFormData[key], isEditable: false }
      }
    })
    console.log({ formData, filteredFormData });

    setFormData(filteredFormData)


    setErrorSubmission('')
    setLoadingSubmission(true)


    // Prepare our payload
    const payload = {
      id_partner: session.user.id,
      ...(filteredFormData?.fullname?.value ? { fullname: filteredFormData.fullname.value } : {}),
      ...(filteredFormData?.email?.value ? { email: filteredFormData.email.value } : {}),
      ...(filteredFormData?.phone?.value ? { phone: filteredFormData.phone.value } : {}),
      ...(filteredFormData?.birth?.value ? { birth: filteredFormData.birth.value } : {}),

    }

    // Let's hit the API
    const { data: result, ok } = await callAPI('/partner/store', 'POST', payload, true)

    if (ok && result) {
      setUserData(result as ProviderAccount)

      const filteredFormData = formData || {}

      Object.keys(forms).map((key) => {
        if (Object.keys(forms).includes(key)) {
          filteredFormData[key] = {
            value: result[key as keyof ProviderAccount],
            isEditable: false,
            hasChanged: false
          }
        }
      })

      setFormData(filteredFormData)
      toast.success("Account Information Updated Successfully!");
    } else {
      setErrorSubmission(error || 'Unknown error')
      toast.error("Failed to Update Account Information!");
    }

    setLoadingSubmission(false)
  }

  useEffect(() => {
    fetchAccountData()
  }, [])


  return (
    <>
      <div className={styles.accountSettingsWrap}>
        <div className={styles.accountSettings}>
          {loading ? (
            <LoadingState
              title="Loading the data..."
              description="Please wait while we fetch the data, they'll be here shortly."
              style={{ alignItems: 'flex-start', textAlign: 'left', margin: 0, padding: 0 }} />
          ) : (error ? (
            <LoadingState
              title="Oops, we hit a snag!"
              description="Please try refreshing the page, and we'll have your data back on track soon!"
              style={{ alignItems: 'flex-start', textAlign: 'left', margin: 0, padding: 0 }} />
          ) : (
            <>
              <p className={styles.accountSettingsHeaderValue}>Account Settings</p>
              <div className={styles.accountSettingsHeader}>
                <p className={styles.accountSettingsHeaderValue}>Account Information</p>
                <p className={styles.accountSettingsHeaderDesc}>Manage your account information</p>
              </div>
              <div className={styles.accountSettingsContent}>
                {!!forms && Object.keys(forms).map((key, index) => (
                  <Fragment key={`form-item-${index}`}>
                    {index !== 0 && <div className={styles.accountSettingsSeparator} />}
                    <div className={styles.accountSettingsContentItem}>
                      <div className={styles.accountSettingsContentWrap} style={{ flex: 1 }}>
                        <p className={styles.accountSettingsContentLabel}>{forms[key].label}</p>
                        {!!formData?.[key]?.isEditable && !loadingSubmission ? (
                          <input
                            type={key === 'birth' ? 'date' : 'text'}
                            className={styles.accountSettingsContentValue}
                            value={!!formData?.[key] ? (formData[key]?.value || '') : ''}
                            onChange={(e) => setFormData(prevState => ({ ...prevState, [key]: { value: e.target.value, isEditable: true, hasChanged: true } }))}
                            style={{ width: key === 'birth' ? 'auto' : '100%' }}
                          />
                        ) : (
                          <p className={styles.accountSettingsContentValue}>{!!formData?.[key] ? (formData[key]?.value || '-') : '-'}</p>
                        )}
                      </div>
                      <button disabled={loadingSubmission} type="button" onClick={() => setFormData(prevState => ({ ...prevState, [key]: { value: prevState?.[key]?.value || '', isEditable: !prevState?.[key]?.isEditable, hasChanged: prevState?.[key]?.hasChanged || false } }))} className={styles.accountSettingsToggle}>
                        {!!formData?.[key]?.isEditable && !loadingSubmission ? (
                          <IconCheck className={`svgr-icon ${styles.accountSettingsIcon}`} width={16} height={16} />
                        ) : (
                          <IconPencil className={`svgr-icon ${styles.accountSettingsIcon}`} width={16} height={16} />
                        )}
                      </button>
                    </div>
                  </Fragment>
                ))}
              </div>
              <div className={styles.accountSettingsSecurity}>
                <p className={styles.accountSettingsHeaderValue}>Security</p>
                <button className={`btn btn-md ${styles.accountSettingsButton}`} onClick={(e) => { e.preventDefault(); handleModalChangePasswordShow(); }}>Change Password</button>
              </div>

              {errorSubmission && (
                <div className={styles.formError}>{errorSubmission}</div>
              )}

              <Button onClick={handleSubmit} disabled={loadingSubmission || !Object.keys(formData || {}).filter((key) => !!formData?.[key]?.hasChanged).length} variant="dark" className={`${styles.accountSettingsButtonBottom}`} type='submit'>{loadingSubmission ? 'Please wait...' : 'Save'}</Button>
            </>
          ))}
        </div>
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


      {/* Start Of : Modal Change Password */}
      <ChangePasswordModal
        show={ModalChangePassword}
        onHide={handleModalChangePasswordClose}
        sessionID={session.user.id}
      />
      {/* End Of : Modal Change Password */}
    </>
  )
}


interface ChangePasswordModalProps {
  show?: boolean
  onHide?: () => void
  sessionID: string
}

const ChangePasswordModal = ({ show, onHide, sessionID }: ChangePasswordModalProps) => {
  const [showCurrent, setShowCurrent] = useState<boolean>(false)
  const [showNow, setShowNow] = useState<boolean>(false)

  const [newPassword, setNewPassword] = useState<string>('')
  const [confirmNewPassword, setConfirmNewPassword] = useState<string>('')

  const [loadingSubmission, setLoadingSubmission] = useState<boolean>(false)
  const [errorSubmission, setErrorSubmission] = useState<string>('')

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!(!!newPassword.length && newPassword === confirmNewPassword)) return setErrorSubmission('Password must be the same!')

    setErrorSubmission('')
    setLoadingSubmission(true)

    // Prepare our payload
    const payload = {
      id_partner: sessionID,
      password: newPassword

    }

    // Let's hit the API
    const { ok, error } = await callAPI('/partner/store', 'POST', payload, true)

    if (ok) {
      setNewPassword('')
      setConfirmNewPassword('')
      onHide && onHide()
      toast.success("Password Changed Successfully!");
    } else {
      setErrorSubmission(error || 'Unknown error')
      toast.error("Failed to Change Password!");
    }

    setLoadingSubmission(false)
  }

  return (
    <>
      {/* Start Of : Modal Change Password */}
      <Modal show={show} onHide={onHide} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.modalChangePassword}`}
        contentClassName={`${styles.modalChangePasswordContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.modalChangePasswordWrapper}`}>
          <div className={styles.modalHeader}>
            <div className={styles.modalHeaderTitle}>
              <h4>Change Password</h4>
            </div>
            <button className={styles.modalClose} onClick={onHide}>
              <IconXMark className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <form onSubmit={onSubmit} className={`${styles.modalContentChangePassword}`}>
              <div className={styles.changePasswordForm}>
                <div className={styles.changePasswordFormItem}>
                  <label htmlFor="changePasswordNewPassword" className={styles.changePasswordFormLabel}>New Password</label>
                  <input id="changePasswordNewPassword"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                    minLength={8}
                    type={showCurrent ? 'text' : 'password'}
                    className={`${styles.changePasswordFormInput}`} placeholder="New Password" autoComplete="off" />
                </div>
                <div className={styles.changePasswordFormItem}>
                  <label htmlFor="changePasswordRepeatNewPassword" className={styles.changePasswordFormLabel}>Repeat New Password</label>
                  <input id="changePasswordRepeatNewPassword"
                    value={confirmNewPassword}
                    onChange={(e) => setConfirmNewPassword(e.target.value)}
                    required
                    minLength={8}
                    type={showNow ? 'text' : 'password'}
                    className={`${styles.changePasswordFormInput}`} placeholder="Repeat New Password" autoComplete="off" />
                </div>
              </div>

              {!!errorSubmission && (
                <div className={styles.formError} style={{ textAlign: 'center' }}>{errorSubmission}</div>
              )}

              <Button disabled={loadingSubmission} type="submit" variant="dark" className={`${styles.changePasswordFormSubmit}`}>{loadingSubmission ? 'Please wait...' : 'Change Password'}</Button>
            </form>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Add New Staff */}
    </>
  )
}

export default Page
