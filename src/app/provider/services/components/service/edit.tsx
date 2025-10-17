'use client'

import React, { MouseEventHandler, useEffect, useRef, useState } from 'react'
import styles from '../../page.module.scss'
import { Button, Form, InputGroup, Modal } from 'react-bootstrap'
import { SubmitHandler, useForm } from 'react-hook-form'
import { ServiceListItemOfCategory, StaffListItem, StaffListItemOfCategory } from '../../types'
import Image from 'next/image'

import IconXMark from '@/assets/images/icons/icon-x-mark.svg'
import IconCheck from '@/assets/images/icons/IconCheck.svg'
import CaretDown from '@/assets/images/icons/CaretDown.svg'
import defaultProfileImage from '@/assets/images/default-profile.jpg'
import { toast } from 'react-toastify';


interface Props {
  show: boolean
  onHide: () => void
  staffs: StaffListItemOfCategory[]
  selectedEditService: ServiceListItemOfCategory
  loading: boolean
  triggerOnSubmit: (payload: { [key: string]: any }) => Promise<boolean>
}

type FormInputs = {
  name_service: string,
  price: number,
  duration: number,
  description: string,
}


const EditServiceModal = ({ show, onHide, staffs, selectedEditService, loading, triggerOnSubmit }: Props) => {
  const [selectedStaffs, setSelectedStaffs] = useState<StaffListItem[]>([])

  const { register, handleSubmit, formState: { errors }, reset, setValue, watch } = useForm<FormInputs>()
  const watchDescription = watch('description')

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

  const onSubmit: SubmitHandler<FormInputs> = async (data) => {
    const ok = await triggerOnSubmit({ ...data, id_staff: selectedStaffs.map(({ id_staff }) => id_staff), id_partner_service: selectedEditService.id_partner_service })

    if (ok) {
      toast.success('Service updated successfully!');
      reset()
      setSelectedStaffs([])
      onHide()
    } else {
      toast.error('Failed to update service');
    }
  }

  useEffect(() => {
    setValue('name_service', selectedEditService.name_service)
    setValue('price', selectedEditService.price)
    setValue('duration', parseFloat(selectedEditService.duration || '0'))
    setValue('description', selectedEditService.description)

    setSelectedStaffs(selectedEditService.staff)
  }, [selectedEditService])

  const onDelete = async () => {
    if (window.confirm('Deleting this service will immediately remove it from your website. Are you sure?')) {
      const ok = await triggerOnSubmit({ id_partner_service: selectedEditService.id_partner_service, soft_delete: 1 })

      if (ok) {
        toast.success('Service deleted successfully!');
        reset()
        setSelectedStaffs([])
        onHide()
      } else {
        toast.error('Failed to delete service');
      }
    }
  }

  return (
    <>
      {/* Start Of : Modal Add New Service */}
      <Modal show={show} onHide={onHide} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.modalEditService}`}
        contentClassName={`${styles.modalEditServiceContainer}`}>
        <form onSubmit={handleSubmit(onSubmit)} className={`${styles.modalWrapper} ${styles.modalEditServiceWrapper}`}>
          <div className={styles.modalHeader}>
            <div className={styles.modalHeaderTitle}>
              <h4>Edit Service</h4>
            </div>
            <button className={styles.modalClose} onClick={onHide}>
              <IconXMark className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentEditService}`}>
              <div className={`${styles.editServiceFormGroups}`}>
                <div className={`${styles.editServiceFormItem}`}>
                  <p className={styles.editServiceFormLabel}>Service Name</p>
                  <input
                    {...register('name_service')}
                    required
                    type="text"
                    className={`${styles.editServiceFormInput} ${errors.name_service && styles.error}`}
                    placeholder="Your Service Name"
                    autoComplete="off" />
                </div>
                <div className={`${styles.editServiceFormItem}`}>
                  <Form.Label className={styles.editServiceFormLabel}>Price</Form.Label>
                  <InputGroup className={`${styles.editServiceFormInputGroups}`}>
                    <InputGroup.Text>£</InputGroup.Text>
                    <Form.Control
                      {...register('price')}
                      required
                      type="number"
                      min={0.00}
                      step={0.10}
                      className={`${styles.editServiceFormInput} ${errors.price && styles.error}`}
                      placeholder="0"
                      autoComplete="off" />
                  </InputGroup>
                </div>
                <div className={styles.editServiceFormItem}>
                  <label className={styles.editServiceFormLabel}>Duration</label>
                  <select
                    {...register('duration')}
                    required
                    defaultValue={selectedEditService.duration || ''}
                    className={`${styles.editServiceFormInput} ${styles.editServiceFormInputSelect} ${errors.duration && styles.error}`}>
                    <option value="" disabled>Select</option>
                    <option value={15}>15 minutes</option>
                    <option value={30}>30 minutes</option>
                    <option value={60}>60 minutes</option>
                    <option value={90}>90 minutes</option>
                    <option value={120}>120 minutes</option>
                    <option value={150}>150 minutes</option>
                    <option value={180}>180 minutes</option>
                    <option value={240}>240 minutes</option>
                  </select>
                </div>
                {!!staffs.length && (
                  <div className={`${styles.editServiceFormItem} ${styles.selectEmployee}`}>
                    <p className={styles.editServiceFormLabel}>Employee Providing Services</p>
                    <div className={`${styles.selectEmployeeSelect}`} onClick={toggleDropdown} ref={categorySelectRef}>
                      <p className={`${styles.selectEmployeeSelectValue}`}>
                        {selectedStaffs.length > 0
                          ? selectedStaffs.map(({ name }) => name).join(', ')
                          : 'Select Employee'}
                      </p>
                      <CaretDown className={`svgr-icon ${styles.selectEmployeeSelectIcon} ${styles.CaretDown}`} />
                    </div>
                    <div className={`${styles.selectEmployeeSelectDropdown} ${isDropdownSpecializationVisible ? '' : styles.none}`} onClick={handleDropdownClick}>
                      <div className={`${styles.selectEmployeeSelectDropdownGroups}`}>
                        {staffs.map((staff, index) => (
                          <div className={`${styles.selectEmployeeSelectDropdownItems}`} key={`add-service-${index}`}>
                            <input
                              type="checkbox"
                              name="selectEmployeeSelectDropdownInput"
                              id={`add-service-${index}`}
                              value={staff.id_staff}
                              className={styles.selectEmployeeSelectDropdownInput}
                              checked={selectedStaffs.findIndex(({ id_staff }) => id_staff === staff.id_staff) > -1}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  if (selectedStaffs.findIndex(({ id_staff }) => id_staff === staff.id_staff) < 0) setSelectedStaffs([...selectedStaffs, staff.staff_detail])
                                } else {
                                  setSelectedStaffs(prevState => prevState.filter(({ id_staff }) => id_staff !== staff.id_staff))
                                }
                              }}
                            />
                            <label htmlFor={`add-service-${index}`} className={styles.selectEmployeeSelectDropdownLabel}>
                              <span className={styles.selectEmployeeSelectDropdownBox}>
                                <Image className={`${styles.selectEmployeeSelectDropdownLabelProfile}`} src={staff.staff_detail.profile_icon || defaultProfileImage} placeholder='empty' alt='' width={100} height={100} />
                                {staff.staff_detail.name || '-'}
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
                <div className={`${styles.editServiceFormItem} ${styles.description}`}>
                  <p className={styles.editServiceFormLabel}>Description</p>
                  <div className={styles.descriptionInput}>
                    <textarea
                      {...register('description')}
                      required
                      className={`${styles.descriptionInputTextarea} ${errors.duration && styles.error}`}
                      autoComplete="off"
                      maxLength={250} />
                    <p className={styles.descriptionInputCount}>{(watchDescription || '').length}/250</p>
                  </div>
                </div>
              </div>
              <div className={`${styles.footerButtonGroup}`}>
                <Button disabled={loading} type="submit" variant="dark" className={`${styles.editServiceFormSubmit}`}>{loading ? 'Please wait...' : 'Save'}</Button>
                <Button onClick={onDelete} disabled={loading} type="button" variant="outline-danger" className={`${styles.editServiceFormSubmit}`}>{loading ? 'Please wait...' : 'Delete'}</Button>
              </div>
            </div>
          </div>
        </form>
      </Modal>
      {/* End Of : Modal Add New Service */}
    </>
  )
}

export default EditServiceModal
