'use client'

import React, { useEffect, useState } from 'react'
import styles from './page.module.scss'
import { Button } from 'react-bootstrap'
import FormCheckInput from 'react-bootstrap/FormCheckInput'
import IconPencil from '@/assets/images/icons/icon-pencil.svg'
import EditIcon from '@/assets/images/icons/Pencil.svg'
import SaveIcon from '@/assets/images/icons/IconCheck.svg'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Session } from 'next-auth'
import { useUserContext } from '../../layout'
import LoadingState from '../../components/loading'
import moment from 'moment'
import { callAPI } from '@/lib/axiosHelper'


interface Props {
  session: Session
}

type Availabilities = {
  [key: string]: {
    id?: number
    start?: string
    end?: string
    isEditable?: boolean
    on?: boolean
  }
}

const Page = ({ session }: Props) => {
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')

  const [loadingSubmission, setLoadingSubmission] = useState<boolean>(false)
  const [errorSubmission, setErrorSubmission] = useState<string>('')

  const weekdaysShort = moment.weekdaysShort()
  const initialAvailabilites: Availabilities = {}
  weekdaysShort.map((day, index) => {
    initialAvailabilites[day] = {
      start: '00:00',
      end: '00:00',
      on: !!(index !== 0 && index !== weekdaysShort.length - 1),
      isEditable: false
    }
  })
  const generateTimeOptions = () => {
    const options = [];
    for (let hour = 7; hour <= 22; hour++) {
      for (let minute = 0; minute < 60; minute += 15) {
        const formattedHour = hour.toString().padStart(2, '0');
        const formattedMinute = minute.toString().padStart(2, '0');
        const time = `${formattedHour}:${formattedMinute}`;
        options.push({ label: time, value: time });
      }
    }
    return options;
  };
  const [availabilites, setAvailabilites] = useState<Availabilities>(initialAvailabilites)
  const timeOptions = generateTimeOptions();

  const handleSaveChanges = async () => {
    setErrorSubmission('')
    setLoadingSubmission(true)

      ; (() => {
        const updatedAvailabilities = availabilites

        Object.keys(updatedAvailabilities).map((key) => {
          if (Object.keys(updatedAvailabilities).includes(key)) {
            updatedAvailabilities[key] = {
              ...updatedAvailabilities[key],
              isEditable: false,
            }
          }
        })

        setAvailabilites(updatedAvailabilities)
      })()

    // Prepare our payload
    const payload = {
      id_partner_availability: Object.keys(availabilites).map((key) => availabilites[key].id),
      start_time: Object.keys(availabilites).map((key) => availabilites[key].on ? (availabilites[key].start || null) : null),
      end_time: Object.keys(availabilites).map((key) => availabilites[key].on ? (availabilites[key].end || null) : null),
      status: Object.keys(availabilites).map((key) => availabilites[key].on ? 1 : 0),
    }

    // Let's hit the API
    const { ok, error } = await callAPI('/partner-settings/update-availability', 'POST', payload, true)

    if (!ok) {
      setErrorSubmission(error || 'Unknown error')
      toast.error("Failed to Update Business Hours!");
    } else {
      toast.success("Business Hours Updated Successfully!");
    }

    setLoadingSubmission(false)
  }

  useEffect(() => {
    (async () => {
      setError('')
      setLoading(true)

      // Prepare our payload
      const payload = {
        id_partner: session.user.id
      }

      // Let's hit the API
      const { data: result, ok, error } = await callAPI('/partner-settings/show-availability', 'POST', payload, true)

      if (ok && result?.length) {
        const initialAvailabilites: Availabilities = availabilites
        weekdaysShort.map((day, index) => {
          const dayAvailability = (result as any[]).find((availability) => availability?.number_of_week === index)

          initialAvailabilites[day] = {
            id: dayAvailability?.id_partner_availability || null,
            start: dayAvailability?.start_time || '00:00',
            end: dayAvailability?.end_time || '00:00',
            on: dayAvailability?.status === 1 ? true : false,
            isEditable: false
          }
        })
        setAvailabilites(initialAvailabilites)
      } else {
        setError(error || 'Unknown error')
      }

      setLoading(false)
    })()
  }, [])


  return (
    <div className={styles.availableSettingsWrap}>
      <div className={styles.availableSettings}>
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
            <div className={styles.availableSettingsHeaderWrap}>
              <p className={styles.availableSettingsHeaderValue}>Business Hours</p>
              <p className={styles.availableSettingsHeaderDesc}>Manage your business hours</p>
            </div>
            <div className={styles.formBody}>
              <div className={styles.formAvailable}>
                {weekdaysShort.map((day, index) => (
                  <div key={`availability-${index}`} className={`${styles.formAvailableWrap}`}>
                    <div className={styles.formAvailableItem}>
                      <FormCheckInput
                        checked={!!availabilites?.[day].on}
                        onChange={(e) => setAvailabilites(prevState => ({ ...prevState, [day]: { ...prevState?.[day], on: e.target.checked } }))}
                        type="checkbox" name={`availability-${index}`} id={`availability-${index}`} />
                      <label htmlFor={`availability-${index}`} className={styles.formAvailableContent}>
                        <div className={`${styles.formAvailableContent} ${!availabilites?.[day].on ? styles.Gray : ''}`}>
                          <p>{day}</p>
                          {!!availabilites?.[day].isEditable ? (
                            <>
                              <select
                              onChange={(e) => setAvailabilites(prevState => ({ ...prevState, [day]: { ...prevState?.[day], start: e.target.value } }))}
                              value={availabilites?.[day].start || ''}

                              >
                                {timeOptions.map((option) => (
                                  <option key={option.value} value={option.value}>
                                    {option.label}
                                  </option>
                                ))}
                              </select>
                              <div style={{ paddingLeft: 12, paddingRight: 12 }}> - </div>
                              <select
                              onChange={(e) => setAvailabilites(prevState => ({ ...prevState, [day]: { ...prevState?.[day], end: e.target.value } }))}
                              value={availabilites?.[day].end || ''}
                              >
                                {timeOptions.map((option) => (
                                  <option key={option.value} value={option.value}>
                                    {option.label}
                                  </option>
                                ))}
                              </select>
                            </>
                          ) : (
                            <p>{!!availabilites?.[day].on ? `${moment(availabilites?.[day].start || '00:00:00', 'HH:mm:ss').format('HH:mm')} - ${moment(availabilites?.[day].end || '00:00:00', 'HH:mm:ss').format('HH:mm')}` : 'Closed'}</p>
                          )}
                        </div>
                      </label>
                    </div>
                    {!!availabilites?.[day].on && (
                      <div onClick={() => setAvailabilites(prevState => ({ ...prevState, [day]: { ...prevState?.[day], isEditable: !prevState?.[day].isEditable } }))} className={`${styles.formAvailableIcon}`} style={{ cursor: 'pointer' }}>
                        {!!availabilites?.[day].isEditable ? (
                          <SaveIcon className={`svgr-icon ${styles.IconPencil} ${styles.Pencil}`} width={16} height={16} />
                        ) : (
                          <EditIcon className={`svgr-icon ${styles.IconPencil} ${styles.Pencil}`} width={16} height={16} />
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {errorSubmission && (
              <div className={styles.formError}>{error}</div>
            )}

            <Button onClick={handleSaveChanges} disabled={loadingSubmission} variant="dark" className={`${styles.formButton}`} type='button'>{!loadingSubmission ? 'Save' : 'Please wait...'}</Button>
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
  )
}

export default Page
