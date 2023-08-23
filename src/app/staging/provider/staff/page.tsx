'use client'

import React, { useState, useEffect, useRef, MouseEventHandler } from "react"
import { Button, Container, Row, Col, Tab, Tabs, Nav, Modal, Dropdown, DropdownButton } from 'react-bootstrap'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'

import styles from './page.module.scss'
import IconSearch from '@/assets/images/icons/icon-search.svg'
import DotsThreeOutline from '@/assets/images/icons/DotsThreeOutline.svg'
import CaretRight from '@/assets/images/icons/CaretRight.svg'
import CaretDown from '@/assets/images/icons/CaretDown.svg'
import ProfileBookingSP1Big from '@/assets/images/illustration/provider-staff-1.png'
import ProfileBookingSP1 from '@/assets/images/illustration/profile-booking-service-provider-1.png'
import ProfileBookingSP2 from '@/assets/images/illustration/profile-booking-service-provider-2.png'
import ProfileBookingSP3 from '@/assets/images/illustration/profile-booking-service-provider-3.png'
import ProfileBookingSP4 from '@/assets/images/illustration/profile-booking-service-provider-4.png'
import ProfileBookingSP5 from '@/assets/images/illustration/profile-booking-service-provider-5.png'
import ProfileBookingSP6 from '@/assets/images/illustration/profile-booking-service-provider-6.png'
import ProfileBookingSP7 from '@/assets/images/illustration/profile-booking-service-provider-7.png'
import Salon2 from '@/assets/images/illustration/salon-2.png'
import Salon3 from '@/assets/images/illustration/salon-3.png'
import Salon4 from '@/assets/images/illustration/salon-4.png'
import Salon5 from '@/assets/images/illustration/salon-5.png'
import bookingReviewOne from '@/assets/images/illustration/booking-review-1.png'
import bookingReviewTwo from '@/assets/images/illustration/booking-review-2.png'
import bookingReviewThree from '@/assets/images/illustration/booking-review-3.png'
import IconStar from '@/assets/images/icons/icon-star.svg'
import IconXMark from '@/assets/images/icons/icon-x-mark.svg'
import UserPlus from '@/assets/images/icons/UserPlus.svg'
import Camera from '@/assets/images/icons/Camera.svg'
import IconCheck from '@/assets/images/icons/IconCheck.svg'
import Pencil from '@/assets/images/icons/Pencil.svg'

const Page = () => {

  //for readmore state
  const [readMore, setReadMore] = useState(false);
  const toggleReadMore = () => {
    setReadMore(!readMore);
  };

  //for modal pop up add staff
  const [ModalAddStaff, setModalAddStaff] = useState(false);
  const handleModalAddStaffClose = () => setModalAddStaff(false);
  const handleModalAddStaffShow = () => setModalAddStaff(true);

  //for modal pop up booking detail
  const [ModalEditStaff, setModalEditStaff] = useState(false);
  const handleModalEditStaffClose = () => setModalEditStaff(false);
  const handleModalEditStaffShow = () => setModalEditStaff(true);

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

  //for selected specialization  
  const [selectedSpecializations, setSelectedSpecializations] = useState<string[]>(['Hair Cut', 'Waxing', 'Nails']);
  const specializations: string[] = ['Hair Cut', 'Waxing', 'Nails', 'Beauty', 'Barbershop', 'Eyebrows', 'Massage', 'Gym'];

  const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value: string = event.target.value;
    if (event.target.checked) {
      setSelectedSpecializations([...selectedSpecializations, value]);
    } else {
      setSelectedSpecializations(selectedSpecializations.filter(specialization => specialization !== value));
    }
  };

  const specializationValue = selectedSpecializations.length > 0
    ? selectedSpecializations.join(', ')
    : 'Your Specialization';

  return (
    <>
      {/* Start of : Booking Section Service Provider */}
      <section className={`${styles.main} ${styles.mainServiceProvider}`}>
        <div className={`${styles.mainWrapper} ${styles.staff}`}>
          {/* Start Of : Staff List */}
          <div className={`${styles.staffList}`}>
            <div className={`${styles.staffListHeader}`}>
              <div className={`${styles.staffListHeaderLeft}`}>
                <h4 className={`${styles.staffListHeaderTitle}`}>Staff List</h4>
                <p className={styles.staffListHeaderSubtitle}>You have 15 staff</p>
              </div>
              <div className={`${styles.staffListHeaderRight}`}>
                <Button variant="dark" className={`${styles.staffListHeaderRightButton} ${styles.button}`} onClick={(e) => { e.preventDefault(); handleModalAddStaffShow(); }}>Add New Staff</Button>
              </div>
            </div>
            <div className={`${styles.staffListSearch}`}>
              <IconSearch className={`svgr-icon ${styles.staffListSearchSrc} ${styles.IconSearch}`} />
              <input className={styles.staffListSearchInput} type="text" name="place" id="place" placeholder='What are you looking for?' autoComplete="off" />
            </div>
            <div className={`${styles.staffListWrapper}`}>
              <div className={`${styles.staffListGroups}`}>
                <p className={styles.staffListGroupsTitle}>A</p>
                <Link href="#" className={`${styles.staffListItem} ${styles.active}`}>
                  <Image className={`${styles.staffListItemSrc}`} src={ProfileBookingSP1} placeholder='empty' alt='' />
                  <div className={`${styles.staffListItemContent}`}>
                    <p className={`${styles.staffListItemTitle}`}>Anneth Rebecca</p>
                    <p className={`${styles.staffListItemSubtitle}`}>Team Member</p>
                  </div>
                  <CaretRight className={`svgr-icon ${styles.staffListItemArrow} ${styles.CaretRight}`} />
                </Link>
                <Link href="#" className={`${styles.staffListItem}`}>
                  <Image className={`${styles.staffListItemSrc}`} src={ProfileBookingSP7} placeholder='empty' alt='' />
                  <div className={`${styles.staffListItemContent}`}>
                    <p className={`${styles.staffListItemTitle}`}>Angelia</p>
                    <p className={`${styles.staffListItemSubtitle}`}>Team Member</p>
                  </div>
                  <CaretRight className={`svgr-icon ${styles.staffListItemArrow} ${styles.CaretRight}`} />
                </Link>
                <Link href="#" className={`${styles.staffListItem}`}>
                  <Image className={`${styles.staffListItemSrc}`} src={ProfileBookingSP2} placeholder='empty' alt='' />
                  <div className={`${styles.staffListItemContent}`}>
                    <p className={`${styles.staffListItemTitle}`}>Amelia</p>
                    <p className={`${styles.staffListItemSubtitle}`}>Team Member</p>
                  </div>
                  <CaretRight className={`svgr-icon ${styles.staffListItemArrow} ${styles.CaretRight}`} />
                </Link>
              </div>
              <div className={`${styles.staffListGroups}`}>
                <p className={styles.staffListGroupsTitle}>B</p>
                <Link href="#" className={`${styles.staffListItem}`}>
                  <Image className={`${styles.staffListItemSrc}`} src={ProfileBookingSP3} placeholder='empty' alt='' />
                  <div className={`${styles.staffListItemContent}`}>
                    <p className={`${styles.staffListItemTitle}`}>Chyntia</p>
                    <p className={`${styles.staffListItemSubtitle}`}>Team Member</p>
                  </div>
                  <CaretRight className={`svgr-icon ${styles.staffListItemArrow} ${styles.CaretRight}`} />
                </Link>
                <Link href="#" className={`${styles.staffListItem}`}>
                  <Image className={`${styles.staffListItemSrc}`} src={ProfileBookingSP4} placeholder='empty' alt='' />
                  <div className={`${styles.staffListItemContent}`}>
                    <p className={`${styles.staffListItemTitle}`}>Anneth Rebecca</p>
                    <p className={`${styles.staffListItemSubtitle}`}>Staff Member</p>
                  </div>
                  <CaretRight className={`svgr-icon ${styles.staffListItemArrow} ${styles.CaretRight}`} />
                </Link>
              </div>
            </div>
          </div>
          {/* End Of : Staff List */}

          {/* Start Of : Staff Detail */}
          <div className={`${styles.staffDetail}`}>
            <div className={`${styles.staffDetailItem} ${styles.staffDetailProfile}`}>
              <Image className={`${styles.staffDetailItemSrc}`} src={ProfileBookingSP1Big} placeholder='empty' alt='' height={100} width={100} />
              <div className={`${styles.staffDetailItemContent}`}>
                <h2 className={`${styles.staffDetailItemTitle}`}>Anneth Rebecca</h2>
                <p className={`${styles.staffDetailItemSubtitle}`}>Team Member</p>
              </div>
              <Link href="#" className={styles.staffDetailItemSettings} onClick={(e) => { e.preventDefault(); handleModalEditStaffShow(); }}>
                <DotsThreeOutline className={`svgr-icon ${styles.staffDetailItemSettingsSrc} ${styles.DotsThreeOutline}`} />
              </Link>
            </div>
            <div className={styles.divider}></div>
            <div className={`${styles.staffDetailItem} ${styles.specialization}`}>
              <p className={styles.staffDetailItemTitle}>Specialization</p>
              <div className={`${styles.specializationGroups}`}>
                <div className={`${styles.specializationItems}`}>
                  <input type="checkbox" name="specializationInput" id="ServiceHairCut" value="HairCut" className={styles.specializationInput} /><label htmlFor="ServiceHairCut" className={styles.specializationLabel}>Hair Cut</label>
                </div>
                <div className={`${styles.specializationItems}`}>
                  <input type="checkbox" name="specializationInput" id="ServiceWaxing" value="Waxing" className={styles.specializationInput} /><label htmlFor="ServiceWaxing" className={styles.specializationLabel}>Waxing</label>
                </div>
                <div className={`${styles.specializationItems}`}>
                  <input type="checkbox" name="specializationInput" id="ServiceNails" value="Nails" className={styles.specializationInput} /><label htmlFor="ServiceNails" className={styles.specializationLabel}>Nails</label>
                </div>
              </div>
            </div>
            <div className={`${styles.staffDetailItem} ${styles.hourAvailability}`}>
              <p className={styles.staffDetailItemTitle}>Hour availability</p>
              <div className={styles.hourAvailabilityGroup}>
                <div className={`${styles.hourAvailabilityItem}`}>
                  <div className={styles.hourAvailabilityItemName}>Mon</div>
                  <div className={styles.hourAvailabilityItemValue}>12.00 - 16.00</div>
                </div>
                <div className={`${styles.hourAvailabilityItem}`}>
                  <div className={styles.hourAvailabilityItemName}>Tue</div>
                  <div className={styles.hourAvailabilityItemValue}>12.00 - 16.00</div>
                </div>
                <div className={`${styles.hourAvailabilityItem}`}>
                  <div className={styles.hourAvailabilityItemName}>Wed</div>
                  <div className={styles.hourAvailabilityItemValue}>12.00 - 16.00</div>
                </div>
                <div className={`${styles.hourAvailabilityItem}`}>
                  <div className={styles.hourAvailabilityItemName}>Thu</div>
                  <div className={styles.hourAvailabilityItemValue}>12.00 - 16.00</div>
                </div>
                <div className={`${styles.hourAvailabilityItem}`}>
                  <div className={styles.hourAvailabilityItemName}>Fri</div>
                  <div className={styles.hourAvailabilityItemValue}>12.00 - 16.00</div>
                </div>
                <div className={`${styles.hourAvailabilityItem} ${styles.offDay}`}>
                  <div className={styles.hourAvailabilityItemName}>Sat</div>
                  <div className={styles.hourAvailabilityItemValue}>Closed</div>
                </div>
                <div className={`${styles.hourAvailabilityItem} ${styles.offDay}`}>
                  <div className={styles.hourAvailabilityItemName}>Sun</div>
                  <div className={styles.hourAvailabilityItemValue}>Closed</div>
                </div>
              </div>
              <div className={`${styles.hourAvailabilityFilterGroups}`}>
                <div className={`${styles.hourAvailabilityFilterItems}`}>
                  <input type="checkbox" name="hourAvailabilityFilterInput" id="Service1100AM" value="11:00 AM" className={styles.hourAvailabilityFilterInput} /><label htmlFor="Service1100AM" className={styles.hourAvailabilityFilterLabel}>11:00 AM</label>
                </div>
                <div className={`${styles.hourAvailabilityFilterItems}`}>
                  <input type="checkbox" name="hourAvailabilityFilterInput" id="Service12:30PM" value="12:30 PM" className={styles.hourAvailabilityFilterInput} /><label htmlFor="Service12:30PM" className={styles.hourAvailabilityFilterLabel}>12:30 PM</label>
                </div>
                <div className={`${styles.hourAvailabilityFilterItems}`}>
                  <input type="checkbox" name="hourAvailabilityFilterInput" id="Service14:00PM" value="14:00 PM" className={styles.hourAvailabilityFilterInput} /><label htmlFor="Service14:00PM" className={styles.hourAvailabilityFilterLabel}>14:00 PM</label>
                </div>
              </div>
            </div>
            <div className={`${styles.staffDetailItem} ${styles.about}`}>
              <p className={styles.staffDetailItemTitle}>About</p>
              <p className={styles.aboutDetail}>A beauty salon is a business that deals with cosmetic, facial, and hair care for both men and women.</p>
            </div>
            <div className={`${styles.staffDetailItem} ${styles.gallery}`}>
              <Image className={`${styles.gallerySrc}`} src={Salon2} placeholder='empty' alt='' width={80} height={80} />
              <Image className={`${styles.gallerySrc}`} src={Salon3} placeholder='empty' alt='' width={80} height={80} />
              <Image className={`${styles.gallerySrc}`} src={Salon4} placeholder='empty' alt='' width={80} height={80} />
              <Image className={`${styles.gallerySrc}`} src={Salon5} placeholder='empty' alt='' width={80} height={80} />
            </div>
            <div className={`${styles.staffDetailItem} ${styles.review}`}>
              <p className={styles.staffDetailItemTitle}>Reviews</p>
              <div className={styles.reviewGroup}>
                <div className={styles.reviewItem}>
                  <div className={styles.reviewProfile}>
                    <Image className={styles.reviewProfileSrc} src={bookingReviewOne} alt='' />
                  </div>
                  <div className={styles.reviewContent}>
                    <div className={styles.reviewHeader}>
                      <div className={styles.reviewNameRating}>
                        <p className={styles.reviewName}>Jennie Whang</p>
                        <div className={styles.reviewRating}>
                          <IconStar className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStar} ${styles.active}`} />
                          <IconStar className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStar} ${styles.active}`} />
                          <IconStar className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStar} ${styles.active}`} />
                          <IconStar className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStar} ${styles.active}`} />
                          <IconStar className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStar}`} />
                        </div>
                      </div>
                      <div className={styles.reviewDates}>
                        <p className={styles.reviewDatesText}>2 days ago</p>
                      </div>
                    </div>
                    <div className={styles.reviewDetail}>
                      <p className={styles.reviewDetailText}>The place was clean, great serivce, stall are friendly. I will certainly recommend to my friends and visit again! ;)</p>
                    </div>
                  </div>
                </div>
                <div className={styles.divider}></div>
                <div className={styles.reviewItem}>
                  <div className={styles.reviewProfile}>
                    <Image className={styles.reviewProfileSrc} src={bookingReviewTwo} alt='' />
                  </div>
                  <div className={styles.reviewContent}>
                    <div className={styles.reviewHeader}>
                      <div className={styles.reviewNameRating}>
                        <p className={styles.reviewName}>Mandy Pierce</p>
                        <div className={styles.reviewRating}>
                          <IconStar className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStar} ${styles.active}`} />
                          <IconStar className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStar} ${styles.active}`} />
                          <IconStar className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStar} ${styles.active}`} />
                          <IconStar className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStar} ${styles.active}`} />
                          <IconStar className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStar}`} />
                        </div>
                      </div>
                      <div className={styles.reviewDates}>
                        <p className={styles.reviewDatesText}>2 days ago</p>
                      </div>
                    </div>
                    <div className={styles.reviewDetail}>
                      <p className={styles.reviewDetailText}>The price seemed decent. I paid 488 for 1 year package of lash lift and semi permanent mascara.</p>
                    </div>
                  </div>
                </div>
                <div className={styles.divider}></div>
                <div className={styles.reviewItem}>
                  <div className={styles.reviewProfile}>
                    <Image className={styles.reviewProfileSrc} src={bookingReviewThree} alt='' />
                  </div>
                  <div className={styles.reviewContent}>
                    <div className={styles.reviewHeader}>
                      <div className={styles.reviewNameRating}>
                        <p className={styles.reviewName}>Clayton Bridges</p>
                        <div className={styles.reviewRating}>
                          <IconStar className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStar} ${styles.active}`} />
                          <IconStar className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStar} ${styles.active}`} />
                          <IconStar className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStar} ${styles.active}`} />
                          <IconStar className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStar} ${styles.active}`} />
                          <IconStar className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStar}`} />
                        </div>
                      </div>
                      <div className={styles.reviewDates}>
                        <p className={styles.reviewDatesText}>2 days ago</p>
                      </div>
                    </div>
                    <div className={styles.reviewDetail}>
                      <p className={`${styles.reviewDetailText}`}>I made my appointment on the day but was late due to work. But Kylie accommodated to me and was very courteous{readMore ? '' : '...'}  {readMore && <span> Additional text goes here Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum congue tempus massa, tempor suscipit mi laoreet id. Suspendisse mi arcu, ultricies ac tempor a, maximus nec enim. In facilisis ullamcorper ligula dapibus lobortis. Aliquam erat volutpat. Suspendisse tortor arcu, sagittis ut tellus vel, pharetra pellentesque tellus.</span>} <span onClick={toggleReadMore} className={styles.reviewDetailReadMore}>{readMore ? 'Read Less' : 'Read More'} </span></p>
                    </div>
                  </div>
                </div>
                <div className={styles.divider}></div>
                <Link href="#" className={styles.showMore}>Show More</Link>
              </div>
            </div>
          </div>
          {/* End Of : Staff Detail */}
        </div>
      </section>
      {/* End of : Booking Section Service Provider */}


      {/* Start Of : Modal Add New Staff */}
      <Modal show={ModalAddStaff} onHide={handleModalAddStaffClose} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.modalAddStaff}`}
        contentClassName={`${styles.modalAddStaffContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.modalAddStaffWrapper}`}>
          <div className={styles.modalHeader}>
            <div className={styles.modalHeaderTitle}>
              <h4>Add New Staff</h4>
            </div>
            <button className={styles.modalClose} onClick={() => { handleModalAddStaffClose() }}>
              <IconXMark className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentAddStaff}`}>
              <div className={`${styles.addStaffProfile}`}>
                <div className={`${styles.addStaffProfileImage} ${styles.empty}`}>
                  <UserPlus className={`svgr-icon ${styles.addStaffProfileImageSrc} ${styles.UserPlus}`} />
                </div>
                <div className={`${styles.addStaffProfileForm}`}>
                  <label htmlFor="addStaffProfileFormInput" className={`${styles.addStaffProfileFormLabel}`}>
                    <Camera className={`svgr-icon ${styles.addStaffProfileFormLabelSrc} ${styles.Camera}`} />
                    <span className={styles.addStaffProfileFormLabelText}>Upload Picture</span>
                  </label>
                  <input type="file" name="addStaffProfileFormInput" id="addStaffProfileFormInput" className={`${styles.addStaffProfileFormInput}`} />
                </div>
              </div>
              <div className={styles.addStaffForm}>
                <div className={styles.addStaffFormItem}>
                  <label htmlFor="addStaffName" className={styles.addStaffFormLabel}>Name</label>
                  <input type="text" name="addStaffName" id="addStaffName" placeholder="Your Name" autoComplete="off" className={styles.addStaffFormInput} />
                </div>
                <div className={styles.addStaffFormItem}>
                  <label htmlFor="addStaffEmail" className={styles.addStaffFormLabel}>Email Address</label>
                  <input type="email" name="addStaffEmail" id="addStaffEmail" placeholder="Your Email Address" autoComplete="off" className={styles.addStaffFormInput} />
                </div>
                <div className={styles.addStaffFormItem}>
                  <label htmlFor="addStaffPosition" className={styles.addStaffFormLabel}>Position</label>
                  <select name="addStaffPosition" id="addStaffPosition" className={`${styles.addStaffFormInput} ${styles.addStaffFormInputSelect}`}>
                    <option value="" disabled selected>Your specialization</option>
                    <option value="Owner">Owner</option>
                    <option value="Manager">Manager</option>
                    <option value="Team Member">Team Member</option>
                    <option value="Staff Member">Staff Member</option>
                  </select>
                </div>
                <div className={`${styles.addStaffFormItem} ${styles.hourAvailability}`}>
                  <p className={styles.addStaffFormLabel}>Hour Availability</p>
                  <div className={styles.hourAvailabilityGroup}>
                    <div className={`${styles.hourAvailabilityItem}`}>
                      <input type="checkbox" name="hourAvailabilityItemInput" id="mondayHourAvailability" value="mondayHourAvailability" className={styles.hourAvailabilityItemInput} checked />
                      <label htmlFor="mondayHourAvailability" className={styles.hourAvailabilityItemLabel}>
                        <span className={styles.checkBox}>
                          <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} />
                        </span>
                        <div className={`${styles.hourAvailabilityContent}`}>
                          <div className={styles.hourAvailabilityItemName}>Mon</div>
                          <div className={styles.hourAvailabilityItemValue}>12.00 - 16.00</div>
                        </div>
                        <Link href="#" className={`${styles.hourAvailabilityEdit}`}>
                          <Pencil className={`svgr-icon ${styles.hourAvailabilityEditIcon} ${styles.Pencil}`} />
                        </Link>
                      </label>
                    </div>
                    <div className={`${styles.hourAvailabilityItem}`}>
                      <input type="checkbox" name="hourAvailabilityItemInput" id="tuesdayHourAvailability" value="tuesdayHourAvailability" className={styles.hourAvailabilityItemInput} checked />
                      <label htmlFor="tuesdayHourAvailability" className={styles.hourAvailabilityItemLabel}>
                        <span className={styles.checkBox}>
                          <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} />
                        </span>
                        <div className={`${styles.hourAvailabilityContent}`}>
                          <div className={styles.hourAvailabilityItemName}>Tue</div>
                          <div className={styles.hourAvailabilityItemValue}>12.00 - 16.00</div>
                        </div>
                        <Link href="#" className={`${styles.hourAvailabilityEdit}`}>
                          <Pencil className={`svgr-icon ${styles.hourAvailabilityEditIcon} ${styles.Pencil}`} />
                        </Link>
                      </label>
                    </div>
                    <div className={`${styles.hourAvailabilityItem}`}>
                      <input type="checkbox" name="hourAvailabilityItemInput" id="wednesdayHourAvailability" value="wednesdayHourAvailability" className={styles.hourAvailabilityItemInput} checked />
                      <label htmlFor="wednesdayHourAvailability" className={styles.hourAvailabilityItemLabel}>
                        <span className={styles.checkBox}>
                          <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} />
                        </span>
                        <div className={`${styles.hourAvailabilityContent}`}>
                          <div className={styles.hourAvailabilityItemName}>Wed</div>
                          <div className={styles.hourAvailabilityItemValue}>12.00 - 16.00</div>
                        </div>
                        <Link href="#" className={`${styles.hourAvailabilityEdit}`}>
                          <Pencil className={`svgr-icon ${styles.hourAvailabilityEditIcon} ${styles.Pencil}`} />
                        </Link>
                      </label>
                    </div>
                    <div className={`${styles.hourAvailabilityItem}`}>
                      <input type="checkbox" name="hourAvailabilityItemInput" id="thursdayHourAvailability" value="thursdayHourAvailability" className={styles.hourAvailabilityItemInput} checked />
                      <label htmlFor="thursdayHourAvailability" className={styles.hourAvailabilityItemLabel}>
                        <span className={styles.checkBox}>
                          <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} />
                        </span>
                        <div className={`${styles.hourAvailabilityContent}`}>
                          <div className={styles.hourAvailabilityItemName}>Thu</div>
                          <div className={styles.hourAvailabilityItemValue}>12.00 - 16.00</div>
                        </div>
                        <Link href="#" className={`${styles.hourAvailabilityEdit}`}>
                          <Pencil className={`svgr-icon ${styles.hourAvailabilityEditIcon} ${styles.Pencil}`} />
                        </Link>
                      </label>
                    </div>
                    <div className={`${styles.hourAvailabilityItem}`}>
                      <input type="checkbox" name="hourAvailabilityItemInput" id="fridayHourAvailability" value="fridayHourAvailability" className={styles.hourAvailabilityItemInput} checked />
                      <label htmlFor="fridayHourAvailability" className={styles.hourAvailabilityItemLabel}>
                        <span className={styles.checkBox}>
                          <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} />
                        </span>
                        <div className={`${styles.hourAvailabilityContent}`}>
                          <div className={styles.hourAvailabilityItemName}>Fri</div>
                          <div className={styles.hourAvailabilityItemValue}>12.00 - 16.00</div>
                        </div>
                        <Link href="#" className={`${styles.hourAvailabilityEdit}`}>
                          <Pencil className={`svgr-icon ${styles.hourAvailabilityEditIcon} ${styles.Pencil}`} />
                        </Link>
                      </label>
                    </div>
                    <div className={`${styles.hourAvailabilityItem}`}>
                      <input type="checkbox" name="hourAvailabilityItemInput" id="saturdayHourAvailability" value="saturdayHourAvailability" className={styles.hourAvailabilityItemInput} />
                      <label htmlFor="saturdayHourAvailability" className={styles.hourAvailabilityItemLabel}>
                        <span className={styles.checkBox}>
                          <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} />
                        </span>
                        <div className={`${styles.hourAvailabilityContent}`}>
                          <div className={styles.hourAvailabilityItemName}>Sat</div>
                          <div className={styles.hourAvailabilityItemValue}>Closed</div>
                        </div>
                        <Link href="#" className={`${styles.hourAvailabilityEdit}`}>
                          <Pencil className={`svgr-icon ${styles.hourAvailabilityEditIcon} ${styles.Pencil}`} />
                        </Link>
                      </label>
                    </div>
                    <div className={`${styles.hourAvailabilityItem}`}>
                      <input type="checkbox" name="hourAvailabilityItemInput" id="sundayHourAvailability" value="sundayHourAvailability" className={styles.hourAvailabilityItemInput} />
                      <label htmlFor="sundayHourAvailability" className={styles.hourAvailabilityItemLabel}>
                        <span className={styles.checkBox}>
                          <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} />
                        </span>
                        <div className={`${styles.hourAvailabilityContent}`}>
                          <div className={styles.hourAvailabilityItemName}>Sun</div>
                          <div className={styles.hourAvailabilityItemValue}>Closed</div>
                        </div>
                        <Link href="#" className={`${styles.hourAvailabilityEdit}`}>
                          <Pencil className={`svgr-icon ${styles.hourAvailabilityEditIcon} ${styles.Pencil}`} />
                        </Link>
                      </label>
                    </div>
                  </div>
                </div>
                <div className={`${styles.addStaffFormItem} ${styles.specialization}`}>
                  <p className={styles.addStaffFormLabel}>Specialization</p>
                  <div className={`${styles.specializationSelect}`} onClick={toggleDropdown} ref={specializationSelectRef}>
                    <p className={`${styles.specializationSelectValue} ${selectedSpecializations.length > 0 ? '' : styles.empty}`}>{specializationValue}</p>
                    <CaretDown className={`svgr-icon ${styles.specializationSelectIcon} ${styles.CaretDown}`} />
                  </div>
                  <div className={`${styles.specializationSelectDropdown} ${isDropdownSpecializationVisible ? '' : styles.none}`} onClick={handleDropdownClick}>
                    <div className={`${styles.specializationSelectDropdownGroups}`}>
                      {specializations.map((specialization) => (
                        <div key={specialization} className={`${styles.specializationSelectDropdownItems}`}>
                          <input
                            type="checkbox"
                            name="specializationSelectDropdownInput"
                            id={`addStaffSpecialization${specialization}`}
                            value={specialization}
                            className={styles.specializationSelectDropdownInput}
                            onChange={handleCheckboxChange}
                            checked={selectedSpecializations.includes(specialization)}
                          />
                          <label
                            htmlFor={`addStaffSpecialization${specialization}`}
                            className={styles.specializationSelectDropdownLabel}
                          >
                            <span className={styles.specializationSelectDropdownLabelSpan}>
                              {specialization}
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
                <div className={`${styles.addStaffFormItem} ${styles.description}`}>
                  <p className={styles.addStaffFormLabel}>Description</p>
                  <textarea name="addStaffDescription" id="addStaffDescription" placeholder="Your Description" className={`${styles.addStaffFormInput} ${styles.addStaffFormInputTextarea}`}></textarea>
                </div>
              </div>
              <Button href="#" variant="dark" className={`${styles.addStaffFormSubmit}`}>Submit</Button>
            </div>
          </div>
          {/* <div className={styles.modalAddStaffBlurTop}></div>
          <div className={styles.modalAddStaffBlurBottom}></div> */}
        </div>
      </Modal>
      {/* End Of : Modal Add New Staff */}


      {/* Start Of : Modal Edit Staff */}
      <Modal show={ModalEditStaff} onHide={handleModalEditStaffClose} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.modalEditStaff}`}
        contentClassName={`${styles.modalEditStaffContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.modalEditStaffWrapper}`}>
          <div className={styles.modalHeader}>
            <div className={styles.modalHeaderTitle}>
              <h4>Edit Staff</h4>
            </div>
            <button className={styles.modalClose} onClick={() => { handleModalEditStaffClose() }}>
              <IconXMark className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentEditStaff}`}>
              <div className={`${styles.editStaffProfile}`}>
                <div className={`${styles.editStaffProfileImage}`}>
                  <Image className={`${styles.editStaffProfileImageSrc}`} src={ProfileBookingSP1Big} placeholder='empty' alt='' height={100} width={100} />
                </div>
                <div className={`${styles.editStaffProfileForm}`}>
                  <label htmlFor="editStaffProfileFormInput" className={`${styles.editStaffProfileFormLabel}`}>
                    <Camera className={`svgr-icon ${styles.editStaffProfileFormLabelSrc} ${styles.Camera}`} />
                    <span className={styles.editStaffProfileFormLabelText}>Upload Picture</span>
                  </label>
                  <input type="file" name="editStaffProfileFormInput" id="editStaffProfileFormInput" className={`${styles.editStaffProfileFormInput}`} />
                </div>
              </div>
              <div className={styles.editStaffForm}>
                <div className={styles.editStaffFormItem}>
                  <label htmlFor="editStaffName" className={styles.editStaffFormLabel}>Name</label>
                  <input type="text" name="editStaffName" id="editStaffName" placeholder="Your Name" autoComplete="off" className={styles.editStaffFormInput} value="Anneth Rebecca" />
                </div>
                <div className={styles.editStaffFormItem}>
                  <label htmlFor="editStaffEmail" className={styles.editStaffFormLabel}>Email Address</label>
                  <input type="email" name="editStaffEmail" id="editStaffEmail" placeholder="Your Email Address" autoComplete="off" className={styles.editStaffFormInput} value="annethRebecca@mail.co" />
                </div>
                <div className={styles.editStaffFormItem}>
                  <label htmlFor="editStaffPosition" className={styles.editStaffFormLabel}>Position</label>
                  <select name="editStaffPosition" id="editStaffPosition" className={`${styles.editStaffFormInput} ${styles.editStaffFormInputSelect}`}>
                    <option value="Owner">Owner</option>
                    <option value="Manager">Manager</option>
                    <option value="Team Member" selected>Team Member</option>
                    <option value="Staff Member">Staff Member</option>
                  </select>
                </div>
                <div className={`${styles.editStaffFormItem} ${styles.hourAvailability}`}>
                  <p className={styles.editStaffFormLabel}>Hour Availability</p>
                  <div className={styles.hourAvailabilityGroup}>
                    <div className={`${styles.hourAvailabilityItem}`}>
                      <input type="checkbox" name="hourAvailabilityItemInput" id="mondayHourAvailability" value="mondayHourAvailability" className={styles.hourAvailabilityItemInput} checked />
                      <label htmlFor="mondayHourAvailability" className={styles.hourAvailabilityItemLabel}>
                        <span className={styles.checkBox}>
                          <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} />
                        </span>
                        <div className={`${styles.hourAvailabilityContent}`}>
                          <div className={styles.hourAvailabilityItemName}>Mon</div>
                          <div className={styles.hourAvailabilityItemValue}>12.00 - 16.00</div>
                        </div>
                        <Link href="#" className={`${styles.hourAvailabilityEdit}`}>
                          <Pencil className={`svgr-icon ${styles.hourAvailabilityEditIcon} ${styles.Pencil}`} />
                        </Link>
                      </label>
                    </div>
                    <div className={`${styles.hourAvailabilityItem}`}>
                      <input type="checkbox" name="hourAvailabilityItemInput" id="tuesdayHourAvailability" value="tuesdayHourAvailability" className={styles.hourAvailabilityItemInput} checked />
                      <label htmlFor="tuesdayHourAvailability" className={styles.hourAvailabilityItemLabel}>
                        <span className={styles.checkBox}>
                          <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} />
                        </span>
                        <div className={`${styles.hourAvailabilityContent}`}>
                          <div className={styles.hourAvailabilityItemName}>Tue</div>
                          <div className={styles.hourAvailabilityItemValue}>12.00 - 16.00</div>
                        </div>
                        <Link href="#" className={`${styles.hourAvailabilityEdit}`}>
                          <Pencil className={`svgr-icon ${styles.hourAvailabilityEditIcon} ${styles.Pencil}`} />
                        </Link>
                      </label>
                    </div>
                    <div className={`${styles.hourAvailabilityItem}`}>
                      <input type="checkbox" name="hourAvailabilityItemInput" id="wednesdayHourAvailability" value="wednesdayHourAvailability" className={styles.hourAvailabilityItemInput} checked />
                      <label htmlFor="wednesdayHourAvailability" className={styles.hourAvailabilityItemLabel}>
                        <span className={styles.checkBox}>
                          <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} />
                        </span>
                        <div className={`${styles.hourAvailabilityContent}`}>
                          <div className={styles.hourAvailabilityItemName}>Wed</div>
                          <div className={styles.hourAvailabilityItemValue}>12.00 - 16.00</div>
                        </div>
                        <Link href="#" className={`${styles.hourAvailabilityEdit}`}>
                          <Pencil className={`svgr-icon ${styles.hourAvailabilityEditIcon} ${styles.Pencil}`} />
                        </Link>
                      </label>
                    </div>
                    <div className={`${styles.hourAvailabilityItem}`}>
                      <input type="checkbox" name="hourAvailabilityItemInput" id="thursdayHourAvailability" value="thursdayHourAvailability" className={styles.hourAvailabilityItemInput} checked />
                      <label htmlFor="thursdayHourAvailability" className={styles.hourAvailabilityItemLabel}>
                        <span className={styles.checkBox}>
                          <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} />
                        </span>
                        <div className={`${styles.hourAvailabilityContent}`}>
                          <div className={styles.hourAvailabilityItemName}>Thu</div>
                          <div className={styles.hourAvailabilityItemValue}>12.00 - 16.00</div>
                        </div>
                        <Link href="#" className={`${styles.hourAvailabilityEdit}`}>
                          <Pencil className={`svgr-icon ${styles.hourAvailabilityEditIcon} ${styles.Pencil}`} />
                        </Link>
                      </label>
                    </div>
                    <div className={`${styles.hourAvailabilityItem}`}>
                      <input type="checkbox" name="hourAvailabilityItemInput" id="fridayHourAvailability" value="fridayHourAvailability" className={styles.hourAvailabilityItemInput} checked />
                      <label htmlFor="fridayHourAvailability" className={styles.hourAvailabilityItemLabel}>
                        <span className={styles.checkBox}>
                          <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} />
                        </span>
                        <div className={`${styles.hourAvailabilityContent}`}>
                          <div className={styles.hourAvailabilityItemName}>Fri</div>
                          <div className={styles.hourAvailabilityItemValue}>12.00 - 16.00</div>
                        </div>
                        <Link href="#" className={`${styles.hourAvailabilityEdit}`}>
                          <Pencil className={`svgr-icon ${styles.hourAvailabilityEditIcon} ${styles.Pencil}`} />
                        </Link>
                      </label>
                    </div>
                    <div className={`${styles.hourAvailabilityItem}`}>
                      <input type="checkbox" name="hourAvailabilityItemInput" id="saturdayHourAvailability" value="saturdayHourAvailability" className={styles.hourAvailabilityItemInput} />
                      <label htmlFor="saturdayHourAvailability" className={styles.hourAvailabilityItemLabel}>
                        <span className={styles.checkBox}>
                          <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} />
                        </span>
                        <div className={`${styles.hourAvailabilityContent}`}>
                          <div className={styles.hourAvailabilityItemName}>Sat</div>
                          <div className={styles.hourAvailabilityItemValue}>Closed</div>
                        </div>
                        <Link href="#" className={`${styles.hourAvailabilityEdit}`}>
                          <Pencil className={`svgr-icon ${styles.hourAvailabilityEditIcon} ${styles.Pencil}`} />
                        </Link>
                      </label>
                    </div>
                    <div className={`${styles.hourAvailabilityItem}`}>
                      <input type="checkbox" name="hourAvailabilityItemInput" id="sundayHourAvailability" value="sundayHourAvailability" className={styles.hourAvailabilityItemInput} />
                      <label htmlFor="sundayHourAvailability" className={styles.hourAvailabilityItemLabel}>
                        <span className={styles.checkBox}>
                          <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} />
                        </span>
                        <div className={`${styles.hourAvailabilityContent}`}>
                          <div className={styles.hourAvailabilityItemName}>Sun</div>
                          <div className={styles.hourAvailabilityItemValue}>Closed</div>
                        </div>
                        <Link href="#" className={`${styles.hourAvailabilityEdit}`}>
                          <Pencil className={`svgr-icon ${styles.hourAvailabilityEditIcon} ${styles.Pencil}`} />
                        </Link>
                      </label>
                    </div>
                  </div>
                </div>
                <div className={`${styles.editStaffFormItem} ${styles.specialization}`}>
                  <p className={styles.editStaffFormLabel}>Specialization</p>
                  <div className={`${styles.specializationSelect}`} onClick={toggleDropdown} ref={specializationSelectRef}>
                    <p className={`${styles.specializationSelectValue} ${selectedSpecializations.length > 0 ? '' : styles.empty}`}>{specializationValue}</p>
                    <CaretDown className={`svgr-icon ${styles.specializationSelectIcon} ${styles.CaretDown}`} />
                  </div>
                  <div className={`${styles.specializationSelectDropdown} ${isDropdownSpecializationVisible ? '' : styles.none}`} onClick={handleDropdownClick}>
                    <div className={`${styles.specializationSelectDropdownGroups}`}>
                      {specializations.map((specialization) => (
                        <div key={specialization} className={`${styles.specializationSelectDropdownItems}`}>
                          <input
                            type="checkbox"
                            name="specializationSelectDropdownInput"
                            id={`editStaffSpecialization${specialization}`}
                            value={specialization}
                            className={styles.specializationSelectDropdownInput}
                            onChange={handleCheckboxChange}
                            checked={selectedSpecializations.includes(specialization)}
                          />
                          <label
                            htmlFor={`editStaffSpecialization${specialization}`}
                            className={styles.specializationSelectDropdownLabel}
                          >
                            <span className={styles.specializationSelectDropdownLabelSpan}>
                              {specialization}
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
                <div className={`${styles.editStaffFormItem} ${styles.description}`}>
                  <p className={styles.editStaffFormLabel}>Description</p>
                  <textarea name="editStaffDescription" id="editStaffDescription" placeholder="Your Description" className={`${styles.editStaffFormInput} ${styles.editStaffFormInputTextarea}`}>A beauty salon is a business that deals with cosmetic, facial, and hair care for both men and women.</textarea>
                </div>
              </div>
              <Button href="#" variant="dark" className={`${styles.editStaffFormSubmit}`}>Save Changes</Button>
            </div>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Edit Staff */}
    </>
  )
}

export default Page