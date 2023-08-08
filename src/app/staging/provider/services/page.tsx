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
import IconPlus from '@/assets/images/icons/icon-plus.svg'
import Pencil from '@/assets/images/icons/Pencil.svg'

import IconHaircut from '@/assets/images/icons/IconHaircut.svg'
import IconNails from '@/assets/images/icons/IconNails.svg'
import IconWaxing from '@/assets/images/icons/IconWaxing.svg'
import IconBeauty from '@/assets/images/icons/IconBeauty.svg'
import IconBarbershop from '@/assets/images/icons/IconBarbershop.svg'
import IconEyebrows from '@/assets/images/icons/IconEyebrows.svg'
import IconMassage from '@/assets/images/icons/IconMassage.svg'
import IconGym from '@/assets/images/icons/IconGym.svg'

const Page = () => {

  //for modal pop up add category
  const [ModalAddCategory, setModalAddCategory] = useState(false);
  const handleModalAddCategoryClose = () => setModalAddCategory(false);
  const handleModalAddCategoryShow = () => setModalAddCategory(true);

  //for modal pop up edit category
  const [ModalEditCategory, setModalEditCategory] = useState(false);
  const handleModalEditCategoryClose = () => setModalEditCategory(false);
  const handleModalEditCategoryShow = () => setModalEditCategory(true);

  //for modal dropdown select category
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
  
  
  const handleDropdownClick: MouseEventHandler<HTMLDivElement> = (event : any) => {
    // Prevent event propagation to the window click handler
    event.stopPropagation();
  };

  const toggleDropdown = () => {
    setDropdownSpecializationVisible(!isDropdownSpecializationVisible);
  };

  // For Selected Category
  // State to track the selected category
  const categories = [
    { value: 'HairCut', label: 'Hair Cut', icon: <IconHaircut className={styles.selectCategorySelectDropdownIcon} /> },
    { value: 'Waxing', label: 'Waxing', icon: <IconWaxing className={styles.selectCategorySelectDropdownIcon} /> },
    { value: 'Nails', label: 'Nails', icon: <IconNails className={styles.selectCategorySelectDropdownIcon} /> },
    { value: 'Beauty', label: 'Beauty', icon: <IconBeauty className={styles.selectCategorySelectDropdownIcon} /> },
    { value: 'Barbershop', label: 'Barbershop', icon: <IconBarbershop className={styles.selectCategorySelectDropdownIcon} /> },
    { value: 'Eyebrows', label: 'Eyebrows', icon: <IconEyebrows className={styles.selectCategorySelectDropdownIcon} /> },
    { value: 'Massage', label: 'Massage', icon: <IconMassage className={styles.selectCategorySelectDropdownIcon} /> },
    { value: 'Gym', label: 'Gym', icon: <IconGym className={styles.selectCategorySelectDropdownIcon} /> }
  ];  
  const [selectedCategory, setSelectedCategory] = useState('Hair Cut'); // Default to 'HairCut'
  // Function to handle the selection change
  const handleCategoryChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedCategory(event.target.value);
  };

  //For Categories Color
  const categoryColors = [
    '#66C1EE',
    '#FF9589',
    '#828FE6',
    '#F47575',
    '#FD964B',
    '#EDC14B',
    '#42C7A7',
    '#6F7DF5',
    '#A24BC5',
    '#868686',
    '#76C9F2',
    '#5DB37E',
  ];

  return (
    <>
      {/* Start of : Booking Section Service Provider */}
      <section className={`${styles.main} ${styles.mainServiceProvider}`}>
        <div className={`${styles.mainWrapper} ${styles.service}`}>  
          <div className={`${styles.serviceHeader}`}>  
            <div className={`${styles.serviceHeaderLeft}`}>
              <p className={styles.serviceHeaderTitle}>Your Services</p>
              <p className={styles.serviceHeaderSubitle}>Your have 3 Services Category</p>
            </div>
            <div className={`${styles.serviceHeaderRight}`}>
              <Button variant="dark" className={`${styles.serviceHeaderRightButton} ${styles.button}`} onClick={(e) => { e.preventDefault(); handleModalAddCategoryShow(); }}>Add New Category </Button>
            </div>
          </div>
          <div className={`${styles.serviceWrapper}`}>  
            <div className={`${styles.serviceCard}`}>  
              <div className={`${styles.serviceCardHeader} ${styles.babyblue}`}>
                <div className={styles.serviceCardHeaderTitle}>                  
                  <IconHaircut className={`svgr-icon ${styles.serviceCardHeaderIcon} ${styles.IconHaircut}`} />
                  Hair Cut
                </div>
                <Link href="#" className={styles.serviceCardEdit}  onClick={(e) => { e.preventDefault(); handleModalEditCategoryShow(); }}>
                  <DotsThreeOutline className={`svgr-icon ${styles.serviceCardEditIcon} ${styles.DotsThreeOutline}`} />
                </Link>
              </div>
              <div className={`${styles.serviceCardGroup}`}>
                <div className={`${styles.serviceCardItem}`}>
                  <div className={`${styles.serviceCardItemContent}`}>
                    <p className={styles.serviceCardItemName}>Blow Dry</p>
                    <div className={`${styles.serviceCardItemPriceAndStaff}`}>
                      <p className={styles.serviceCardItemPrice}>$ 40</p>
                      <span className={styles.divider}></span>
                      <div className={styles.serviceCardItemStaff}>
                        <Image className={`${styles.serviceCardItemStaffImage}`} src={ProfileBookingSP1} placeholder='empty' alt='' width={20} height={20}/>
                        <Image className={`${styles.serviceCardItemStaffImage}`} src={ProfileBookingSP7} placeholder='empty' alt='' width={20} height={20}/>
                        <Image className={`${styles.serviceCardItemStaffImage}`} src={ProfileBookingSP2} placeholder='empty' alt='' width={20} height={20}/>
                        <p className={styles.serviceCardItemStaffMore}>+5</p>
                      </div>
                    </div>
                  </div>
                  <div className={`${styles.serviceCardItemEdit}`}>
                    <Pencil className={`svgr-icon ${styles.serviceCardItemEditIcon} ${styles.Pencil}`} />                    
                  </div>
                </div>
                <div className={`${styles.divider}`}></div>
                <div className={`${styles.serviceCardItem}`}>
                  <div className={`${styles.serviceCardItemContent}`}>
                    <p className={styles.serviceCardItemName}>Dry Cut</p>
                    <div className={`${styles.serviceCardItemPriceAndStaff}`}>
                      <p className={styles.serviceCardItemPrice}>$ 40</p>
                      <span className={styles.divider}></span>
                      <div className={styles.serviceCardItemStaff}>
                        <Image className={`${styles.serviceCardItemStaffImage}`} src={ProfileBookingSP1} placeholder='empty' alt='' width={20} height={20}/>
                        <Image className={`${styles.serviceCardItemStaffImage}`} src={ProfileBookingSP7} placeholder='empty' alt='' width={20} height={20}/>
                        <Image className={`${styles.serviceCardItemStaffImage}`} src={ProfileBookingSP2} placeholder='empty' alt='' width={20} height={20}/>
                        <p className={styles.serviceCardItemStaffMore}>+5</p>
                      </div>
                    </div>
                  </div>
                  <div className={`${styles.serviceCardItemEdit}`}>
                    <Pencil className={`svgr-icon ${styles.serviceCardItemEditIcon} ${styles.Pencil}`} />                    
                  </div>
                </div>
                <div className={`${styles.divider}`}></div>
                <div className={`${styles.serviceCardItem}`}>
                  <div className={`${styles.serviceCardItemContent}`}>
                    <p className={styles.serviceCardItemName}>Cut & Finish</p>
                    <div className={`${styles.serviceCardItemPriceAndStaff}`}>
                      <p className={styles.serviceCardItemPrice}>$ 40</p>
                      <span className={styles.divider}></span>
                      <div className={styles.serviceCardItemStaff}>
                        <Image className={`${styles.serviceCardItemStaffImage}`} src={ProfileBookingSP1} placeholder='empty' alt='' width={20} height={20}/>
                        <Image className={`${styles.serviceCardItemStaffImage}`} src={ProfileBookingSP7} placeholder='empty' alt='' width={20} height={20}/>
                        <Image className={`${styles.serviceCardItemStaffImage}`} src={ProfileBookingSP2} placeholder='empty' alt='' width={20} height={20}/>
                        <p className={styles.serviceCardItemStaffMore}>+5</p>
                      </div>
                    </div>
                  </div>
                  <div className={`${styles.serviceCardItemEdit}`}>
                    <Pencil className={`svgr-icon ${styles.serviceCardItemEditIcon} ${styles.Pencil}`} />                    
                  </div>
                </div>
              </div>
              <Link href="#" className={styles.serviceCardAddService}>+ Add Service</Link>
            </div>
            <div className={`${styles.serviceCard}`}>  
              <div className={`${styles.serviceCardHeader} ${styles.blue}`}>
                <div className={styles.serviceCardHeaderTitle}>                  
                  <IconNails className={`svgr-icon ${styles.serviceCardHeaderIcon} ${styles.IconNails}`} />
                  Nails
                </div>
                <Link href="#" className={styles.serviceCardEdit}  onClick={(e) => { e.preventDefault(); handleModalEditCategoryShow(); }}>
                  <DotsThreeOutline className={`svgr-icon ${styles.serviceCardEditIcon} ${styles.DotsThreeOutline}`} />
                </Link>
              </div>
              <div className={`${styles.serviceCardGroup}`}>
                <div className={`${styles.serviceCardItem}`}>
                  <div className={`${styles.serviceCardItemContent}`}>
                    <p className={styles.serviceCardItemName}>Manicure</p>
                    <div className={`${styles.serviceCardItemPriceAndStaff}`}>
                      <p className={styles.serviceCardItemPrice}>$ 40</p>
                      <span className={styles.divider}></span>
                      <div className={styles.serviceCardItemStaff}>
                        <Image className={`${styles.serviceCardItemStaffImage}`} src={ProfileBookingSP1} placeholder='empty' alt='' width={20} height={20}/>
                        <Image className={`${styles.serviceCardItemStaffImage}`} src={ProfileBookingSP7} placeholder='empty' alt='' width={20} height={20}/>
                        <Image className={`${styles.serviceCardItemStaffImage}`} src={ProfileBookingSP2} placeholder='empty' alt='' width={20} height={20}/>
                        <p className={styles.serviceCardItemStaffMore}>+5</p>
                      </div>
                    </div>
                  </div>
                  <div className={`${styles.serviceCardItemEdit}`}>
                    <Pencil className={`svgr-icon ${styles.serviceCardItemEditIcon} ${styles.Pencil}`} />                    
                  </div>
                </div>
              </div>
              <Link href="#" className={styles.serviceCardAddService}>+ Add Service</Link>
            </div>
            <div className={`${styles.serviceCard}`}>  
              <div className={`${styles.serviceCardHeader} ${styles.red}`}>
                <div className={styles.serviceCardHeaderTitle}>                  
                  <IconWaxing className={`svgr-icon ${styles.serviceCardHeaderIcon} ${styles.IconWaxing}`} />
                  Waxing
                </div>
                <Link href="#" className={styles.serviceCardEdit}  onClick={(e) => { e.preventDefault(); handleModalEditCategoryShow(); }}>
                  <DotsThreeOutline className={`svgr-icon ${styles.serviceCardEditIcon} ${styles.DotsThreeOutline}`} />
                </Link>
              </div>
              <div className={`${styles.serviceCardGroup}`}>
                <div className={`${styles.serviceCardItem}`}>
                  <div className={`${styles.serviceCardItemContent}`}>
                    <p className={styles.serviceCardItemName}>Arm Waxing</p>
                    <div className={`${styles.serviceCardItemPriceAndStaff}`}>
                      <p className={styles.serviceCardItemPrice}>$ 40</p>
                      <span className={styles.divider}></span>
                      <div className={styles.serviceCardItemStaff}>
                        <Image className={`${styles.serviceCardItemStaffImage}`} src={ProfileBookingSP1} placeholder='empty' alt='' width={20} height={20}/>
                        <Image className={`${styles.serviceCardItemStaffImage}`} src={ProfileBookingSP7} placeholder='empty' alt='' width={20} height={20}/>
                        <Image className={`${styles.serviceCardItemStaffImage}`} src={ProfileBookingSP2} placeholder='empty' alt='' width={20} height={20}/>
                        <p className={styles.serviceCardItemStaffMore}>+5</p>
                      </div>
                    </div>
                  </div>
                  <div className={`${styles.serviceCardItemEdit}`}>
                    <Pencil className={`svgr-icon ${styles.serviceCardItemEditIcon} ${styles.Pencil}`} />                    
                  </div>
                </div>
              </div>
              <Link href="#" className={styles.serviceCardAddService}>+ Add Service</Link>
            </div>
          </div>
        </div>
      </section>
      {/* End of : Booking Section Service Provider */}
      
      {/* Start Of : Modal Add New Category */}
      <Modal show={ModalAddCategory} onHide={handleModalAddCategoryClose} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.modalAddCategory}`}
        contentClassName={`${styles.modalAddCategoryContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.modalAddCategoryWrapper}`}>
          <div className={styles.modalHeader}>
            <div className={styles.modalHeaderTitle}>
              <h4>Add New Category</h4>
            </div>
            <button className={styles.modalClose} onClick={() => { handleModalAddCategoryClose() }}>
              <IconXMark className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentAddCategory}`}>
              <div className={`${styles.addCategoryFormItem} ${styles.selectCategory}`}>
                <p className={styles.addCategoryFormLabel}>Select Category</p>
                <div className={`${styles.selectCategorySelect}`} onClick={toggleDropdown} ref={specializationSelectRef}>
                  <p className={`${styles.selectCategorySelectValue}`}>{selectedCategory}</p>
                  <CaretDown className={`svgr-icon ${styles.selectCategorySelectIcon} ${styles.CaretDown}`} />
                </div>
                <div className={`${styles.selectCategorySelectDropdown} ${isDropdownSpecializationVisible ? '' : styles.none}`} onClick={handleDropdownClick}>
                  <div className={`${styles.selectCategorySelectDropdownGroups}`}>
                    {categories.map(category => (
                      <div className={`${styles.selectCategorySelectDropdownItems}`} key={category.value}>
                        <input
                          type="radio"
                          name="selectCategorySelectDropdownInput"
                          id={`Service${category.value}`}
                          value={category.label}
                          className={styles.selectCategorySelectDropdownInput}
                          checked={selectedCategory === category.label}
                          onChange={handleCategoryChange}
                        />
                        <label htmlFor={`Service${category.value}`} className={styles.selectCategorySelectDropdownLabel}>
                          <span className={styles.selectCategorySelectDropdownBox}>
                            {category.icon}
                            {category.label}
                          </span>
                          <span className={styles.radioChecks}></span>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className={`${styles.addCategoryFormItem} ${styles.categoryColor}`}>
                <p className={styles.addCategoryFormLabel}>Category Color</p>
                <div className={`${styles.categoryColorGroup}`}>
                  {categoryColors.map((color, index) => (
                    <div className={`${styles.categoryColorItem}`} key={index}>
                      <input type="radio" name="categoryColor" id={`categoryColor${color}`} className={styles.categoryColorInput} />
                      <label
                        htmlFor={`categoryColor${color}`}
                        className={`${styles.categoryColorLabel}`}
                        style={{ backgroundColor: color }}
                      >
                        <IconCheck className={`svgr-icon ${styles.categoryColorLabelCheck} ${styles.IconCheck}`} />
                      </label>
                    </div>
                  ))}
                  <div className={`${styles.categoryColorItem}`}>
                    <Link href="#" className={`${styles.categoryColorAddNew}`}>
                      <IconPlus className={`svgr-icon ${styles.categoryColorAddNewIcon} ${styles.IconPlus}`} />
                    </Link>
                  </div>
                </div>
              </div>
              <Button href="#" variant="dark" className={`${styles.addCategoryFormSubmit}`}>Apply</Button>              
            </div>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Add New Category */}
      
      {/* Start Of : Modal Edit Category */}
      <Modal show={ModalEditCategory} onHide={handleModalEditCategoryClose} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.modalEditCategory}`}
        contentClassName={`${styles.modalEditCategoryContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.modalEditCategoryWrapper}`}>
          <div className={styles.modalHeader}>
            <div className={styles.modalHeaderTitle}>
              <h4>Edit Category</h4>
            </div>
            <button className={styles.modalClose} onClick={() => { handleModalEditCategoryClose() }}>
              <IconXMark className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentEditCategory}`}>
              <div className={`${styles.editCategoryFormItem} ${styles.selectCategory}`}>
                <p className={styles.editCategoryFormLabel}>Select Category</p>
                <div className={`${styles.selectCategorySelect}`} onClick={toggleDropdown} ref={specializationSelectRef}>
                  <p className={`${styles.selectCategorySelectValue}`}>{selectedCategory}</p>
                  <CaretDown className={`svgr-icon ${styles.selectCategorySelectIcon} ${styles.CaretDown}`} />
                </div>
                <div className={`${styles.selectCategorySelectDropdown} ${isDropdownSpecializationVisible ? '' : styles.none}`} onClick={handleDropdownClick}>
                  <div className={`${styles.selectCategorySelectDropdownGroups}`}>
                    {categories.map(category => (
                      <div className={`${styles.selectCategorySelectDropdownItems}`} key={category.value}>
                        <input
                          type="radio"
                          name="selectCategorySelectDropdownInput"
                          id={`Service${category.value}`}
                          value={category.label}
                          className={styles.selectCategorySelectDropdownInput}
                          checked={selectedCategory === category.label}
                          onChange={handleCategoryChange}
                        />
                        <label htmlFor={`Service${category.value}`} className={styles.selectCategorySelectDropdownLabel}>
                          <span className={styles.selectCategorySelectDropdownBox}>
                            {category.icon}
                            {category.label}
                          </span>
                          <span className={styles.radioChecks}></span>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className={`${styles.editCategoryFormItem} ${styles.categoryColor}`}>
                <p className={styles.editCategoryFormLabel}>Category Color</p>
                <div className={`${styles.categoryColorGroup}`}>
                  {categoryColors.map((color, index) => (
                    <div className={`${styles.categoryColorItem}`} key={index}>
                      <input type="radio" name="categoryColor" id={`categoryColor${color}`} className={styles.categoryColorInput} />
                      <label
                        htmlFor={`categoryColor${color}`}
                        className={`${styles.categoryColorLabel}`}
                        style={{ backgroundColor: color }}
                      >
                        <IconCheck className={`svgr-icon ${styles.categoryColorLabelCheck} ${styles.IconCheck}`} />
                      </label>
                    </div>
                  ))}
                  <div className={`${styles.categoryColorItem}`}>
                    <Link href="#" className={`${styles.categoryColorAddNew}`}>
                      <IconPlus className={`svgr-icon ${styles.categoryColorAddNewIcon} ${styles.IconPlus}`} />
                    </Link>
                  </div>
                </div>
              </div>
              <Button href="#" variant="dark" className={`${styles.editCategoryFormSubmit}`}>Apply</Button>              
            </div>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Edit Category */}
    </>
  )
}

export default Page