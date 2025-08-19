'use client'

import React from 'react'
import styles from '../../page.module.scss'
import { Button, Modal } from 'react-bootstrap'
import { toast } from 'react-toastify';

import IconXMark from '@/assets/images/icons/icon-x-mark.svg'

interface Props {
  show: boolean
  onHide: () => void
  onCancel: () => void
  selectedCategory: number | null
  loading: boolean
  triggerOnSubmit: (payload: { [key: string]: any }) => Promise<boolean>
}

const DeleteCategoryModal = ({ show, onHide, onCancel, selectedCategory, loading, triggerOnSubmit }: Props) => {
  const handleDeleteCategory = async () => {
    if (!selectedCategory) return;

    const ok = await triggerOnSubmit({
      id_partner_category: selectedCategory,
      soft_delete: 1
    });

    if (ok) {
      toast.success('Category deleted successfully!');
      onHide();
    } else {
      toast.error('Failed to delete category');
    }
  }

  return (
    <Modal show={show} onHide={onHide} animation={true} centered={true}
      dialogClassName={`${styles.modalBootstrap} ${styles.modalDeleteCategory}`}
      contentClassName={`${styles.modalDeleteCategoryContainer}`}>
      <div className={`${styles.modalWrapper} ${styles.modalDeleteCategoryWrapper}`}>
        <div className={styles.modalHeader}>
          <div className={styles.modalHeaderTitle}>
            <h4>Delete Category</h4>
          </div>
          <button className={styles.modalClose} onClick={onHide}>
            <IconXMark className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark}`} />
          </button>
        </div>
        <div className={styles.modalContent}>
          <div className={`${styles.modalContentDeleteCategory}`}>
            <p className={styles.deleteCategoryMessage}>Deleting this category will immediately remove it from your website. Are you sure?</p>
            <div className={`${styles.footerButtonGroup}`}>
              <Button onClick={handleDeleteCategory} disabled={loading} type="button" variant="danger" className={`${styles.deleteCategoryFormSubmit}`}>{loading ? 'Please wait...' : 'Delete'}</Button>
              <Button onClick={onCancel} disabled={loading} type="button" variant="outline-dark" className={`${styles.deleteCategoryFormSubmit}`}>Cancel</Button>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  )
}

export default DeleteCategoryModal
