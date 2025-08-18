'use client'

import React, { MouseEventHandler, useEffect, useRef, useState } from 'react'
import styles from '../../page.module.scss'
import { Button, Modal } from 'react-bootstrap'
import { AllCategoryListItem } from '../../types'
import Image from 'next/image'
import { toast } from 'react-toastify';

import IconXMark from '@/assets/images/icons/icon-x-mark.svg'
import IconCheck from '@/assets/images/icons/IconCheck.svg'
import CaretDown from '@/assets/images/icons/CaretDown.svg'
import IconPlus from '@/assets/images/icons/icon-plus.svg'


interface Props {
  show: boolean
  onHide: () => void
  options: AllCategoryListItem[]
  loading: boolean
  triggerOnSubmit: (payload: { [key: string]: any }) => Promise<boolean>
}


const AddCategoryModal = ({ show, onHide, options, loading, triggerOnSubmit }: Props) => {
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

  const [selectedCategory, setSelectedCategory] = useState<AllCategoryListItem | null>(null);
  const [selectedCategoryColor, setSelectedCategoryColor] = useState<string>(categoryColors[0]);

  const handleAddCategory = async (data: { [key: string]: any }) => {
    if (!selectedCategory) return

    const ok = await triggerOnSubmit({
      id_category: selectedCategory.id_category,
      color: selectedCategoryColor.replace('#', '')
    })

    if (ok) {
      toast.success('Category added successfully!');
      onHide()
    } else {
      toast.error('Failed to add category');
    }
  }

  useEffect(() => {
    setSelectedCategory(options.length ? options[0] : null)
    setSelectedCategoryColor(categoryColors[0])
  }, [options])

  return (
    <>
      {/* Start Of : Modal Add New Service */}
      <Modal show={show} onHide={onHide} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.modalAddCategory}`}
        contentClassName={`${styles.modalAddCategoryContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.modalAddCategoryWrapper}`}>
          <div className={styles.modalHeader}>
            <div className={styles.modalHeaderTitle}>
              <h4>Add New Category</h4>
            </div>
            <button className={styles.modalClose} onClick={onHide}>
              <IconXMark className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentAddCategory}`}>
              {!!options.length && (
                <div className={`${styles.addCategoryFormItem} ${styles.selectCategory}`}>
                  <p className={styles.addCategoryFormLabel}>Select Category</p>
                  <div className={`${styles.selectCategorySelect}`} onClick={toggleDropdown} ref={categorySelectRef}>
                    <p className={`${styles.selectCategorySelectValue}`}>{selectedCategory?.category}</p>
                    <CaretDown className={`svgr-icon ${styles.selectCategorySelectIcon} ${styles.CaretDown}`} />
                  </div>
                  <div className={`${styles.selectCategorySelectDropdown} ${isDropdownSpecializationVisible ? '' : styles.none}`} onClick={handleDropdownClick}>
                    <div className={`${styles.selectCategorySelectDropdownGroups}`}>
                      {options.map((category) => (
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
      {/* End Of : Modal Add New Service */}
    </>
  )
}

export default AddCategoryModal
