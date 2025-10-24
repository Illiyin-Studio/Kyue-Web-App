'use client'

import React, { useState, useEffect, Fragment, useCallback } from "react"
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
  const [selectedEditCategory, setSelectedEditCategory] = useState<number | null>(null)

  const [addServiceCategoryID, setAddServiceCategoryID] = useState<number | null>(null)
  const [addServiceStaffs, setAddServiceStaffs] = useState<StaffListItemOfCategory[]>([])
  const [editServiceCategoryID, setEditServiceCategoryID] = useState<number | null>(null)
  const [editServiceStaffs, setEditServiceStaffs] = useState<StaffListItemOfCategory[]>([])
  const [selectedEditService, setSelectedEditService] = useState<ServiceListItemOfCategory | null>(null)

  const [ModalDeleteCategory, setModalDeleteCategory] = useState(false);
  const [selectedDeleteCategory, setSelectedDeleteCategory] = useState<number | null>(null);

  const [skeletonCount, setSkeletonCount] = useState(3);

  // Modal states
  const [ModalAddCategory, setModalAddCategory] = useState(false);
  const [ModalEditCategory, setModalEditCategory] = useState(false);
  const [ModalAddService, setModalAddService] = useState(false);
  const [ModalEditService, setModalEditService] = useState(false);

  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')
  const [data, setData] = useState<CategoryListItem[]>([])

  useEffect(() => {
    const lastCount = localStorage.getItem('lastCategoryCount');
    if (lastCount) {
      setSkeletonCount(parseInt(lastCount, 10));
    }
  }, []);

  // FIX: Fetch staffs for add service with proper error handling
  useEffect(() => {
    let isMounted = true;

    const fetchAddServiceStaffs = async () => {
      if (!addServiceCategoryID) {
        setAddServiceStaffs([]);
        return;
      }

      try {
        const { ok, data, error } = await callAPI(
          '/partner-staff/show-by-partner-category',
          'POST',
          { id_partner_category: addServiceCategoryID },
          true
        )

        if (!isMounted) return;

        if (ok) {
          setAddServiceStaffs((data?.length ? data : []) as StaffListItemOfCategory[])
        } else {
          setAddServiceStaffs([]);
        }
      } catch (err) {
        if (isMounted) {
          setAddServiceStaffs([]);
        }
      }
    }

    fetchAddServiceStaffs();

    return () => {
      isMounted = false;
    }
  }, [addServiceCategoryID])

  useEffect(() => {
    let isMounted = true;

    const fetchEditServiceStaffs = async () => {
      if (!editServiceCategoryID) {
        setEditServiceStaffs([]);
        return;
      }

      try {
        const { ok, data, error } = await callAPI(
          '/partner-staff/show-by-partner-category',
          'POST',
          { id_partner_category: editServiceCategoryID },
          true
        )

        if (!isMounted) return;

        if (ok) {
          setEditServiceStaffs((data?.length ? data : []) as StaffListItemOfCategory[])
        } else {
          console.error('Error fetching staffs:', error);
          setEditServiceStaffs([]);
        }
      } catch (err) {
        if (isMounted) {
          console.error('Error fetching staffs:', err);
          setEditServiceStaffs([]);
        }
      }
    }

    fetchEditServiceStaffs();

    return () => {
      isMounted = false;
    }
  }, [editServiceCategoryID])

  const handleModalAddCategoryClose = useCallback(() => {
    setModalAddCategory(false);
  }, []);

  const handleModalAddCategoryShow = useCallback(() => {
    setModalAddCategory(true);
  }, []);

  const handleModalEditCategoryClose = useCallback(() => {
    setModalEditCategory(false);
    // Reset selected category after a short delay to prevent flash
    setTimeout(() => {
      setSelectedEditCategory(null);
    }, 300);
  }, []);

  const handleModalEditCategoryShow = useCallback((id_partner_category: number) => {
    setSelectedEditCategory(id_partner_category);
    setModalEditCategory(true);
  }, []);

  const handleModalDeleteCategoryShow = useCallback((id: number | null) => {
    setSelectedDeleteCategory(id);
    setModalDeleteCategory(true);
  }, []);

  const handleModalDeleteCategoryClose = useCallback(() => {
    setModalDeleteCategory(false);
    // Reset after animation
    setTimeout(() => {
      setSelectedDeleteCategory(null);
    }, 300);
  }, []);

  const handleModalAddServiceClose = useCallback(() => {
    setModalAddService(false);
    // Cleanup
    setTimeout(() => {
      setAddServiceCategoryID(null);
      setAddServiceStaffs([]);
    }, 300);
  }, []);

  const handleModalAddServiceShow = useCallback((id_partner_category: number) => {
    setAddServiceCategoryID(id_partner_category);
    setModalAddService(true);
  }, []);

  const handleModalEditServiceClose = useCallback(() => {
    setModalEditService(false);
    // Cleanup
    setTimeout(() => {
      setSelectedEditService(null);
      setEditServiceCategoryID(null);
      setEditServiceStaffs([]);
    }, 300);
  }, []);

  const handleModalEditServiceShow = useCallback((service: ServiceListItemOfCategory, id_partner_category: number) => {
    setSelectedEditService(service);
    setEditServiceCategoryID(id_partner_category);
    setModalEditService(true);
  }, []);

  // FIX: Memoized getData function
  const getData = useCallback(async () => {
    setError('');
    setLoading(true);

    try {
      const { ok, data: responseData, error } = await callAPI(
        '/partner-service/list',
        'POST',
        { id_partner: session.user.id },
        true
      )

      if (ok) {
        setData(responseData);
        localStorage.setItem('lastCategoryCount', responseData.length.toString());
      } else {
        setError(error || 'Unknown error');
        toast.error(error || 'Failed to load services');
      }
    } catch (err) {
      console.error('Error fetching data:', err);
      setError('Failed to load services');
      toast.error('Failed to load services');
    } finally {
      setLoading(false);
    }
  }, [session.user.id]);

  // FIX: Handle add or edit category with better error handling
  const handleAddOrEditCategory = useCallback(async (payload: { [key: string]: any }): Promise<boolean> => {
    // No validation needed here - the modal components handle validation

    setError('');
    setLoading(true);

    const finalPayload = {
      id_partner: session.user.id,
      ...payload
    };

    console.log('Add/Edit Category Payload:', finalPayload);

    try {
      const { ok, error } = await callAPI('/partner-service/store-category', 'POST', finalPayload, true);

      if (ok) {
        await getData();
        return true;
      } else {
        console.error('Error from store-category:', error);
        setError(error || 'Unknown error');
        toast.error(error || 'Failed to save category');
        return false;
      }
    } catch (err) {
      console.error('Exception in handleAddOrEditCategory:', err);
      setError('An unexpected error occurred');
      toast.error('An unexpected error occurred');
      return false;
    } finally {
      setLoading(false);
      setModalAddCategory(false);
      setModalEditCategory(false);
    }
  }, [session.user.id, getData]);

  // FIX: Handle add or edit service with better error handling
  const handleAddOrEditService = useCallback(async (payload: { [key: string]: any }): Promise<boolean> => {
    // For add service, use addServiceCategoryID; for edit, use editServiceCategoryID
    const categoryId = payload.id_partner_category || addServiceCategoryID || editServiceCategoryID;

    if (!categoryId) {
      toast.error('Category ID is missing');
      return false;
    }

    setError('');
    setLoading(true);

    const finalPayload = {
      ...payload,
      id_partner_category: categoryId
    };

    console.log('Add/Edit Service Payload:', finalPayload);

    try {
      const { ok, error } = await callAPI('/partner-service/store-service', 'POST', finalPayload, true);

      if (ok) {
        await getData();
        return true;
      } else {
        setError(error || 'Unknown error');
        toast.error(error || 'Failed to save service');
        return false;
      }
    } catch (err) {
      console.error('Exception in handleAddOrEditService:', err);
      setError('An unexpected error occurred');
      toast.error('An unexpected error occurred');
      return false;
    } finally {
      setLoading(false);
      setModalAddService(false);
      setModalEditService(false);
    }
  }, [addServiceCategoryID, editServiceCategoryID, getData]);

  // FIX: Update addCategoryOptions with proper dependencies
  useEffect(() => {
    setAddCategoryOptions(
      categories.filter((category) =>
        data.findIndex(({ id_category }) => category.id_category === id_category) < 0
      )
    );
  }, [data, categories]); // Fixed: added 'categories' dependency

  // Initial data fetch
  useEffect(() => {
    getData();
  }, [getData]);

  // FIX: Close all modals on error
  useEffect(() => {
    if (error) {
      setModalAddCategory(false);
      setModalEditCategory(false);
      setModalAddService(false);
      setModalEditService(false);
    }
  }, [error]);

  return (
    <>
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
                  <Button variant="dark" disabled className={`${styles.serviceHeaderRightButton} ${styles.button}`}>
                    Add Category
                  </Button>
                </div>
              </div>
              <div className={`${styles.serviceWrapper}`}>
                {Array.from({ length: skeletonCount }).map((_, index) => (
                  <ServiceSkeleton key={index} />
                ))}
              </div>
            </>
          ) : error ? (
            <LoadingState
              title="Oops, we hit a snag!"
              description="Please try refreshing the page, and we'll have your data back on track soon!"
            />
          ) : !data.length ? (
            <div className={`${styles.serviceHeader}`}>
              <div className={`${styles.serviceHeaderLeft}`}>
                <p className={styles.serviceHeaderTitle}>Your Services</p>
                <p className={styles.serviceHeaderSubitle}>You have no Services Category</p>
              </div>
              <div className={`${styles.serviceHeaderRight}`}>
                <Button
                  variant="dark"
                  className={`${styles.serviceHeaderRightButton} ${styles.button}`}
                  onClick={handleModalAddCategoryShow}
                >
                  Add Category
                </Button>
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
                  <Button
                    variant="dark"
                    className={`${styles.serviceHeaderRightButton} ${styles.button}`}
                    onClick={handleModalAddCategoryShow}
                  >
                    Add Category
                  </Button>
                </div>
              </div>
              <div className={`${styles.serviceWrapper}`}>
                {data.map(({ id_partner_category, color, categories: { id_category, category, icon }, partner_services }, index) => (
                  <div key={`category-card-${id_partner_category}`} className={`${styles.serviceCard}`}>
                    <div className={`${styles.serviceCardHeader}`}>
                      <div className={`${styles.serviceCardHeaderBG}`} style={color ? { backgroundColor: (!color.includes('#') ? '#' : '') + color } : {}} />
                      <div className={styles.serviceCardHeaderTitle}>
                        {!!icon && (
                          <Image
                            className={`${styles.serviceCardHeaderIcon}`}
                            src={icon}
                            placeholder='empty'
                            alt={category}
                            width={24}
                            height={24}
                          />
                        )}
                        {category || '-'}
                      </div>
                      <div
                        className={styles.serviceCardEdit}
                        onClick={() => handleModalEditCategoryShow(id_partner_category)}
                        style={{ cursor: 'pointer' }}
                      >
                        <DotsThreeOutline className={`svgr-icon ${styles.serviceCardEditIcon} ${styles.DotsThreeOutline}`} />
                      </div>
                    </div>
                    <div className={`${styles.serviceCardGroup}`}>
                      {!!partner_services?.length ? partner_services.map((service, serviceIndex) => (
                        <Fragment key={`category-service-${service.id_partner_service}`}>
                          {serviceIndex !== 0 && <div className={`${styles.divider}`} />}
                          <div className={`${styles.serviceCardItem}`}>
                            <div className={`${styles.serviceCardItemContent}`}>
                              <p className={styles.serviceCardItemName}>{service.name_service || '-'}</p>
                              <div className={`${styles.serviceCardItemPriceAndStaff}`}>
                                <p className={styles.serviceCardItemPrice}>£{service.price.toFixed(2) || 0}</p>
                                {!!service.staff?.length && (
                                  <>
                                    <span className={styles.divider}></span>
                                    <div className={styles.serviceCardItemStaff}>
                                      {service.staff.map(({ name, profile_icon, id_staff }, staffIndex) => staffIndex < 3 && (
                                        <Image
                                          key={`staff-${id_staff}`}
                                          className={`${styles.serviceCardItemStaffImage}`}
                                          src={profile_icon || defaultProfileImage}
                                          placeholder='empty'
                                          title={name || ''}
                                          alt={name || ''}
                                          width={20}
                                          height={20}
                                        />
                                      ))}
                                      {service.staff.length > 3 && (
                                        <p className={styles.serviceCardItemStaffMore}>+{service.staff.length - 3}</p>
                                      )}
                                    </div>
                                  </>
                                )}
                              </div>
                            </div>
                            <div
                              className={`${styles.serviceCardItemEdit}`}
                              onClick={() => handleModalEditServiceShow(service, id_partner_category)}
                              style={{ cursor: 'pointer' }}
                            >
                              <Pencil className={`svgr-icon ${styles.serviceCardItemEditIcon} ${styles.Pencil}`} />
                            </div>
                          </div>
                        </Fragment>
                      )) : (
                        <div className={`${styles.serviceCardItem}`} style={{ justifyContent: 'center' }}>
                          <div className={`${styles.serviceCardItemContent}`}>
                            <p className={styles.serviceCardItemName} style={{ textAlign: 'center' }}>
                              There's no service available for this category.
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                    <Link
                      href="#"
                      className={styles.serviceCardAddService}
                      onClick={(e) => {
                        e.preventDefault();
                        handleModalAddServiceShow(id_partner_category);
                      }}
                    >
                      + Add Service
                    </Link>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Modals */}
      <React.Suspense fallback={null}>
        <AddCategoryModal
          show={ModalAddCategory}
          onHide={handleModalAddCategoryClose}
          options={addCategoryOptions}
          loading={loading}
          triggerOnSubmit={handleAddOrEditCategory}
        />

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

        <DeleteCategoryModal
          show={ModalDeleteCategory}
          onHide={handleModalDeleteCategoryClose}
          onCancel={() => {
            handleModalDeleteCategoryClose();
            if (selectedDeleteCategory) {
              handleModalEditCategoryShow(selectedDeleteCategory);
            }
          }}
          selectedCategory={selectedDeleteCategory}
          loading={loading}
          triggerOnSubmit={handleAddOrEditCategory}
        />

        {addServiceCategoryID && (
          <AddServiceModal
            show={ModalAddService}
            onHide={handleModalAddServiceClose}
            staffs={addServiceStaffs}
            loading={loading}
            triggerOnSubmit={handleAddOrEditService}
          />
        )}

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
      </React.Suspense>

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
