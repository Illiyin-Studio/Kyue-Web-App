'use client'

import React, { useState, useEffect, useRef } from "react"
import { Button, Container, Row, Col, Tab, Tabs, Nav, Badge, Modal } from 'react-bootstrap'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'
import "react-datepicker/dist/react-datepicker.css";

import styles from './page.module.scss'
import IconXMark24x24 from '@/assets/images/icons/x-mark-24x24.svg'
import IconMapPin from '@/assets/images/icons/icon-map-pin-v2.svg'
import IconStar from '@/assets/images/icons/icon-star.svg'
import salonOne from '@/assets/images/illustration/salon-1.png'
import { useSession } from "next-auth/react"
import { callAPI } from "@/lib/axiosHelper"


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

  const [location, setLocation] = useState<any>(null)
  const [data, setData] = useState<any>(null)
  const [okData, setOkData] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const [loading, setLoading] = useState<boolean>(false)

  const { data: session, status } = useSession()
  const id_customer = (status === 'authenticated' || session) ? Number(session.user.id) : null

  useEffect(() => {
    let getLocationStorage: any = localStorage.getItem('location')
    let locationStorage = JSON.parse(getLocationStorage)
    console.log('Location Storage', locationStorage);

    locationStorage && setLocation(locationStorage)
  }, [])

  useEffect(() => {
    location && retrievePartner()
  }, [location])

  const payload = {
    lat: location?.latitude,
    lng: location?.longitude,
    id_customer: id_customer,
  }

  const retrievePartner = async () => {
    setError('')

    setLoading(true)

    const { status, data, ok, error } = await callAPI('/search/show-saved-service', 'POST', payload, true)

    if (ok) {
      setData(data)
      setOkData(true)
    } else {
      setError(error || 'Unknown error')
    }
    setLoading(false)
  }

  console.log(data);
  console.log(okData);

  if (okData) {
    return (
      <>
        <div className={styles.savedServicesContainer}>
          <div className={styles.savedServicesHeader}>
            <h2>Saved Services</h2>
            <p className={styles.savedServicesHeaderDesc}>{data.length} Saved services</p>
          </div>
          <div className={styles.popularSlideWrapper}>
            {loading ? (
              <div className="text-center">Loading...</div>
            ) : !!data.length && data.map((data: any, index: any) => (
              <>
                <Link href={`/salon/${data.uuid}`} className={styles.popularSlideItem}>
                {data.profile_icon ? (
                  <Image className={styles.popularSlideItemImg} src={data.profile_icon} priority={true} alt='' width={256} height={210} />
                ): (
                  <div className={styles.imagePlaceholder}>
                    Image Not Available
                  </div>
                )}

                  <div className={styles.slideItemContent}>
                    <h4>{data.company_name}</h4>
                    <p>{data.address}</p>
                  </div>
                  <div className={styles.slideItemRatingLocation}>
                    <div className={styles.slideItemRating}>
                      <IconStar className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStar}`} />
                      <p>{data.star_rating}</p>
                    </div>
                    <span></span>
                    <div className={styles.slideItemLocation}>
                      <IconMapPin className={`svgr-icon ${styles.itemIconSrc} ${styles.IconMapPin}`} />
                      <p>{isNaN(parseFloat(data.distance)) ? '0' : parseFloat(data.distance).toFixed(1)} miles</p>
                    </div>
                  </div>
                </Link>
              </>
            ))}
          </div>
        </div >

        {/* Start Of : Modal Name  */}
        < Modal show={ModalName} onHide={handleModalNameClose} animation={true} centered={true}
          dialogClassName={`${styles.modalBootstrap} ${styles.modalCancel}`
          }
          contentClassName={`${styles.modalCancelContainer}`
          }>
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
        </Modal >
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
          dialogClassName={`${styles.modalBootstrap} ${styles.modalCancel}`}
          contentClassName={`${styles.modalCancelContainer}`}>
          <div className={`${styles.modalWrapper} ${styles.modalCancelWrapper}`}>
            <div className={styles.modalHeader}>
              <h4>Change Date of Birth</h4>
              <button className={styles.modalClose} onClick={() => { handleModalBirthClose() }}>
                <IconXMark24x24 className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark24x24}`} />
              </button>
            </div>
            <div className={styles.modalContent}>
              <div className={`${styles.modalContentCancel}`}>
                <div className={styles.formGroup}>
                  <label htmlFor="formUserEmail">Date of Birth</label>
                  <input type="number" name="userEmail" id="formUserEmail" placeholder='Your date of birth here' />
                </div>
              </div>
              <Button href="#" variant="dark" className={`${styles.modalContentCancelButton}`} onClick={() => { handleModalBirthClose() }}>Save Changes</Button>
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
