'use client'

import React, { useState, useEffect, useRef, MouseEventHandler, Fragment, useCallback } from "react"
import { Button, Container, Row, Col, Tab, Tabs, Nav, Modal, Dropdown, DropdownButton } from 'react-bootstrap'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'

import styles from './page.module.scss'
import IconSearch from '@/assets/images/icons/icon-search.svg'
import DotsThreeOutline from '@/assets/images/icons/DotsThreeOutline.svg'
import CaretRight from '@/assets/images/icons/CaretRight.svg'
import CaretDown from '@/assets/images/icons/CaretDown.svg'
import ProfileBookingSP1Big from '@/assets/images/illustration/provider-staff-1.png'
import IconXMark from '@/assets/images/icons/icon-x-mark.svg'
import UserPlus from '@/assets/images/icons/UserPlus.svg'
import Camera from '@/assets/images/icons/Camera.svg'
import TrashIcon from '@/assets/images/icons/IconTrash.svg'
import IconCheck from '@/assets/images/icons/IconCheck.svg'
import Pencil from '@/assets/images/icons/Pencil.svg'
import EditIcon from '@/assets/images/icons/Pencil.svg'
import SaveIcon from '@/assets/images/icons/IconCheck.svg'
import { Session } from "next-auth"
import { PartnerAvailability, PartnerCategory, Staff, StaffList } from "./types"
import { callAPI } from "@/lib/axiosHelper"
import defaultProfileImage from '@/assets/images/default-profile.jpg'
import { SubmitHandler, useForm } from 'react-hook-form'
import useFetch from "@/hooks/useFetch"
import moment, { weekdays } from "moment"
import Resizer from "react-image-file-resizer"

interface Props {
  session: Session
}

const Page = ({ session }: Props) => {
  //for modal pop up add staff
  const [ModalAddStaff, setModalAddStaff] = useState(false);
  const handleModalAddStaffClose = () => setModalAddStaff(false);
  const handleModalAddStaffShow = () => setModalAddStaff(true);

  //for modal pop up booking detail
  const [ModalEditStaff, setModalEditStaff] = useState(false);
  const handleModalEditStaffClose = () => setModalEditStaff(false);
  const handleModalEditStaffShow = () => setModalEditStaff(true);

  const [search, setSearch] = useState<string>('')

  const alphabet = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'];
  const initialGroupedStaff: { [key: string]: StaffList[] } = {}
  alphabet.map((letter) => {
    initialGroupedStaff[letter.trim().toLowerCase()] = []
  })

  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')
  const [data, setData] = useState<StaffList[]>([])
  const [partnerAvailabilities, setPartnerAvailabilities] = useState<PartnerAvailability[] | null>(null)
  const [groupedStaff, setGroupedStaff] = useState<{ [key: string]: StaffList[] }>(initialGroupedStaff)

  const [loadingSelectedStaff, setLoadingSelectedStaff] = useState<boolean>(true)
  const [errorSelectedStaff, setErrorSelectedStaff] = useState<string>('')
  const [selectedStaff, setSelectedStaff] = useState<StaffList | null>(null)
  const [selectedStaffData, setSelectedStaffData] = useState<Staff | null>()

  const fetchInitialData = async () => {
    setError('')
    setLoading(true)

    // Prepare our payload
    const payload = {
      id_partner: session.user.id
    }

    // Let's hit the API
    const [{ ok, data, error }, { ok: availOK, data: availData, error: availError }] = await Promise.all([
      callAPI('/partner-staff/list', 'POST', payload, true),
      callAPI('/partner-settings/show-availability', 'POST', payload, true)
    ])

    if (ok && availOK) {
      setData(data?.length ? data as StaffList[] : [])
      setPartnerAvailabilities(availData?.length ? availData as PartnerAvailability[] : [])
    } else setError(error || availError || 'Unknown error')

    setLoading(false)
  }

  const fetchStaffList = async () => {
    setError('')
    setLoading(true)

    // Prepare our payload
    const payload = {
      id_partner: session.user.id
    }

    // Let's hit the API
    const { ok, data, error } = await callAPI('/partner-staff/list', 'POST', payload, true)

    if (ok) setData(data?.length ? data as StaffList[] : [])
    else setError(error || 'Unknown error')

    setLoading(false)
  }

  useEffect(() => {
    fetchInitialData()
  }, [])

  useEffect(() => {
    if (!selectedStaff) return
    (async () => {
      setLoadingSelectedStaff(true)
      setErrorSelectedStaff('')

      // Prepare our payload
      const payload = {
        id_staff: selectedStaff.id_staff
      }

      // Let's hit the API
      const { ok, data, error } = await callAPI('/partner-staff/details', 'POST', payload, true)

      if (ok && data) setSelectedStaffData(data as Staff)
      else setErrorSelectedStaff(error || 'Unknown error')

      setLoadingSelectedStaff(false)
    })()
  }, [selectedStaff])

  useEffect(() => {
    const newGroupedStaff = initialGroupedStaff

    data
      .filter(({ name, position }) => name.toLowerCase().trim().includes(search.toLowerCase().trim()) || position.toLowerCase().trim().includes(search.toLowerCase().trim()))
      .sort(function (a, b) {
        if (a.name.trim().toLowerCase() < b.name.trim().toLowerCase()) return -1
        if (a.name.trim().toLowerCase() > b.name.trim().toLowerCase()) return 1
        return 0
      })
      .map((staff, index) => {
        const firstLetter = staff.name.trim().toLowerCase().charAt(0)
        newGroupedStaff[firstLetter] = [...newGroupedStaff[firstLetter], staff]

        if (selectedStaff) {
          const updatedData = data.find(({ id_staff }) => id_staff === selectedStaff.id_staff)
          setSelectedStaff(updatedData || null)
        } else {
          if (index === 0) setSelectedStaff(staff)
        }
      })

    setGroupedStaff(newGroupedStaff)
  }, [data, search])


  return (
    <>
      {/* Start of : Booking Section Service Provider */}
      <section className={`${styles.main} ${styles.mainServiceProvider}`}>
        <div className={`${styles.mainWrapper} ${styles.staff}`}>
          {/* Start Of : Staff List */}
          <div className={`${styles.staffList}`}>
            {loading ? (
              <div className={`${styles.loadingState}`}>
                <h6>Loading the data...</h6>
                <p>Please wait while we fetch the data, they'll be here shortly.</p>
              </div>
            ) : (error ? (
              <div className={`${styles.loadingState}`}>
                <h6>Oops, we hit a snag!</h6>
                <p>Please try refreshing the page, and we'll have your data back on track soon!</p>
              </div>
            ) : (!data.length ? (
              <div className={`${styles.staffListHeader}`}>
                <div className={`${styles.staffListHeaderLeft}`}>
                  <h4 className={`${styles.staffListHeaderTitle}`}>Staff List</h4>
                  <p className={styles.staffListHeaderSubtitle}>You have no staff.</p>
                </div>
                <div className={`${styles.staffListHeaderRight}`}>
                  <Button variant="dark" className={`${styles.staffListHeaderRightButton} ${styles.button}`} onClick={(e) => { e.preventDefault(); handleModalAddStaffShow(); }}>Add New Staff</Button>
                </div>
              </div>
            ) : (!!Object.keys(groupedStaff).length ? (
              <>
                <div className={`${styles.staffListHeader}`}>
                  <div className={`${styles.staffListHeaderLeft}`}>
                    <h4 className={`${styles.staffListHeaderTitle}`}>Staff List</h4>
                    <p className={styles.staffListHeaderSubtitle}>You have {data.length} staff</p>
                  </div>
                  <div className={`${styles.staffListHeaderRight}`}>
                    <Button variant="dark" className={`${styles.staffListHeaderRightButton} ${styles.button}`} onClick={(e) => { e.preventDefault(); handleModalAddStaffShow(); }}>Add New Staff</Button>
                  </div>
                </div>
                <div className={`${styles.staffListSearch}`}>
                  <IconSearch className={`svgr-icon ${styles.staffListSearchSrc} ${styles.IconSearch}`} />
                  <input className={styles.staffListSearchInput} value={search} onChange={(e) => setSearch(e.target.value)} type="text" name="search" placeholder='What are you looking for?' autoComplete="off" />
                </div>
                <div className={`${styles.staffListWrapper}`}>
                  {Object.keys(groupedStaff).map((key, index) => !!groupedStaff[key].length && (
                    <div key={`grouped-staff-${key}`} className={`${styles.staffListGroups}`}>
                      <p className={styles.staffListGroupsTitle}>{key.toUpperCase()}</p>
                      {groupedStaff[key].map((staff, staffIndex) => (
                        <Button key={`staff-${key}-${index}-${staffIndex}`} onClick={() => !loadingSelectedStaff && setSelectedStaff(staff)} type="button" variant="" className={`${styles.staffListItem} ${selectedStaff?.id_staff === staff.id_staff ? styles.active : ''}`}>
                          <Image className={`${styles.staffListItemSrc}`} src={staff.profile_icon || defaultProfileImage} width={300} height={300} placeholder='empty' alt={staff.name} />
                          <div className={`${styles.staffListItemContent}`}>
                            <p className={`${styles.staffListItemTitle}`}>{staff.name}</p>
                            <p className={`${styles.staffListItemSubtitle}`}>{staff.position || ''}</p>
                          </div>
                          <CaretRight className={`svgr-icon ${styles.staffListItemArrow} ${styles.CaretRight}`} />
                        </Button>
                      ))}
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className={`${styles.loadingState}`}>
                <h6>Oops, no results found.</h6>
                <p>There's no staff data match with your filter.</p>
              </div>
            ))))}
          </div>
          {/* End Of : Staff List */}

          {/* Start Of : Staff Detail */}
          {(selectedStaff && !loading) && (
            <div className={`${styles.staffDetail}`}>
              {loadingSelectedStaff ? (
                <div className={`${styles.loadingState}`}>
                  <h6>Loading the staff details...</h6>
                  <p>Please wait while we fetch the data, they'll be here shortly.</p>
                </div>
              ) : ((errorSelectedStaff || !selectedStaffData) ? (
                <div className={`${styles.loadingState}`}>
                  <h6>Oops, we hit a snag!</h6>
                  <p>Please try refreshing the page, and we'll have your data back on track soon!</p>
                </div>
              ) : (
                <>
                  <div className={`${styles.staffDetailItem} ${styles.staffDetailProfile}`}>
                    <Image className={`${styles.staffDetailItemSrc}`} src={selectedStaff.profile_icon || defaultProfileImage} placeholder='empty' alt={selectedStaff.name} height={100} width={100} />
                    <div className={`${styles.staffDetailItemContent}`}>
                      <h2 className={`${styles.staffDetailItemTitle}`}>{selectedStaff.name}</h2>
                      <p className={`${styles.staffDetailItemSubtitle}`}>{selectedStaff.position}</p>
                    </div>
                    <Link href="#" className={styles.staffDetailItemSettings} onClick={(e) => { e.preventDefault(); handleModalEditStaffShow(); }}>
                      <DotsThreeOutline className={`svgr-icon ${styles.staffDetailItemSettingsSrc} ${styles.DotsThreeOutline}`} />
                    </Link>
                  </div>
                  <div className={styles.divider}></div>
                  {!!selectedStaffData.staff_specialization.length && (
                    <div className={`${styles.staffDetailItem} ${styles.specialization}`}>
                      <p className={styles.staffDetailItemTitle}>Specialization</p>
                      <div className={`${styles.specializationGroups}`}>
                        {selectedStaffData.staff_specialization.map((specialization, index) => (
                          <div key={`staff-specialization-${index}`} className={`${styles.specializationItems}`}>
                            <input type="checkbox" name="specializationInput" id={`staff-specialization-${index}`} className={styles.specializationInput} defaultChecked /><label htmlFor={`staff-specialization-${index}`} className={styles.specializationLabel}>{specialization.category}</label>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {!!selectedStaffData.staff_availability.length && (
                    <div className={`${styles.staffDetailItem} ${styles.hourAvailability}`}>
                      <p className={styles.staffDetailItemTitle}>Hour availability</p>
                      <div className={styles.hourAvailabilityGroup}>
                        {selectedStaffData.staff_availability.map(({ short_day, start_time, end_time, status }, index) => (
                          <div key={`staff-availability-${index}`} className={`${styles.hourAvailabilityItem} ${!(status === 1 && start_time && end_time) ? styles.offDay : ''}`}>
                            <div className={styles.hourAvailabilityItemName}>{short_day}</div>
                            <div className={styles.hourAvailabilityItemValue}> {(status === 1 && start_time && end_time) ? `${moment(start_time || '00:00:00', 'HH:mm:ss').format('HH:mm')} - ${moment(end_time || '00:00:00', 'HH:mm:ss').format('HH:mm')}` : 'Closed'}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {!!selectedStaffData.description && (
                    <div className={`${styles.staffDetailItem} ${styles.about}`}>
                      <p className={styles.staffDetailItemTitle}>About</p>
                      <p className={styles.aboutDetail}>{selectedStaffData.description}</p>
                    </div>
                  )}

                  {/* {!!selectedStaffData.review.length && ( */}
                  {/* 
                    //* Design changes, not implemented
                    <div className={`${styles.staffDetailItem} ${styles.review}`}>
                      <p className={styles.staffDetailItemTitle}>Reviews</p>
                      <div className={styles.reviewGroup}>
                        {selectedStaffData.review.map(({ star_rating, review_asset, comment }, index) => (showMoreReview || (!showMoreReview && index < 3)) && (
                          <Fragment key={`staff-review-${index}`}>
                            <div className={styles.reviewItem}>
                              <div className={styles.reviewProfile}>
                                <Image className={styles.reviewProfileSrc} src={defaultProfileImage} alt='Anonymous' />
                              </div>
                              <div className={styles.reviewContent}>
                                <div className={styles.reviewHeader}>
                                  <div className={styles.reviewNameRating}>
                                    <p className={styles.reviewName}>Anonymous</p>
                                    {star_rating && (
                                      <div className={styles.reviewRating}>
                                        {Array.from({ length: 5 }, (_, starIndex) => (
                                          <IconStar key={`staff-review-${index}-${starIndex}`} className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStar} ${starIndex < (star_rating || 0) ? styles.active : ''}`} />
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                  <div className={styles.reviewDates}>
                                    <p className={styles.reviewDatesText}>2 days ago</p>
                                  </div>
                                </div>
                                <div className={styles.reviewDetail}>
                                  <p className={styles.reviewDetailText}>{comment}</p>
                                </div>
                              </div>
                            </div>
                            <div className={styles.divider}></div>
                          </Fragment>
                        ))}
                        <Button type="button" onClick={() => setShowMoreReview(!showMoreReview)} variant="" className={styles.showMore}>{showMoreReview ? 'Show Less' : 'Show More'}</Button>
                      </div>
                    </div> */}
                  {/* )} */}
                </>
              ))}
            </div>
          )}
          {/* End Of : Staff Detail */}
        </div>
      </section>
      {/* End of : Booking Section Service Provider */}


      {/* Start Of : Modal Add New Staff */}
      {!!partnerAvailabilities && (
        <AddStaffModal
          show={ModalAddStaff}
          onHide={handleModalAddStaffClose}
          sessionID={session.user.id}
          reloadStaffList={fetchStaffList}
          partnerAvailabilities={partnerAvailabilities}
        />
      )}
      {/* End Of : Modal Add New Staff */}


      {/* Start Of : Modal Edit Staff */}
      {(!!selectedStaffData && !!partnerAvailabilities) && (
        <EditStaffModal
          show={ModalEditStaff}
          onHide={handleModalEditStaffClose}
          staff={selectedStaffData}
          sessionID={session.user.id}
          reloadStaffList={fetchStaffList}
          partnerAvailabilities={partnerAvailabilities}
        />
      )}
      {/* End Of : Modal Edit Staff */}
    </>
  )
}


type NewStaffInputs = {
  name: string,
  email: string,
  position: string,
  description: string,
}

type Availabilities = {
  [key: string]: {
    start?: string
    end?: string
    isEditable?: boolean
    on?: boolean
  }
}

interface AddStaffModalProps {
  show?: boolean
  onHide?: () => void
  sessionID: string
  reloadStaffList: () => void
  partnerAvailabilities: PartnerAvailability[]
}

const AddStaffModal = ({ show, onHide, sessionID, reloadStaffList, partnerAvailabilities }: AddStaffModalProps) => {
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const { register, handleSubmit, formState: { errors }, reset } = useForm<NewStaffInputs>()

  //for modal pop up specialization  
  const [isDropdownSpecializationVisible, setDropdownSpecializationVisible] = useState(false);
  const specializationSelectRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        specializationSelectRef.current &&
        !specializationSelectRef.current.contains(event.target as Node)
      ) {
        setDropdownSpecializationVisible(false);
      }
    }

    window.addEventListener('click', handleClickOutside);

    return () => {
      window.removeEventListener('click', handleClickOutside);
    };
  }, []);


  const handleDropdownClick: MouseEventHandler<HTMLDivElement> = (event: any) => {
    // Prevent event propagation to the window click handler
    event.stopPropagation();
  };

  const toggleDropdown = () => {
    setDropdownSpecializationVisible(!isDropdownSpecializationVisible);
  };

  const [selectedSpecializations, setSelectedSpecializations] = useState<PartnerCategory[]>([])

  // Fetch data for pertner categories/specialization
  const { loading: categoriesLoading, data: categoriesData, error: categoriesError }: { loading: boolean, data: PartnerCategory[], ok: boolean, error: string } = useFetch('/partner-service/list', 'POST', { id_partner: sessionID }, true)

  const initialAvailabilites: Availabilities = {}
  const weekdaysShort = moment.weekdaysShort()
  weekdaysShort.map((day, index) => {
    initialAvailabilites[day] = {
      start: partnerAvailabilities?.[index]?.start_time ? moment(partnerAvailabilities[index].start_time || '00:00:00', 'HH:mm:ss').format('HH:mm') : '09:00',
      end: partnerAvailabilities?.[index]?.end_time ? moment(partnerAvailabilities[index].end_time || '00:00:00', 'HH:mm:ss').format('HH:mm') : '17:00',
      on: partnerAvailabilities?.[index]?.status === 1,
      isEditable: false
    }
  })

  const [availabilites, setAvailabilites] = useState<Availabilities>(initialAvailabilites)

  const [profileImage, setProfileImage] = useState<string | null>()
  const profileImageFileChangeHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files?.length) return

    try {
      Resizer.imageFileResizer(
        event.target.files[0],
        500,
        500,
        "JPEG",
        75,
        0,
        (uri) => {
          setProfileImage(uri as string)
        },
        "base64",
        300,
        300
      );
    } catch (err) {
      console.log(err);
    }
  }

  // Form submit handler 
  const onSubmit: SubmitHandler<NewStaffInputs> = async (data) => {
    setError('')

    if (categoriesData.length && !selectedSpecializations.length) return setError('Please select at least one specialization')

    const payload = {
      ...data,
      id_partner: sessionID,
      profile_icon: profileImage || null,
      availability_days: Object.keys(availabilites).map((key) => key),
      availability_start_time: Object.keys(availabilites).map((key) => availabilites[key].on ? (availabilites[key].start || null) : null),
      availability_end_time: Object.keys(availabilites).map((key) => availabilites[key].on ? (availabilites[key].end || null) : null),
      availability_status: Object.keys(availabilites).map((key) => availabilites[key].on ? 1 : 0),
      specialization: selectedSpecializations.map(({ id_category }) => id_category)
    }

    setLoading(true)

    // Let's hit the API
    const { ok, error } = await callAPI('/partner-staff/store', 'POST', payload, true)

    // You just need the 'ok' indicator to detect is it success or not
    if (ok) {
      reset()
      setProfileImage(null)
      setAvailabilites(initialAvailabilites)
      setSelectedSpecializations([])
      reloadStaffList()
      onHide && onHide()
    } else {
      // Set our error state
      setError(error || 'Unknown error')
    }

    setLoading(false)
  }


  return (
    <>
      {/* Start Of : Modal Add New Staff */}
      <Modal show={show} onHide={onHide} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.modalAddStaff}`}
        contentClassName={`${styles.modalAddStaffContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.modalAddStaffWrapper}`}>
          <div className={styles.modalHeader}>
            <div className={styles.modalHeaderTitle}>
              <h4>Add New Staff</h4>
            </div>
            <button className={styles.modalClose} onClick={onHide}>
              <IconXMark className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <form onSubmit={handleSubmit(onSubmit)} className={`${styles.modalContentAddStaff}`}>
              <div className={`${styles.addStaffProfile}`}>
                <div className={`${styles.addStaffProfileImage} ${!profileImage ? styles.empty : ''}`}>
                  {profileImage ? (
                    <Image className={`${styles.addStaffProfileImageSrc}`} src={profileImage || defaultProfileImage} placeholder='empty' alt='' height={100} width={100} />
                  ) : (
                    <UserPlus className={`svgr-icon ${styles.addStaffProfileImageSrc} ${styles.UserPlus}`} />
                  )}
                </div>
                <div className={`${styles.addStaffProfileForm}`}>
                  <label htmlFor="addStaffProfileFormInput" className={`${styles.addStaffProfileFormLabel}`}>
                    <Camera className={`svgr-icon ${styles.addStaffProfileFormLabelSrc} ${styles.Camera}`} />
                    <span className={styles.addStaffProfileFormLabelText}>{profileImage ? 'Change Picture' : 'Upload Picture'}</span>
                  </label>
                  <input onChange={profileImageFileChangeHandler} type="file" accept="image/*" name="addStaffProfileFormInput" id="addStaffProfileFormInput" className={`${styles.addStaffProfileFormInput}`} />
                </div>
                {/* 
                  //* Just for delete picture button
                  {!!profileImage && (
                    <div className={styles.addStaffProfileForm}>
                      <div className={`${styles.addStaffProfileFormLabel} ${styles.red}`}>
                        <TrashIcon className={`svgr-icon ${styles.addStaffProfileFormLabelSrc} ${styles.Camera}`} />
                        <span onClick={() => setProfileImage(null)}>Delete Picture</span>
                      </div>
                    </div>
                  )}
                 */}
              </div>
              <div className={styles.addStaffForm}>
                <div className={styles.addStaffFormItem}>
                  <label htmlFor="addStaffName" className={styles.addStaffFormLabel}>Name</label>
                  <input
                    {...register('name')}
                    id="addStaffName"
                    required
                    type="text"
                    className={`${styles.addStaffFormInput} ${errors.name && styles.error}`}
                    placeholder="Your Name"
                    autoComplete="off"
                  />
                </div>
                <div className={styles.addStaffFormItem}>
                  <label htmlFor="addStaffEmail" className={styles.addStaffFormLabel}>Email Address</label>
                  <input
                    {...register('email')}
                    id="addStaffEmail"
                    required
                    type="email"
                    className={`${styles.addStaffFormInput} ${errors.email && styles.error}`}
                    placeholder="Your Email Address"
                    autoComplete="off"
                  />
                </div>
                <div className={styles.addStaffFormItem}>
                  <label htmlFor="addStaffPosition" className={styles.addStaffFormLabel}>Position</label>
                  <input
                    {...register('position')}
                    id="addStaffPosition"
                    required
                    type="text"
                    className={`${styles.addStaffFormInput} ${errors.position && styles.error}`}
                    placeholder="Your Position"
                    autoComplete="off"
                  />
                  {/* 
                    //* Hardcoded select field, just for backup
                    <select {...register('position')} defaultValue="" id="addStaffPosition" required className={`${styles.addStaffFormInput} ${styles.addStaffFormInputSelect} ${errors.position && styles.error}`}>
                      <option value="" disabled>Your Position</option>
                      <option value="Owner">Owner</option>
                      <option value="Manager">Manager</option>
                      <option value="Team Member">Team Member</option>
                      <option value="Staff Member">Staff Member</option>
                    </select>
                   */}
                </div>
                <div className={`${styles.addStaffFormItem} ${styles.hourAvailability}`}>
                  <p className={styles.addStaffFormLabel}>Hour Availability</p>
                  <div className={styles.hourAvailabilityGroup}>
                    {weekdaysShort.map((day, index) => (
                      <div key={`add-staff-availability-${index}`} className={`${styles.hourAvailabilityItem}`}>
                        <input
                          checked={!initialAvailabilites[day]?.on ? false : !!availabilites?.[day].on}
                          onChange={(e) => !!initialAvailabilites[day]?.on && setAvailabilites(prevState => ({ ...prevState, [day]: { ...prevState?.[day], on: e.target.checked } }))}
                          type="checkbox" id={`add-staff-availability-${index}`} className={styles.hourAvailabilityItemInput} />
                        <label htmlFor={`add-staff-availability-${index}`} className={styles.hourAvailabilityItemLabel} style={{ cursor: !initialAvailabilites[day]?.on ? 'default' : 'pointer' }}>
                          <span className={styles.checkBox}>
                            <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} />
                          </span>
                          <div className={`${styles.hourAvailabilityContent}`}>
                            <div className={styles.hourAvailabilityItemName}>{day}</div>
                            {!!availabilites?.[day].isEditable ? (
                              <>
                                <input
                                  value={availabilites?.[day].start || '09:00'}
                                  min={moment(partnerAvailabilities[index].start_time, 'HH:mm:ss').isValid() ? moment(partnerAvailabilities[index].start_time, 'HH:mm:ss').format('HH:mm') : undefined}
                                  onChange={(e) => {
                                    if (moment(e.target.min, 'HH:mm').isValid() && moment(e.target.value, 'HH:mm').isValid()) {
                                      if (moment(e.target.min, 'HH:mm').isSameOrBefore(moment(e.target.value, 'HH:mm'))) setAvailabilites(prevState => ({ ...prevState, [day]: { ...prevState?.[day], start: e.target.value } }))
                                    } else {
                                      setAvailabilites(prevState => ({ ...prevState, [day]: { ...prevState?.[day], start: e.target.value } }))
                                    }
                                  }}
                                  type="time" style={{ border: 'none', outline: 'none', padding: 0 }} />
                                <div style={{ paddingLeft: 12, paddingRight: 12 }}> - </div>
                                <input
                                  value={availabilites?.[day].end || '17:00'}
                                  max={moment(partnerAvailabilities[index].end_time, 'HH:mm:ss').isValid() ? moment(partnerAvailabilities[index].end_time, 'HH:mm:ss').format('HH:mm') : undefined}
                                  onChange={(e) => {
                                    if (moment(e.target.value, 'HH:mm').isValid() && moment(e.target.max, 'HH:mm').isValid()) {
                                      if (moment(e.target.value, 'HH:mm').isSameOrBefore(moment(e.target.max, 'HH:mm'))) setAvailabilites(prevState => ({ ...prevState, [day]: { ...prevState?.[day], end: e.target.value } }))
                                    } else {
                                      setAvailabilites(prevState => ({ ...prevState, [day]: { ...prevState?.[day], end: e.target.value } }))
                                    }
                                  }}
                                  type="time" style={{ border: 'none', outline: 'none', padding: 0 }} />
                              </>
                            ) : (
                              <div className={styles.hourAvailabilityItemValue}>{!!availabilites?.[day].on ? `${moment(availabilites?.[day].start || '09:00:00', 'HH:mm:ss').format('HH:mm')} - ${moment(availabilites?.[day].end || '17:00:00', 'HH:mm:ss').format('HH:mm')}` : 'Closed'}</div>
                            )}
                          </div>
                        </label>
                        {!!availabilites?.[day].on && (
                          <div onClick={() => setAvailabilites(prevState => ({ ...prevState, [day]: { ...prevState?.[day], isEditable: !prevState?.[day].isEditable } }))} className={`${styles.hourAvailabilityEdit}`} style={{ cursor: 'pointer' }}>
                            {!!availabilites?.[day].isEditable ? (
                              <SaveIcon className={`svgr-icon ${styles.hourAvailabilityEditIcon} ${styles.Pencil}`} />
                            ) : (
                              <EditIcon className={`svgr-icon ${styles.hourAvailabilityEditIcon} ${styles.Pencil}`} />
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
                {!!categoriesData?.length && (
                  <div className={`${styles.addStaffFormItem} ${styles.specialization}`}>
                    <p className={styles.addStaffFormLabel}>Specialization</p>
                    <div className={`${styles.specializationSelect}`} onClick={toggleDropdown} ref={specializationSelectRef}>
                      <p className={`${styles.specializationSelectValue} ${selectedSpecializations.length > 0 ? '' : styles.empty}`}>{selectedSpecializations.length ? selectedSpecializations.map(({ categories: { category } }) => category).join(', ') : 'Your Specialization'}</p>
                      <CaretDown className={`svgr-icon ${styles.specializationSelectIcon} ${styles.CaretDown}`} />
                    </div>
                    <div className={`${styles.specializationSelectDropdown} ${isDropdownSpecializationVisible ? '' : styles.none}`} onClick={handleDropdownClick}>
                      <div className={`${styles.specializationSelectDropdownGroups}`}>
                        {categoriesData.map((category, index) => (
                          <div key={`add-staff-specialization-${index}`} className={`${styles.specializationSelectDropdownItems}`}>
                            <input
                              type="checkbox"
                              name="specializationSelectDropdownInput"
                              id={`addStaffSpecialization${index}`}
                              value={category.categories.category}
                              className={styles.specializationSelectDropdownInput}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  if (!(selectedSpecializations.findIndex(({ categories }) => categories.id_category === category.id_category) > -1)) setSelectedSpecializations(prevState => [...prevState, category])
                                } else {
                                  setSelectedSpecializations(prevState => prevState.filter(({ categories }) => categories.id_category !== category.id_category))
                                }
                              }}
                              checked={selectedSpecializations.findIndex(({ categories }) => categories.id_category === category.id_category) > -1}
                            />
                            <label
                              htmlFor={`addStaffSpecialization${index}`}
                              className={styles.specializationSelectDropdownLabel}
                            >
                              <span className={styles.specializationSelectDropdownLabelSpan}>
                                {category.categories.category}
                              </span>
                              <span className={styles.checkBox}>
                                <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} />
                              </span>
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
                <div className={`${styles.addStaffFormItem} ${styles.description}`}>
                  <p className={styles.addStaffFormLabel}>Description</p>
                  <textarea
                    {...register('description')}
                    id="addStaffDescription"
                    required
                    className={`${styles.addStaffFormInput} ${styles.addStaffFormInputTextarea} ${errors.description && styles.error}`}
                    placeholder="Your Description"
                    autoComplete="off"></textarea>
                </div>

              </div>

              {error && (
                <div className={styles.formError}>{error}</div>
              )}

              <Button disabled={loading} type="submit" variant="dark" className={`${styles.addStaffFormSubmit}`}>{!loading ? 'Submit' : 'Please wait...'}</Button>
            </form>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Add New Staff */}
    </>
  )
}

interface EditStaffModalProps {
  show?: boolean
  onHide?: () => void
  staff: Staff
  sessionID: string
  reloadStaffList: () => void
  partnerAvailabilities: PartnerAvailability[]
}

const EditStaffModal = ({ show, onHide, staff, sessionID, reloadStaffList, partnerAvailabilities }: EditStaffModalProps) => {
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm<NewStaffInputs>()

  //for modal pop up specialization  
  const [isDropdownSpecializationVisible, setDropdownSpecializationVisible] = useState(false);
  const specializationSelectRef = useRef<HTMLDivElement | null>(null);


  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        specializationSelectRef.current &&
        !specializationSelectRef.current.contains(event.target as Node)
      ) {
        setDropdownSpecializationVisible(false);
      }
    }

    window.addEventListener('click', handleClickOutside);

    return () => {
      window.removeEventListener('click', handleClickOutside);
    };
  }, []);


  const handleDropdownClick: MouseEventHandler<HTMLDivElement> = (event: any) => {
    // Prevent event propagation to the window click handler
    event.stopPropagation();
  };

  const toggleDropdown = () => {
    setDropdownSpecializationVisible(!isDropdownSpecializationVisible);
  };

  const [selectedSpecializations, setSelectedSpecializations] = useState<PartnerCategory[]>([])

  // Fetch data for pertner categories/specialization
  const { loading: categoriesLoading, data: categoriesData, error: categoriesError }: { loading: boolean, data: PartnerCategory[], ok: boolean, error: string } = useFetch('/partner-service/list', 'POST', { id_partner: sessionID }, true)

  const weekdaysShort = moment.weekdaysShort()
  const initialAvailabilites: Availabilities = {}
  weekdaysShort.map((day, index) => {
    initialAvailabilites[day] = {
      start: partnerAvailabilities?.[index]?.start_time ? moment(partnerAvailabilities[index].start_time || '00:00:00', 'HH:mm:ss').format('HH:mm') : '09:00',
      end: partnerAvailabilities?.[index]?.end_time ? moment(partnerAvailabilities[index].end_time || '00:00:00', 'HH:mm:ss').format('HH:mm') : '17:00',
      on: partnerAvailabilities?.[index]?.status === 1,
      isEditable: false
    }
  })
  const [availabilites, setAvailabilites] = useState<Availabilities>(initialAvailabilites)

  const [profileImage, setProfileImage] = useState<string | null>(staff.profile_icon || null)
  const profileImageFileChangeHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files?.length) return

    try {
      Resizer.imageFileResizer(
        event.target.files[0],
        500,
        500,
        "JPEG",
        75,
        0,
        (uri) => {
          setProfileImage(uri as string)
        },
        "base64",
        300,
        300
      );
    } catch (err) {
      console.log(err);
    }
  }

  // Form submit handler 
  const onSubmit: SubmitHandler<NewStaffInputs> = async (data) => {
    setError('')

    if (categoriesData.length && !selectedSpecializations.length) return setError('Please select at least one specialization')

    const payload = {
      ...data,
      id_staff: staff.id_staff,
      id_partner: sessionID,
      ...((profileImage && profileImage !== staff.profile_icon) ? { profile_icon: profileImage || null } : {}),
      availability_days: Object.keys(availabilites).map((key) => key),
      availability_start_time: Object.keys(availabilites).map((key) => availabilites[key].on ? (availabilites[key].start || null) : null),
      availability_end_time: Object.keys(availabilites).map((key) => availabilites[key].on ? (availabilites[key].end || null) : null),
      availability_status: Object.keys(availabilites).map((key) => availabilites[key].on ? 1 : 0),
      specialization: selectedSpecializations.map(({ id_partner_category }) => id_partner_category)
    }

    setLoading(true)

    // Let's hit the API
    const { ok, error } = await callAPI('/partner-staff/store', 'POST', payload, true)

    // You just need the 'ok' indicator to detect is it success or not
    if (ok) {
      onHide && onHide()
      // reset()
      // setProfileImage(null)
      // setAvailabilites([])
      // setSelectedSpecializations([])
      reloadStaffList()
    } else {
      // Set our error state
      setError(error || 'Unknown error')
    }

    setLoading(false)
  }

  useEffect(() => {
    setValue('name', staff.name || '')
    setValue('email', staff.email || '')
    setValue('position', staff.position || '')
    setValue('description', staff.description || '')

    setProfileImage(staff.profile_icon || null)

    const initialAvailabilites: Availabilities = {}
    weekdaysShort.map((day, index) => {
      const dayAvailability = staff.staff_availability.find(({ number_of_week }) => number_of_week === index)

      initialAvailabilites[day] = {
        start: dayAvailability?.start_time || '00:00',
        end: dayAvailability?.end_time || '00:00',
        on: dayAvailability?.status === 1 ? true : false,
        isEditable: false
      }
    })
    setAvailabilites(initialAvailabilites)

    const initialSpecializations: PartnerCategory[] = staff.staff_specialization.map((specialization) => ({
      id_partner_category: specialization.id_staff_specialization,
      id_partner: Number(sessionID),
      id_category: specialization.id_category,
      color: specialization.color,
      categories: {
        id_category: specialization.id_category,
        category: specialization.category,
      }
    }))
    setSelectedSpecializations(initialSpecializations)
  }, [staff])

  return (
    <>
      {/* Start Of : Modal Add New Staff */}
      <Modal show={show} onHide={onHide} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.modalEditStaff}`}
        contentClassName={`${styles.modalEditStaffContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.modalEditStaffWrapper}`}>
          <div className={styles.modalHeader}>
            <div className={styles.modalHeaderTitle}>
              <h4>Edit Staff</h4>
            </div>
            <button className={styles.modalClose} onClick={onHide}>
              <IconXMark className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <form onSubmit={handleSubmit(onSubmit)} className={`${styles.modalContentEditStaff}`}>
              <div className={`${styles.editStaffProfile}`}>
                <div className={`${styles.editStaffProfileImage}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Image className={`${styles.editStaffProfileImageSrc}`} src={profileImage || defaultProfileImage} placeholder='empty' alt='' height={100} width={100} />
                </div>
                <div className={`${styles.editStaffProfileForm}`}>
                  <label htmlFor="editStaffProfileFormInput" className={`${styles.editStaffProfileFormLabel}`}>
                    <Camera className={`svgr-icon ${styles.editStaffProfileFormLabelSrc} ${styles.Camera}`} />
                    <span className={styles.editStaffProfileFormLabelText}>{profileImage ? 'Change Picture' : 'Upload Picture'}</span>
                  </label>
                  <input onChange={profileImageFileChangeHandler} type="file" accept="image/*" name="editStaffProfileFormInput" id="editStaffProfileFormInput" className={`${styles.editStaffProfileFormInput}`} />
                </div>
              </div>
              <div className={styles.editStaffForm}>
                <div className={styles.editStaffFormItem}>
                  <label htmlFor="editStaffName" className={styles.editStaffFormLabel}>Name</label>
                  <input
                    {...register('name')}
                    id="editStaffName"
                    required
                    type="text"
                    className={`${styles.editStaffFormInput} ${errors.name && styles.error}`}
                    placeholder="Your Name"
                    autoComplete="off" />
                </div>
                <div className={styles.editStaffFormItem}>
                  <label htmlFor="editStaffEmail" className={styles.editStaffFormLabel}>Email Address</label>
                  <input
                    {...register('email')}
                    id="editStaffEmail"
                    required
                    type="email"
                    className={`${styles.editStaffFormInput} ${errors.email && styles.error}`}
                    placeholder="Your Email Address"
                    autoComplete="off" />
                </div>
                <div className={styles.editStaffFormItem}>
                  <label htmlFor="editStaffPosition" className={styles.editStaffFormLabel}>Position</label>
                  <input
                    {...register('position')}
                    id="editStaffPosition"
                    required
                    type="text"
                    className={`${styles.editStaffFormInput} ${errors.position && styles.error}`}
                    placeholder="Your Position"
                    autoComplete="off"
                  />
                </div>
                <div className={`${styles.editStaffFormItem} ${styles.hourAvailability}`}>
                  <p className={styles.editStaffFormLabel}>Hour Availability</p>
                  <div className={styles.hourAvailabilityGroup}>
                    {weekdaysShort.map((day, index) => (
                      <div key={`add-staff-availability-${index}`} className={`${styles.hourAvailabilityItem}`}>
                        <input
                          checked={!!availabilites?.[day].on}
                          onChange={(e) => !(!initialAvailabilites[day]?.on && e.target.checked) && setAvailabilites(prevState => ({ ...prevState, [day]: { ...prevState?.[day], on: e.target.checked } }))}
                          type="checkbox" id={`add-staff-availability-${index}`} className={styles.hourAvailabilityItemInput} />
                        <label htmlFor={`add-staff-availability-${index}`} className={styles.hourAvailabilityItemLabel}>
                          <span className={styles.checkBox}>
                            <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} />
                          </span>
                          <div className={`${styles.hourAvailabilityContent}`}>
                            <div className={styles.hourAvailabilityItemName}>{day}</div>
                            {!!availabilites?.[day].isEditable ? (
                              <>
                                <input
                                  value={availabilites?.[day].start || '00:00'}
                                  min={moment(partnerAvailabilities[index].start_time, 'HH:mm:ss').isValid() ? moment(partnerAvailabilities[index].start_time, 'HH:mm:ss').format('HH:mm') : undefined}
                                  onChange={(e) => {
                                    if (moment(e.target.min, 'HH:mm').isValid() && moment(e.target.value, 'HH:mm').isValid()) {
                                      if (moment(e.target.min, 'HH:mm').isSameOrBefore(moment(e.target.value, 'HH:mm'))) setAvailabilites(prevState => ({ ...prevState, [day]: { ...prevState?.[day], start: e.target.value } }))
                                    } else {
                                      setAvailabilites(prevState => ({ ...prevState, [day]: { ...prevState?.[day], start: e.target.value } }))
                                    }
                                  }}
                                  type="time" style={{ border: 'none', outline: 'none', padding: 0 }} />
                                <div style={{ paddingLeft: 12, paddingRight: 12 }}> - </div>
                                <input
                                  value={availabilites?.[day].end || '00:00'}
                                  max={moment(partnerAvailabilities[index].end_time, 'HH:mm:ss').isValid() ? moment(partnerAvailabilities[index].end_time, 'HH:mm:ss').format('HH:mm') : undefined}
                                  onChange={(e) => {
                                    if (moment(e.target.value, 'HH:mm').isValid() && moment(e.target.max, 'HH:mm').isValid()) {
                                      if (moment(e.target.value, 'HH:mm').isSameOrBefore(moment(e.target.max, 'HH:mm'))) setAvailabilites(prevState => ({ ...prevState, [day]: { ...prevState?.[day], end: e.target.value } }))
                                    } else {
                                      setAvailabilites(prevState => ({ ...prevState, [day]: { ...prevState?.[day], end: e.target.value } }))
                                    }
                                  }}
                                  type="time" style={{ border: 'none', outline: 'none', padding: 0 }} />
                              </>
                            ) : (
                              <div className={styles.hourAvailabilityItemValue}>{!!availabilites?.[day].on ? `${moment(availabilites?.[day].start || '00:00:00', 'HH:mm:ss').format('HH:mm')} - ${moment(availabilites?.[day].end || '00:00:00', 'HH:mm:ss').format('HH:mm')}` : 'Closed'}</div>
                            )}
                          </div>
                        </label>
                        {!!availabilites?.[day].on && (
                          <div onClick={() => setAvailabilites(prevState => ({ ...prevState, [day]: { ...prevState?.[day], isEditable: !prevState?.[day].isEditable } }))} className={`${styles.hourAvailabilityEdit}`} style={{ cursor: 'pointer' }}>
                            {!!availabilites?.[day].isEditable ? (
                              <SaveIcon className={`svgr-icon ${styles.hourAvailabilityEditIcon} ${styles.Pencil}`} />
                            ) : (
                              <EditIcon className={`svgr-icon ${styles.hourAvailabilityEditIcon} ${styles.Pencil}`} />
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
                {!!categoriesData?.length && (
                  <div className={`${styles.editStaffFormItem} ${styles.specialization}`}>
                    <p className={styles.editStaffFormLabel}>Specialization</p>
                    <div className={`${styles.specializationSelect}`} onClick={toggleDropdown} ref={specializationSelectRef}>
                      <p className={`${styles.specializationSelectValue} ${selectedSpecializations.length > 0 ? '' : styles.empty}`}>{selectedSpecializations.length ? selectedSpecializations.map(({ categories: { category } }) => category).join(', ') : 'Your Specialization'}</p>
                      <CaretDown className={`svgr-icon ${styles.specializationSelectIcon} ${styles.CaretDown}`} />
                    </div>
                    <div className={`${styles.specializationSelectDropdown} ${isDropdownSpecializationVisible ? '' : styles.none}`} onClick={handleDropdownClick}>
                      <div className={`${styles.specializationSelectDropdownGroups}`}>
                        {categoriesData.map((category, index) => (
                          <div key={`add-staff-specialization-${index}`} className={`${styles.specializationSelectDropdownItems}`}>
                            <input
                              type="checkbox"
                              name="specializationSelectDropdownInput"
                              id={`editStaffSpecialization${index}`}
                              value={category.categories.category}
                              className={styles.specializationSelectDropdownInput}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  if (!(selectedSpecializations.findIndex(({ id_category }) => id_category === category.id_category) > -1)) setSelectedSpecializations(prevState => [...prevState, category])
                                } else {
                                  setSelectedSpecializations(prevState => prevState.filter(({ id_category }) => id_category !== category.id_category))
                                }
                              }}
                              checked={selectedSpecializations.findIndex(({ id_category }) => id_category === category.id_category) > -1}
                            />
                            <label
                              htmlFor={`editStaffSpecialization${index}`}
                              className={styles.specializationSelectDropdownLabel}
                            >
                              <span className={styles.specializationSelectDropdownLabelSpan}>
                                {category.categories.category}
                              </span>
                              <span className={styles.checkBox}>
                                <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} />
                              </span>
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
                <div className={`${styles.editStaffFormItem} ${styles.description}`}>
                  <p className={styles.editStaffFormLabel}>Description</p>
                  <textarea
                    {...register('description')}
                    id="editStaffDescription"
                    required
                    className={`${styles.editStaffFormInput} ${styles.editStaffFormInputTextarea} ${errors.description && styles.error}`}
                    placeholder="Your Description"
                    autoComplete="off"></textarea>
                </div>
              </div>

              {error && (
                <div className={styles.formError}>{error}</div>
              )}

              <Button disabled={loading} type="submit" variant="dark" className={`${styles.editStaffFormSubmit}`}>{!loading ? 'Save Changes' : 'Please wait...'}</Button>
            </form>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Add New Staff */}
    </>
  )
}

export default Page