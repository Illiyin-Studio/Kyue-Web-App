'use client'

import React, { MouseEventHandler, useEffect, useRef, useState } from 'react'
import styles from '../../page.module.scss'
import { Button, Modal } from 'react-bootstrap'
import { CategoryListItem } from '../../types'
import { toast } from 'react-toastify';

import IconXMark from '@/assets/images/icons/icon-x-mark.svg'
import IconCheck from '@/assets/images/icons/IconCheck.svg'
import CaretDown from '@/assets/images/icons/CaretDown.svg'
import IconPlus from '@/assets/images/icons/icon-plus.svg'


interface Props {
  show: boolean
  onHide: () => void
  selectedEditCategory: number | null
  options: CategoryListItem[]
  loading: boolean
  triggerOnSubmit: (payload: { [key: string]: any }) => Promise<boolean>
  onDeleteRequest: (id: number | null) => void
}


const EditCategoryModal = ({ show, onHide, selectedEditCategory, options, loading, triggerOnSubmit, onDeleteRequest }: Props) => {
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

  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [selectedCategoryColor, setSelectedCategoryColor] = useState<string>(categoryColors[0]);

  const handleEditCategory = async (data: { [key: string]: any }) => {
    if (!selectedCategory || !selectedCategoryColor) return

    const ok = await triggerOnSubmit({
      id_partner_category: selectedCategory,
      color: selectedCategoryColor.replace('#', '')
    })

    if (ok) {
      toast.success('Category updated successfully!');
      onHide()
    } else {
      toast.error('Failed to update category');
    }
  }

  const handleDeleteCategory = async () => {
    onDeleteRequest(selectedCategory);
  }

  useEffect(() => {
    setSelectedCategory(options.length ? options[0].id_partner_category : null)
    setSelectedCategoryColor(categoryColors[0])
  }, [options])

  useEffect(() => {
    if (selectedEditCategory) {
      const color = options.find(({ id_partner_category }) => id_partner_category === selectedEditCategory)?.color
      setSelectedCategory(selectedEditCategory)
      setSelectedCategoryColor(color ? `${!color.includes('#') ? '#' : ''}${color}` : categoryColors[0])
    } else {
      setSelectedCategory(options.length ? options[0].id_partner_category : null)
      setSelectedCategoryColor(categoryColors[0])
    }
  }, [selectedEditCategory])

  // Open the dropdown automatically when the modal is shown
  useEffect(() => {
    if (show) {
      setDropdownSpecializationVisible(true);
    }
  }, [show]);

  return (
    <>
      {/* Start Of : Modal Add New Service */}
      <Modal show={show} onHide={onHide} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.modalEditCategory}`}
        contentClassName={`${styles.modalEditCategoryContainer}`}>
        <div className={`${styles.modalWrapper} ${styles.modalEditCategoryWrapper}`}>
          <div className={styles.modalHeader}>
            <div className={styles.modalHeaderTitle}>
              <h4>Edit Category</h4>
            </div>
            <button className={styles.modalClose} onClick={onHide}>
              <IconXMark className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentEditCategory}`}>
              {!!options.length && (
                <div className={`${styles.editCategoryFormItem} ${styles.selectCategory}`}>
                  <p className={styles.editCategoryFormLabel}>Select Category</p>
                  <div className={`${styles.selectCategorySelect}`} onClick={toggleDropdown} ref={categorySelectRef}>
                    <p className={`${styles.selectCategorySelectValue}`}>{options.find(({ id_partner_category }) => id_partner_category === selectedCategory)?.categories.category}</p>
                    <CaretDown className={`svgr-icon ${styles.selectCategorySelectIcon} ${styles.CaretDown}`} />
                  </div>
                  <div className={`${styles.selectCategorySelectDropdown} ${isDropdownSpecializationVisible ? '' : styles.none}`} onClick={handleDropdownClick}>
                    <div className={`${styles.selectCategorySelectDropdownGroups}`}>
                      {options.map((category) => (
                        <div className={`${styles.selectCategorySelectDropdownItems}`} key={`edit-category-option-${category.id_partner_category}`}>
                          <input
                            type="radio"
                            name="selectCategorySelectDropdownInput"
                            id={`edit-category-option-${category.id_partner_category}`}
                            value={category.id_partner_category}
                            className={styles.selectCategorySelectDropdownInput}
                            checked={selectedCategory === category.id_partner_category}
                            onChange={() => {
                              setSelectedCategory(category.id_partner_category);
                              setDropdownSpecializationVisible(false); // Close dropdown after selection
                            }}
                          />
                          <label htmlFor={`edit-category-option-${category.id_partner_category}`} className={styles.selectCategorySelectDropdownLabel}>
                            <span className={styles.selectCategorySelectDropdownBox}>
                              {/* {!!category.categories.icon && (
                                <Image className={`${styles.selectCategorySelectDropdownIcon}`} src={category.categories.icon} placeholder='empty' alt={category.categories.category} width={24} height={24} />
                              )} */}
                              {category.categories.category}
                            </span>
                            <span className={styles.radioChecks}></span>
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
              <div className={`${styles.editCategoryFormItem} ${styles.categoryColor}`}>
                <p className={styles.editCategoryFormLabel}>Category Color</p>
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
              <div className={`${styles.footerButtonGroup}`}>
                <Button onClick={handleEditCategory} disabled={loading} type="button" variant="dark" className={`${styles.editCategoryFormSubmit}`}>{loading ? 'Please wait...' : 'Apply'}</Button>
                <Button onClick={handleDeleteCategory} disabled={loading} type="button" variant="outline-danger" className={`${styles.editCategoryFormSubmit}`}>{loading ? 'Please wait...' : 'Delete'}</Button>
              </div>
            </div>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Add New Service */}
    </>
  )
}

export default EditCategoryModal
