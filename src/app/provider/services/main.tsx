'use client'

import React, { useState, useEffect, Fragment } from "react"
import { Button } from 'react-bootstrap'
import Image from 'next/image'
import Link from 'next/link'

import styles from './page.module.scss'
import DotsThreeOutline from '@/assets/images/icons/DotsThreeOutline.svg'

import Pencil from '@/assets/images/icons/Pencil.svg'
import defaultProfileImage from '@/assets/images/default-profile.jpg'

import { Session } from "next-auth"
import LoadingState from "../components/loading"
import { AllCategoryListItem, CategoryListItem, ServiceListItemOfCategory, StaffListItem, StaffListItemOfCategory } from "./types"
import { callAPI } from "@/lib/axiosHelper"
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import ServiceSkeleton from "./components/ServiceSkeleton";
const AddCategoryModal = React.lazy(() => import("./components/category/add"));
const EditCategoryModal = React.lazy(() => import("./components/category/edit"));
const DeleteCategoryModal = React.lazy(() => import("./components/category/delete"));
const AddServiceModal = React.lazy(() => import("./components/service/add"));
const EditServiceModal = React.lazy(() => import("./components/service/edit"));

interface Props {
  session: Session
  categories: AllCategoryListItem[]
  staffs: StaffListItem[]
}

const Page = ({ session, categories, staffs }: Props) => {
  const [addCategoryOptions, setAddCategoryOptions] = useState<AllCategoryListItem[]>([])
  const [selectedEditCategory, setSelectedEditCategory] = useState<number | null>(null) // id_partner_category

  const [addServiceCategoryID, setAddServiceCategoryID] = useState<number | null>(null)
  const [addServiceStaffs, setAddServiceStaffs] = useState<StaffListItemOfCategory[]>([])
  const [editServiceCategoryID, setEditServiceCategoryID] = useState<number | null>(null)
  const [editServiceStaffs, setEditServiceStaffs] = useState<StaffListItemOfCategory[]>([])
  const [selectedEditService, setSelectedEditService] = useState<ServiceListItemOfCategory | null>(null) // id_partner_category

  const [ModalDeleteCategory, setModalDeleteCategory] = useState(false);
  const [selectedDeleteCategory, setSelectedDeleteCategory] = useState<number | null>(null);

  const [skeletonCount, setSkeletonCount] = useState(3);

  useEffect(() => {
    const lastCount = localStorage.getItem('lastCategoryCount');
    if (lastCount) {
      setSkeletonCount(parseInt(lastCount, 10));
    }
  }, []);

  useEffect(() => {
    (async () => {
      if (!addServiceCategoryID) return setAddServiceStaffs([])

      const { ok, data, error } = await callAPI('/partner-staff/show-by-partner-category', 'POST', { id_partner_category: addServiceCategoryID }, true)

      console.log(data);
      if (ok) {
        setAddServiceStaffs((data?.length ? data : []) as StaffListItemOfCategory[])
      } else {
        console.error('Error fetching staffs:', error);
      setAddServiceStaffs([]); // Hanya kosongkan daftar staf, jangan set error global
      }
    })()
  }, [addServiceCategoryID])

  useEffect(() => {
    (async () => {
      if (!editServiceCategoryID) return setEditServiceStaffs([])

      const { ok, data, error } = await callAPI('/partner-staff/show-by-partner-category', 'POST', { id_partner_category: editServiceCategoryID }, true)

      if (ok) {
        setEditServiceStaffs((data?.length ? data : []) as StaffListItemOfCategory[])
      } else {
        console.error('Error fetching staffs:', error);
        setEditServiceStaffs([]);
      }
    })()
  }, [editServiceCategoryID])

  //for modal pop up add category
  const [ModalAddCategory, setModalAddCategory] = useState(false);
  const handleModalAddCategoryClose = () => setModalAddCategory(false);
  const handleModalAddCategoryShow = () => setModalAddCategory(true);

  //for modal pop up edit category
  const [ModalEditCategory, setModalEditCategory] = useState(false);
  const handleModalEditCategoryClose = () => setModalEditCategory(false);
  const handleModalEditCategoryShow = (id_partner_category: number) => {
    setSelectedEditCategory(id_partner_category)
    setModalEditCategory(true)
  };

  // for modal delete popup category
  const handleModalDeleteCategoryShow = (id: number | null) => {
    setSelectedDeleteCategory(id);
    setModalDeleteCategory(true);
  };

  const handleModalDeleteCategoryClose = () => setModalDeleteCategory(false);

  //for modal pop up add service
  const [ModalAddService, setModalAddService] = useState(false);
  const handleModalAddServiceClose = () => setModalAddService(false);
  const handleModalAddServiceShow = (id_partner_category: number) => {
    setAddServiceCategoryID(id_partner_category)
    setModalAddService(true)
  };

  //for modal pop up edit service
  const [ModalEditService, setModalEditService] = useState(false);
  const handleModalEditServiceClose = () => setModalEditService(false);
  const handleModalEditServiceShow = (service: ServiceListItemOfCategory, id_partner_category: number) => {
    setSelectedEditService(service)
    setEditServiceCategoryID(id_partner_category)
    setModalEditService(true)
  };

  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')
  const [data, setData] = useState<CategoryListItem[]>([])

  const getData = async () => {
    setError('')
    setLoading(true)

    const { ok, data, error } = await callAPI('/partner-service/list', 'POST', { id_partner: session.user.id }, true)

    if (ok) {
      setData(data)
      localStorage.setItem('lastCategoryCount', data.length.toString());
    } else {
      setError(error || 'Unkown error')
    }

    setLoading(false)
  }

  const handleAddOrEditCategory = async (data: { [key: string]: any }): Promise<boolean> => {
    if (ModalAddCategory && !addServiceCategoryID) return false
    setError('')
    setLoading(true)

    const payload = {
      id_partner: session.user.id,
      ...data
    }
    console.log('Payload to store-service:', payload);

    const { ok, error } = await callAPI('/partner-service/store-category', 'POST', payload, true)

    if (ok) {
      await getData()
    } else {
      console.error('Error from store-service:', error);
      setError(error || 'Unkown error')
    }

    setLoading(false)
    setModalAddCategory(false)
    setModalEditCategory(false)

    return !!ok
  }

  const handleAddOrEditService = async (data: { [key: string]: any }): Promise<boolean> => {
    if (ModalAddCategory && !addServiceCategoryID) return false

    setError('')
    setLoading(true)

    const payload = {
      id_partner_category: addServiceCategoryID,
      ...data
    }

    const { ok, error } = await callAPI('/partner-service/store-service', 'POST', payload, true)

    if (ok) {
      toast.success('Service saved successfully!');
      await getData()
    } else {
      setError(error || 'Unkown error')
      toast.error(error || 'Failed to save service');
    }

    setLoading(false)
    setModalAddService(false)
    setModalEditService(false)

    return !!ok
  }

  useEffect(() => {
    setAddCategoryOptions(categories.filter((category) => data.findIndex(({ id_category }) => category.id_category === id_category) < 0))
  }, [data])

  useEffect(() => {
    getData()
  }, [])

  useEffect(() => {
    if (error) {
      setModalAddCategory(false)
      setModalEditCategory(false)
      setModalAddService(false)
      setModalEditService(false)
    }
  }, [error])


  return (
    <>
      {/* Start of : Booking Section Service Provider */}
      <section className={`${styles.main} ${styles.mainServiceProvider}`}>
        <div className={`${styles.mainWrapper} ${styles.service}`}>
          {loading ? (
            <>
              <div className={`${styles.serviceHeader}`}>
                <div className={`${styles.serviceHeaderLeft}`}>
                  <p className={styles.serviceHeaderTitle}>Your Services</p>
                  <p className={styles.serviceHeaderSubitle}>Loading...</p>
                </div>
                <div className={`${styles.serviceHeaderRight}`}>
                  <Button variant="dark" disabled className={`${styles.serviceHeaderRightButton} ${styles.button}`}>Add Category </Button>
                </div>
              </div>
              <div className={`${styles.serviceWrapper}`}>
                {Array.from({ length: skeletonCount }).map((_, index) => (
                  <ServiceSkeleton key={index} />
                ))}
              </div>
            </>
          ) : (error ? (
            <LoadingState
              title="Oops, we hit a snag!"
              description="Please try refreshing the page, and we'll have your data back on track soon!"
            />
          ) : (!data.length ? (
            <div className={`${styles.serviceHeader}`}>
              <div className={`${styles.serviceHeaderLeft}`}>
                <p className={styles.serviceHeaderTitle}>Your Services</p>
                <p className={styles.serviceHeaderSubitle}>You have no Services Category</p>
              </div>
              <div className={`${styles.serviceHeaderRight}`}>
                <Button variant="dark" className={`${styles.serviceHeaderRightButton} ${styles.button}`} onClick={(e) => { e.preventDefault(); handleModalAddCategoryShow(); }}>Add Category </Button>
              </div>
            </div>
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
                {data.map(({ id_partner_category, color, categories: { id_category, category, icon }, partner_services }, index) => (
                  <div key={`category-card-${index}`} className={`${styles.serviceCard}`}>
                    <div className={`${styles.serviceCardHeader}`}>
                      <div className={`${styles.serviceCardHeaderBG}`} style={color ? { backgroundColor: (!color.includes('#') ? '#' : '') + color } : {}} />
                      <div className={styles.serviceCardHeaderTitle}>
                        {!!icon && (
                          <Image className={`${styles.serviceCardHeaderIcon}`} src={icon} placeholder='empty' alt={category} width={24} height={24} />
                        )}
                        {category || '-'}
                      </div>
                      <div className={styles.serviceCardEdit} onClick={(e) => { e.preventDefault(); handleModalEditCategoryShow(id_partner_category); }} style={{ cursor: 'pointer' }}>
                        <DotsThreeOutline className={`svgr-icon ${styles.serviceCardEditIcon} ${styles.DotsThreeOutline}`} />
                      </div>
                    </div>
                    <div className={`${styles.serviceCardGroup}`}>
                      {!!partner_services?.length ? partner_services.map((service, serviceIndex) => (
                        <Fragment key={`category-service-${index}-${serviceIndex}`}>
                          {serviceIndex !== 0 && (
                            <div className={`${styles.divider}`} />
                          )}
                          <div className={`${styles.serviceCardItem}`}>
                            <div className={`${styles.serviceCardItemContent}`}>
                              <p className={styles.serviceCardItemName}>{service.name_service || '-'}</p>
                              <div className={`${styles.serviceCardItemPriceAndStaff}`}>
                                <p className={styles.serviceCardItemPrice}>£{service.price.toFixed(2) || 0}</p>
                                {!!service.staff?.length && (
                                  <>
                                    <span className={styles.divider}></span>
                                    <div className={styles.serviceCardItemStaff}>
                                      {service.staff.map(({ name, profile_icon }, staffIndex) => staffIndex < 3 && (
                                        <Image key={`category-service-staff-${index}-${serviceIndex}-${staffIndex}`} className={`${styles.serviceCardItemStaffImage}`} src={profile_icon || defaultProfileImage} placeholder='empty' title={name || ''} alt={name || ''} width={20} height={20} />
                                      ))}
                                      {service.staff.length > 3 && (
                                        <p className={styles.serviceCardItemStaffMore}>+{service.staff.length - 3}</p>
                                      )}
                                    </div>
                                  </>
                                )}
                              </div>
                            </div>
                            <div className={`${styles.serviceCardItemEdit}`} onClick={(e) => { e.preventDefault(); handleModalEditServiceShow(service, id_partner_category); }} style={{ cursor: 'pointer' }}>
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
      <AddCategoryModal
        show={ModalAddCategory}
        onHide={handleModalAddCategoryClose}
        options={addCategoryOptions}
        loading={loading}
        triggerOnSubmit={handleAddOrEditCategory}
      />
      {/* End Of : Modal Add Category */}

      {/* Start Of : Modal Edit Category */}
      <EditCategoryModal
        show={ModalEditCategory}
        onHide={handleModalEditCategoryClose}
        options={data}
        selectedEditCategory={selectedEditCategory}
        loading={loading}
        triggerOnSubmit={handleAddOrEditCategory}
        onDeleteRequest={(id) => {
          handleModalEditCategoryClose();
          handleModalDeleteCategoryShow(id);
        }}
      />
      {/* End Of : Modal Edit Category */}

      {/* Start Of : Modal Delete Category */}
      <DeleteCategoryModal
        show={ModalDeleteCategory}
        onHide={handleModalDeleteCategoryClose}
        onCancel={() => {
          handleModalDeleteCategoryClose();
          handleModalEditCategoryShow(selectedDeleteCategory || 0);
        }}
        selectedCategory={selectedDeleteCategory}
        loading={loading}
        triggerOnSubmit={handleAddOrEditCategory}
      />
      {/* End Of : Modal Delete Category */}

      {/* Start Of : Modal Add New Service */}
      {addServiceCategoryID && (
        <AddServiceModal
          show={ModalAddService}
          onHide={handleModalAddServiceClose}
          staffs={addServiceStaffs}
          loading={loading}
          triggerOnSubmit={handleAddOrEditService}
        />
      )}
      {/* End Of : Modal Add New Service */}

      {/* Start Of : Modal Edit Service */}
      {(selectedEditService && editServiceCategoryID) && (
        <EditServiceModal
          show={ModalEditService}
          onHide={handleModalEditServiceClose}
          staffs={editServiceStaffs}
          selectedEditService={selectedEditService}
          loading={loading}
          triggerOnSubmit={handleAddOrEditService}
        />
      )}
      {/* End Of : Modal Edit Service */}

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
    </>
  )
}

export default Page
