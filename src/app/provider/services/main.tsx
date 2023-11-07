'use client'

import React, { useState, useEffect, useRef, MouseEventHandler, Fragment } from "react"
import { Button, Container, Row, Col, Tab, Tabs, Nav, Modal, Dropdown, DropdownButton, Form, InputGroup } from 'react-bootstrap'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'

import styles from './page.module.scss'
import DotsThreeOutline from '@/assets/images/icons/DotsThreeOutline.svg'
import CaretDown from '@/assets/images/icons/CaretDown.svg'
import ProfileBookingSP1 from '@/assets/images/illustration/profile-booking-service-provider-1.png'
import ProfileBookingSP2 from '@/assets/images/illustration/profile-booking-service-provider-2.png'
import ProfileBookingSP3 from '@/assets/images/illustration/profile-booking-service-provider-3.png'
import ProfileBookingSP4 from '@/assets/images/illustration/profile-booking-service-provider-4.png'
import ProfileBookingSP5 from '@/assets/images/illustration/profile-booking-service-provider-5.png'
import ProfileBookingSP6 from '@/assets/images/illustration/profile-booking-service-provider-6.png'
import ProfileBookingSP7 from '@/assets/images/illustration/profile-booking-service-provider-7.png'

import IconXMark from '@/assets/images/icons/icon-x-mark.svg'
import IconCheck from '@/assets/images/icons/IconCheck.svg'
import IconPlus from '@/assets/images/icons/icon-plus.svg'
import Pencil from '@/assets/images/icons/Pencil.svg'

import { Session } from "next-auth"
import LoadingState from "../components/loading"
import { AllCategoryListItem, CategoryListItem, StaffListItem } from "./types"
import { callAPI } from "@/lib/axiosHelper"
import AddServiceModal from "./components/service/add"


interface Props {
  session: Session
  categories: AllCategoryListItem[]
  staffs: StaffListItem[]
}

const Page = ({ session, categories, staffs }: Props) => {

  //for modal pop up add category
  const [ModalAddCategory, setModalAddCategory] = useState(false);
  const handleModalAddCategoryClose = () => setModalAddCategory(false);
  const handleModalAddCategoryShow = () => setModalAddCategory(true);

  //for modal pop up edit category
  const [ModalEditCategory, setModalEditCategory] = useState(false);
  const handleModalEditCategoryClose = () => setModalEditCategory(false);
  const handleModalEditCategoryShow = () => setModalEditCategory(true);

  //for modal pop up add service
  const [addServiceCategoryID, setAddServiceCategoryID] = useState<number | null>(null)
  const [ModalAddService, setModalAddService] = useState(false);
  const handleModalAddServiceClose = () => setModalAddService(false);
  const handleModalAddServiceShow = (id_partner_category: number) => {
    setAddServiceCategoryID(id_partner_category)
    setModalAddService(true)
  };

  //for modal pop up edit service
  const [ModalEditService, setModalEditService] = useState(false);
  const handleModalEditServiceClose = () => setModalEditService(false);
  const handleModalEditServiceShow = () => setModalEditService(true);

  //for modal dropdown select category
  const [isDropdownSpecializationVisible, setDropdownSpecializationVisible] = useState(false);
  const categorySelectRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        categorySelectRef.current &&
        !categorySelectRef.current.contains(event.target as Node)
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

  // For Selected Category
  // State to track the selected category
  const [categoryOptions, setCategoryOptions] = useState<AllCategoryListItem[]>([])
  const [selectedCategory, setSelectedCategory] = useState<AllCategoryListItem | null>(null);
  const [selectedCategoryColor, setSelectedCategoryColor] = useState<string>(categoryColors[0]);

  //For Employee Data
  const employeeData = [
    { id: 'EmployeeAnneth', value: 'Anneth', profileSrc: ProfileBookingSP1, name: 'Anneth' },
    { id: 'EmployeeAngelia', value: 'Angelia', profileSrc: ProfileBookingSP7, name: 'Angelia' },
    { id: 'EmployeeAmelia', value: 'Amelia', profileSrc: ProfileBookingSP2, name: 'Amelia' },
    { id: 'EmployeeChyntia', value: 'Chyntia', profileSrc: ProfileBookingSP3, name: 'Chyntia' },
    { id: 'EmployeeRebecca', value: 'Rebecca', profileSrc: ProfileBookingSP4, name: 'Rebecca' },
    { id: 'EmployeeJamieWelson', value: 'JamieWelson', profileSrc: ProfileBookingSP5, name: 'Jamie Welson' },
    { id: 'EmployeeMandyPierce', value: 'MandyPierce', profileSrc: ProfileBookingSP6, name: 'Mandy Pierce' }
  ];

  //For Selected Employee
  const [selectedEmployees, setSelectedEmployees] = useState<string[]>([]);

  function handleEmployeeCheckboxChange(event: React.ChangeEvent<HTMLInputElement>) {
    const employeeName = event.target.value;
    if (event.target.checked) {
      setSelectedEmployees((prevSelectedEmployees) => [
        ...prevSelectedEmployees,
        employeeName,
      ]);
    } else {
      setSelectedEmployees((prevSelectedEmployees) =>
        prevSelectedEmployees.filter((name) => name !== employeeName)
      );
    }
  }


  const [textEdit, setTextEdit] = useState('Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam tincidunt, lacus ac pretium fermentum, quam neque accumsan eros, vel varius lectus ex nec diam. Donec vel lobortis sapien, et sodales velit.');
  const [countEdit, setCountEdit] = useState(textEdit.length);
  const handleTextareaEditChange = (event: any) => {
    const { value } = event.target;
    setTextEdit(value);
    setCountEdit(value.length);
  };


  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')
  const [data, setData] = useState<CategoryListItem[]>([])

  const getData = async () => {
    setError('')
    setLoading(true)

    const { ok, data, error } = await callAPI('/partner-service/list', 'POST', { id_partner: session.user.id }, true)

    if (ok && data?.length) {
      setData(data)
    } else {
      setError(error || 'Unkown error')
    }

    setLoading(false)
  }

  const handleAddCategory = async () => {
    if (!selectedCategory || !selectedCategoryColor) return

    setError('')
    setLoading(true)

    const payload = {
      id_partner: session.user.id,
      id_category: selectedCategory.id_category,
      color: selectedCategoryColor.replace('#', '')
    }

    const { ok, error } = await callAPI('/partner-service/store-category', 'POST', payload, true)

    if (ok) {
      getData()
    } else {
      setError(error || 'Unkown error')
      setLoading(false)
      setModalAddCategory(false)
    }
  }

  const handleAddService = async (data: { [key: string]: any }): Promise<boolean> => {
    if (!selectedCategory || !selectedCategoryColor || !addServiceCategoryID) return false

    setError('')
    setLoading(true)

    const payload = {
      id_partner_category: addServiceCategoryID,
      ...data
    }

    const { ok, error } = await callAPI('/partner-service/store-service', 'POST', payload, true)

    if (ok) {
      await getData()
    } else {
      setError(error || 'Unkown error')
    }

    setLoading(false)
    setModalAddService(false)

    return !!ok
  }

  useEffect(() => {
    setCategoryOptions(categories.filter((category) => data.findIndex(({ id_category }) => category.id_category === id_category) < 0))
    setSelectedCategoryColor(categoryColors[0])
  }, [data])

  useEffect(() => {
    setSelectedCategory(categoryOptions.length ? categoryOptions[0] : null)
  }, [categoryOptions])

  useEffect(() => {
    getData()
  }, [])


  return (
    <>
      {/* Start of : Booking Section Service Provider */}
      <section className={`${styles.main} ${styles.mainServiceProvider}`}>
        <div className={`${styles.mainWrapper} ${styles.service}`}>
          {loading ? (
            <LoadingState />
          ) : (error ? (
            <LoadingState
              title="Oops, we hit a snag!"
              description="Please try refreshing the page, and we'll have your data back on track soon!"
            />
          ) : (!data.length ? (
            <LoadingState
              title="Oops, no results found."
              description="There's no category found."
            />
          ) : (
            <>
              <div className={`${styles.serviceHeader}`}>
                <div className={`${styles.serviceHeaderLeft}`}>
                  <p className={styles.serviceHeaderTitle}>Your Services</p>
                  <p className={styles.serviceHeaderSubitle}>You have {data.length} Services Category</p>
                </div>
                <div className={`${styles.serviceHeaderRight}`}>
                  <Button variant="dark" className={`${styles.serviceHeaderRightButton} ${styles.button}`} onClick={(e) => { e.preventDefault(); handleModalAddCategoryShow(); }}>Add Category </Button>
                </div>
              </div>
              <div className={`${styles.serviceWrapper}`}>
                {data.map(({ id_partner_category, color, categories: { id_category, category }, partner_service }, index) => (
                  <div key={`category-card-${index}`} className={`${styles.serviceCard}`}>
                    <div className={`${styles.serviceCardHeader}`}>
                      <div className={`${styles.serviceCardHeaderBG}`} style={color ? { backgroundColor: (!color.includes('#') ? '#' : '') + color } : {}} />
                      <div className={styles.serviceCardHeaderTitle}>
                        {(() => {
                          const category = categories.find((item) => item.id_category === id_category)

                          return !!category && (
                            <Image className={`${styles.serviceCardHeaderIcon}`} src={category.icon} placeholder='empty' alt={category.category} width={24} height={24} />
                          )
                        })()}
                        {category || '-'}
                      </div>
                      <Link href="#" className={styles.serviceCardEdit} onClick={(e) => { e.preventDefault(); handleModalEditCategoryShow(); }}>
                        <DotsThreeOutline className={`svgr-icon ${styles.serviceCardEditIcon} ${styles.DotsThreeOutline}`} />
                      </Link>
                    </div>
                    <div className={`${styles.serviceCardGroup}`}>
                      {!!partner_service.length ? partner_service.map((service, serviceIndex) => (
                        <Fragment key={`category-service-${index}-${serviceIndex}`}>
                          {serviceIndex !== 0 && (
                            <div className={`${styles.divider}`} />
                          )}
                          <div className={`${styles.serviceCardItem}`}>
                            <div className={`${styles.serviceCardItemContent}`}>
                              <p className={styles.serviceCardItemName}>{service.name_service || '-'}</p>
                              <div className={`${styles.serviceCardItemPriceAndStaff}`}>
                                <p className={styles.serviceCardItemPrice}>£{service.price.toFixed(2) || 0}</p>
                                {/*    
                                  // TODO: Retrieve these staffs when API is ready                             
                                  <span className={styles.divider}></span>
                                  <div className={styles.serviceCardItemStaff}>
                                    <Image className={`${styles.serviceCardItemStaffImage}`} src={ProfileBookingSP1} placeholder='empty' alt='' width={20} height={20} />
                                    <Image className={`${styles.serviceCardItemStaffImage}`} src={ProfileBookingSP7} placeholder='empty' alt='' width={20} height={20} />
                                    <Image className={`${styles.serviceCardItemStaffImage}`} src={ProfileBookingSP2} placeholder='empty' alt='' width={20} height={20} />
                                    <p className={styles.serviceCardItemStaffMore}>+5</p>
                                  </div>
                                 */}
                              </div>
                            </div>
                            <div className={`${styles.serviceCardItemEdit}`} onClick={(e) => { e.preventDefault(); handleModalEditServiceShow(); }} style={{ cursor: 'pointer' }}>
                              <Pencil className={`svgr-icon ${styles.serviceCardItemEditIcon} ${styles.Pencil}`} />
                            </div>
                          </div>
                        </Fragment>
                      )) : (
                        <div className={`${styles.serviceCardItem}`} style={{ justifyContent: 'center' }}>
                          <div className={`${styles.serviceCardItemContent}`}>
                            <p className={styles.serviceCardItemName} style={{ textAlign: 'center' }}>There's no service available for this category.</p>
                          </div>
                        </div>
                      )}
                    </div>
                    <Link href="#" className={styles.serviceCardAddService} onClick={(e) => { e.preventDefault(); handleModalAddServiceShow(id_partner_category); }}>+ Add Service</Link>
                  </div>
                ))}
              </div>
            </>
          )))}
        </div>
      </section>
      {/* End of : Booking Section Service Provider */}

      {/* Start Of : Modal Add Category */}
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
              {!!categoryOptions.length && (
                <div className={`${styles.addCategoryFormItem} ${styles.selectCategory}`}>
                  <p className={styles.addCategoryFormLabel}>Select Category</p>
                  <div className={`${styles.selectCategorySelect}`} onClick={toggleDropdown} ref={categorySelectRef}>
                    <p className={`${styles.selectCategorySelectValue}`}>{selectedCategory?.category}</p>
                    <CaretDown className={`svgr-icon ${styles.selectCategorySelectIcon} ${styles.CaretDown}`} />
                  </div>
                  <div className={`${styles.selectCategorySelectDropdown} ${isDropdownSpecializationVisible ? '' : styles.none}`} onClick={handleDropdownClick}>
                    <div className={`${styles.selectCategorySelectDropdownGroups}`}>
                      {categoryOptions.map((category) => (
                        <div className={`${styles.selectCategorySelectDropdownItems}`} key={`add-category-option-${category.id_category}`}>
                          <input
                            type="radio"
                            name="selectCategorySelectDropdownInput"
                            id={`add-category-option-${category.id_category}`}
                            value={category.id_category}
                            className={styles.selectCategorySelectDropdownInput}
                            checked={selectedCategory?.id_category === category.id_category}
                            onChange={() => setSelectedCategory(category)}
                          />
                          <label htmlFor={`add-category-option-${category.id_category}`} className={styles.selectCategorySelectDropdownLabel}>
                            <span className={styles.selectCategorySelectDropdownBox}>
                              {!!category.icon && (
                                <Image className={`${styles.selectCategorySelectDropdownIcon}`} src={category.icon} placeholder='empty' alt={category.category} width={24} height={24} />
                              )}
                              {category.category}
                            </span>
                            <span className={styles.radioChecks}></span>
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
              <div className={`${styles.addCategoryFormItem} ${styles.categoryColor}`}>
                <p className={styles.addCategoryFormLabel}>Category Color</p>
                <div className={`${styles.categoryColorGroup}`}>
                  {categoryColors.map((color, index) => (
                    <div className={`${styles.categoryColorItem}`} key={index}>
                      <input
                        checked={color === selectedCategoryColor}
                        onChange={(e) => e.target.checked && setSelectedCategoryColor(color)}
                        type="radio" name="categoryColor" id={`categoryColor${color}`} className={styles.categoryColorInput} />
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
                    <div className={`${styles.categoryColorAddNew}`} style={{ cursor: 'pointer' }}>
                      {!!categoryColors.includes(selectedCategoryColor) && (
                        <IconPlus className={`svgr-icon ${styles.categoryColorAddNewIcon} ${styles.IconPlus}`} />
                      )}
                      <input
                        type="color"
                        data-asu={selectedCategoryColor}
                        value={categoryColors.includes(selectedCategoryColor) ? '#FFFFFF' : selectedCategoryColor}
                        onChange={(e) => setSelectedCategoryColor(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <Button onClick={handleAddCategory} disabled={loading} type="button" variant="dark" className={`${styles.addCategoryFormSubmit}`}>{loading ? 'Please wait...' : 'Apply'}</Button>
            </div>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Add Category */}

      {/* Start Of : Modal Edit Category */}
      {/* <Modal show={ModalEditCategory} onHide={handleModalEditCategoryClose} animation={true} centered={true}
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
                <div className={`${styles.selectCategorySelect}`} onClick={toggleDropdown} ref={categorySelectRef}>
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
      </Modal> */}
      {/* End Of : Modal Edit Category */}

      {/* Start Of : Modal Add New Service */}
      {addServiceCategoryID && (
        <AddServiceModal
          show={ModalAddService}
          onHide={handleModalAddServiceClose}
          staffs={staffs}
          loading={loading}
          triggerOnSubmit={handleAddService}
        />
      )}
      {/* End Of : Modal Add New Service */}

      {/* Start Of : Modal Edit Service */}
      <Modal show={ModalEditService} onHide={handleModalEditServiceClose} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.modalEditService}`}
        contentClassName={`${styles.modalEditServiceContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.modalEditServiceWrapper}`}>
          <div className={styles.modalHeader}>
            <div className={styles.modalHeaderTitle}>
              <h4>Edit Service</h4>
            </div>
            <button className={styles.modalClose} onClick={() => { handleModalEditServiceClose() }}>
              <IconXMark className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentEditService}`}>
              <div className={`${styles.editServiceFormGroups}`}>
                <div className={`${styles.editServiceFormItem}`}>
                  <p className={styles.editServiceFormLabel}>Service Name</p>
                  <input type="text" name="editServiceName" id="editServiceName" placeholder="Your Name" autoComplete="off" className={styles.editServiceFormInput} value="Blow Dry" />
                </div>
                <div className={`${styles.editServiceFormItem}`}>
                  <Form.Label className={styles.editServiceFormLabel} htmlFor="minimumPrice">Min Price</Form.Label>
                  <InputGroup className={`${styles.editServiceFormInputGroups}`}>
                    <InputGroup.Text>£</InputGroup.Text>
                    <Form.Control id="minimumPrice" type="number" min="0" placeholder="0" aria-label="Amount (to the nearest pound sterling)" value={40} />
                  </InputGroup>
                </div>
                <div className={styles.editServiceFormItem}>
                  <label htmlFor="editServiceDuration" className={styles.editServiceFormLabel}>Duration</label>
                  <select name="editServiceDuration" id="editServiceDuration" className={`${styles.editServiceFormInput} ${styles.editServiceFormInputSelect}`}>
                    <option value="90" disabled selected>90 minutes</option>
                    <option value="15">15 minutes</option>
                    <option value="30">30 minutes</option>
                    <option value="60">60 minutes</option>
                    <option value="90">90 minutes</option>
                    <option value="120">120 minutes</option>
                    <option value="150">150 minutes</option>
                    <option value="180">180 minutes</option>
                    <option value="240">240 minutes</option>
                  </select>
                </div>
                <div className={`${styles.editServiceFormItem} ${styles.selectEmployee}`}>
                  <p className={styles.editServiceFormLabel}>Employee Providing Services</p>
                  <div className={`${styles.selectEmployeeSelect}`} onClick={toggleDropdown} ref={categorySelectRef}>
                    <p className={`${styles.selectEmployeeSelectValue}`}>
                      {selectedEmployees.length > 0
                        ? selectedEmployees.join(', ')
                        : 'Select Employee'}
                    </p>
                    <CaretDown className={`svgr-icon ${styles.selectEmployeeSelectIcon} ${styles.CaretDown}`} />
                  </div>
                  <div className={`${styles.selectEmployeeSelectDropdown} ${isDropdownSpecializationVisible ? '' : styles.none}`} onClick={handleDropdownClick}>
                    <div className={`${styles.selectEmployeeSelectDropdownGroups}`}>
                      {employeeData.map((employee) => (
                        <div className={`${styles.selectEmployeeSelectDropdownItems}`} key={employee.id}>
                          <input
                            type="checkbox"
                            name="selectEmployeeSelectDropdownInput"
                            id={employee.id}
                            value={employee.name}
                            className={styles.selectEmployeeSelectDropdownInput}
                            onChange={handleEmployeeCheckboxChange}
                          />
                          <label htmlFor={employee.id} className={styles.selectEmployeeSelectDropdownLabel}>
                            <span className={styles.selectEmployeeSelectDropdownBox}>
                              <Image className={`${styles.selectEmployeeSelectDropdownLabelProfile}`} src={employee.profileSrc} placeholder='empty' alt='' />
                              {employee.name}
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
                <div className={`${styles.editServiceFormItem} ${styles.description}`}>
                  <p className={styles.editServiceFormLabel}>Description</p>
                  <div className={styles.descriptionInput}>
                    <textarea className={styles.descriptionInputTextarea} value={textEdit} onChange={handleTextareaEditChange} maxLength={250} />
                    <p className={styles.descriptionInputCount}>{countEdit}/250</p>
                  </div>
                </div>

              </div>
              <Button href="#" variant="dark" className={`${styles.editServiceFormSubmit}`}>Save</Button>
            </div>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Edit Service */}
    </>
  )
}

export default Page