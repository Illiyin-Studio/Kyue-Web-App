"use client";

import React, { useState, useEffect, useRef, Fragment } from "react";
import InnerLayout from "@/app/(customer)/components/layout";
import { Button, Container, Row, Col, Tab, Tabs, Modal } from "react-bootstrap";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";

import Slider, { Settings } from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import styles from "./page.module.scss";
import featuredImageOne from "@/assets/images/illustration/booking-featured-image-1.png";
import featuredImageTwo from "@/assets/images/illustration/booking-featured-image-2.png";
import featuredImageThree from "@/assets/images/illustration/booking-featured-image-3.png";
import IconStarSM from "@/assets/images/icons/icon-star-sm.svg";
import IconStar16 from "@/assets/images/icons/icon-star-16.svg";
import IconXMark from "@/assets/images/icons/icon-x-mark.svg";
import IconStar20 from "@/assets/images/icons/icon-star-20.svg";
import IconMapPin16 from "@/assets/images/icons/icon-map-pin-v2-16.svg";
import bookingStaffOne from "@/assets/images/illustration/booking-staff-1.png";
import IconChevronLeft from "@/assets/images/icons/CaretLeft.svg";
import IconChevronRight from "@/assets/images/icons/CaretRight.svg";
import { usePathname, useRouter } from "next/navigation";
import { callAPI } from "@/lib/axiosHelper";
import moment from "moment";
import { useSession } from "next-auth/react";

interface Props {
  data: {
    uuid: string;
    id_partner: string;
  };
}

const Page = ({ data: { uuid, id_partner } }: Props) => {
  const router = useRouter();
  const pathName = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [location, setLocation] = useState<any>(null);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const { data: session, status } = useSession();
  useEffect(() => {
    if (status === "authenticated") setIsLoggedIn(true);
    // else router.replace('/signin')
  }, [session]);

  const [data, setData] = useState<any>(null);
  const [partnerImages, setPartnerImages] = useState<any[]>([]);
  const [companyName, setCompanyName] = useState<string>("");
  const [companyAbout, setCompanyAbout] = useState<string>("");
  const [starRating, setStarRating] = useState<number>(0);
  const [address, setAddress] = useState<string>("");
  const [distance, setDistance] = useState<number>(0);
  const [staff, setStaff] = useState<any[]>([]);
  const [partnerCategory, setPartnerCategory] = useState<any[]>([]);
  const [partnerAvailability, setPartnerAvailability] = useState<any[]>([]);
  const [review, setReview] = useState<any[]>([]);
  const [latitude, setLatitude] = useState<string>("");
  const [longitude, setLongitude] = useState<string>("");

  const dummyItems: { url: string | StaticImageData }[] = [
    { url: featuredImageOne },
    { url: featuredImageTwo },
    { url: featuredImageThree },
    { url: featuredImageOne },
  ];

  //for readmore state
  const [readMore, setReadMore] = useState(false);
  const toggleReadMore = () => {
    setReadMore(!readMore);
  };
  //for modal pop up
  const [ModalSlider, setModalSlider] = useState(false);
  const handleModalSliderClose = () => setModalSlider(false);
  const handleModalSliderShow = () => setModalSlider(true);

  //for modal and image state
  const [modalOpen, setModalOpen] = useState(false);
  const [clickedImageIndex, setClickedImageIndex] = useState(0);

  //for slider
  const sliderRef: any = useRef(null);
  const [sliderInitialized, setSliderInitialized] = useState(false);
  const navSliderRef: any = useRef(null);

  //set value for current slide in the featured image pop up
  const [activeSlide, setActiveSlide] = useState(0);
  const handleSlideChange = (currentSlide: any, nextSlide: any) => {
    setActiveSlide(nextSlide);
  };

  //for open and close modal
  const openModal = (index: number) => {
    setClickedImageIndex(index);
    handleModalSliderShow();

    setTimeout(() => {
      setModalOpen(true);
    }, 100);
  };
  const closeModal = () => {
    setClickedImageIndex(0);
    setModalOpen(false);
    setSliderInitialized(false);
    sliderRef.current?.slickGoTo(0);
    sliderRef.current?.slickPlay();
  };

  //for close the modal when click outside wrapper
  useEffect(() => {
    const handleOutsideClick = (event: any) => {
      if (!event.target.closest(`.${styles.modalSliderWrapper}`)) {
        closeModal();
      }
    };

    if (modalOpen) {
      document.addEventListener("click", handleOutsideClick);
    }

    return () => {
      document.removeEventListener("click", handleOutsideClick);
    };
  }, [modalOpen]);

  // function for open the slide based on clicked images
  useEffect(() => {
    if (modalOpen && !sliderInitialized) {
      // Update the modalSliderSettings and navSliderSettings with the new settings
      setSliderInitialized(true);
      setTimeout(() => {
        sliderRef.current?.slickGoTo(clickedImageIndex);
        sliderRef.current?.slickPlay();
      }, 0);
    }
  }, [modalOpen, sliderInitialized]);

  //settings for main slider
  const modalSliderSettings: Settings = {
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    fade: true,
    autoplay: false,
    asNavFor: navSliderRef.current,
  };

  //settings for nav slider
  const navSliderSettings: Settings = {
    slidesToShow: partnerImages.length,
    slidesToScroll: 1,
    asNavFor: sliderRef.current,
    focusOnSelect: true,
    swipeToSlide: true,
    variableWidth: true,
    centerMode: true,
    autoplay: false,
    nextArrow: <button className="slick-next" />,
    prevArrow: <button className="slick-prev" />,
  };

  //Selected State and function
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [selectedPrice, setSelectedPrice] = useState<number[]>([]);
  const [totalPrice, setTotalPrice] = useState<number>(0);
  const [selectedDuration, setSelectedDuration] = useState<number[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<number[]>([]);
  const [totalDuration, setTotalDuration] = useState<number>(0);
  const [isActiveSelected, setisActiveSelected] = useState<Boolean>(false);
  const [isClosed, setIsClosed] = useState<Boolean>(false);
  const [closedSpan, setClosedSpan] = useState<String>("");
  const [isMoreReview, setisMoreReview] = useState<Boolean>(false);
  const [isBookmarked, setisBookmarked] = useState<Boolean>(false);

  // Review Image
  const [ModalImagePreview, setModalImagePreview] = useState(false);
  const [selectedImages, setSelectedImages] = useState<string[]>([]);
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);

  const handleModalImagePreviewClose = () => {
    setModalImagePreview(false);
    setSelectedImages([]);
    setCurrentImageIndex(0);
  };

  const handleModalImagePreviewShow = (
    images: string[],
    selectedIndex: number = 0
  ) => {
    setSelectedImages(images);
    setCurrentImageIndex(selectedIndex);
    setModalImagePreview(true);
  };

  const handlePreviousImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? selectedImages.length - 1 : prev - 1
    );
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === selectedImages.length - 1 ? 0 : prev + 1
    );
  };

  const handleImageClick = (index: number) => {
    setCurrentImageIndex(index);
  };

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (ModalImagePreview) {
        switch (event.key) {
          case "ArrowLeft":
            handlePreviousImage();
            break;
          case "ArrowRight":
            handleNextImage();
            break;
          case "Escape":
            handleModalImagePreviewClose();
            break;
        }
      }
    };

    document.addEventListener("keydown", handleKeyPress);
    return () => {
      document.removeEventListener("keydown", handleKeyPress);
    };
  }, [ModalImagePreview, selectedImages]);

  const handleSelectButtonClick = (
    itemName: string,
    price: number,
    duration: number,
    partnerCategory: number
  ) => {
    const updatedItems = [...selectedItems];
    const updatedPrice = [...selectedPrice];
    const updatedDuration = [...selectedDuration];
    const updatedCategory = [...selectedCategory];
    const itemIndex = updatedItems.indexOf(itemName);

    if (itemIndex !== -1) {
      updatedItems.splice(itemIndex, 1);
      updatedPrice.splice(itemIndex, 1);
      updatedDuration.splice(itemIndex, 1);
      updatedCategory.splice(itemIndex, 1);
    } else {
      updatedItems.push(itemName);
      updatedPrice.push(price);
      updatedDuration.push(duration);
      updatedCategory.push(partnerCategory);
    }

    setSelectedItems(updatedItems);
    setSelectedPrice(updatedPrice);
    setSelectedDuration(updatedDuration);
    setSelectedCategory(updatedCategory);

    localStorage.setItem("selectedService", JSON.stringify(updatedItems));
    localStorage.setItem("selectedPrice", JSON.stringify(updatedPrice));
    localStorage.setItem("selectedDuration", JSON.stringify(updatedDuration));
    localStorage.setItem("selectedCategory", JSON.stringify(updatedCategory));

    const sumPrice = updatedPrice.reduce((pv, cv) => pv + cv, 0);
    setTotalPrice(sumPrice);

    const sumDuration = updatedDuration.reduce((pv, cv) => Number(pv + cv), 0);
    setTotalDuration(sumDuration);

    staff.length === 0 ? setIsClosed(true) : setIsClosed(false);
    staff.length === 0
      ? setClosedSpan("This partner have no staff available now.")
      : setClosedSpan("");

    if (
      staff.length === 0 ||
      updatedItems.length === 0 ||
      (updatedItems.length === selectedItems.length && itemIndex !== -1)
    ) {
      setisActiveSelected(false);
    } else {
      setisActiveSelected(true);
    }
  };

  const bookingSubmit = () => {
    if (isActiveSelected) {
      setLoading(true);
      router.push(pathName + "/book");
    }
  };

  useEffect(() => {
    if ("geolocation" in navigator) {
      // Retrieve latitude & longitude coordinates from `navigator.geolocation` Web API
      navigator.geolocation.getCurrentPosition(({ coords }) => {
        const { latitude, longitude } = coords;
        setLocation({ latitude, longitude });
        localStorage.setItem(
          "location",
          JSON.stringify({ latitude, longitude })
        );
      });
    }
  }, []);
  useEffect(() => {
    let getLocationStorage: any = localStorage.getItem("location");
    let locationStorage = JSON.parse(getLocationStorage);
    locationStorage && setLocation(locationStorage);
  }, []);

  useEffect(() => {
    location && retrievePartner();
  }, [location]);

  useEffect(() => {
    data?.company_name && setCompanyName(data.company_name);
    data?.about && setCompanyAbout(data.about);
    data?.latitude && setLatitude(data.latitude);
    data?.longitude && setLongitude(data.longitude);
    data?.star_rating && setStarRating(data.star_rating);
    data?.review && setReview(data.review);
    data?.distance &&
      setDistance(Math.round((data.distance + Number.EPSILON) * 100) / 100);
    data?.staff && setStaff(data.staff);
    data?.partner_images && setPartnerImages(data.partner_images);
    data?.partner_category && setPartnerCategory(data.partner_category);
    // data?.partner_availability && setPartnerAvailability(data.partner_availability);

    if (data?.partner_availability) {
      const mondayIndex = data.partner_availability.findIndex(
        (dayObj: any) => dayObj.day === "Monday"
      );

      // Split the array into two parts and rearrange
      const rearrangedDaysOfWeek = [
        ...data?.partner_availability.slice(mondayIndex),
        ...data?.partner_availability.slice(0, mondayIndex),
      ];
      setPartnerAvailability(rearrangedDaysOfWeek);
    }

    location &&
      session &&
      (async () => {
        const bookmark_payload = {
          lat: location?.latitude,
          lng: location?.longitude,
          id_customer: session?.user.id,
        };
        const { ok: bookmarkOk, data: bookmarkData } = await callAPI(
          "/search/show-saved-service",
          "POST",
          bookmark_payload,
          true
        );

        bookmarkOk &&
          (() => {
            bookmarkData.map((item: any, index: number) => {
              if (item.id_partner == data?.id_partner) setisBookmarked(true);
            });
          })();
      })();
  }, [data]);

  const onChangeBookmark = async (el: any) => {
    if (isBookmarked) {
      setisBookmarked(false);
      const payload = {
        id_customer: session?.user.id,
        id_partner: data?.id_partner,
      };

      const {
        ok,
        status,
        data: result,
      } = await callAPI("/search/remove-service", "POST", payload, true);
    } else {
      setisBookmarked(true);
      const payload = {
        id_customer: session?.user.id,
        id_partner: data?.id_partner,
      };

      const {
        ok,
        status,
        data: result,
      } = await callAPI("/search/save-service", "POST", payload, true);
    }
  };

  const retrievePartner = async () => {
    setError("");

    const payload = {
      lat: location?.latitude,
      lng: location?.longitude,
      uuid,
    };

    setLoading(true);

    const { status, data, ok, error } = await callAPI(
      "/search/detail-service",
      "POST",
      payload,
      true
    );

    setLoading(false);

    if (ok) {
      setIsSuccess(true);
      setData(data);
    } else {
      setError(error || "Unknown error");
    }
  };

  const durationFormatter = (input: number) => {
    const hours = Math.floor(input / 60);
    const minutes = input % 60;

    let durationText;
    input >= 60 ? (durationText = `${hours}hr`) : (durationText = "");
    if (minutes > 0) durationText += ` ${minutes}min`;
    return durationText;
  };

  return (
    <InnerLayout isAdmin={true} isLoggedIn={isLoggedIn} hideFooter={false}>
      {/* -- Start Of : Section Main  -- */}
      <section className={styles.main}>
        <Container className={styles.mainContainer}>
          <Row className={styles.mainRow}>
            <Col xs={12} className={styles.mainContentCol}>
              {/* -- Start Of : Section Featured Image  -- */}
              <div className={styles.featuredImage}>
                {partnerImages && partnerImages.length > 0
                  ? partnerImages.slice(0, 3).map(({ icon }, index) => (
                      <Link
                        key={index}
                        className={
                          index === 0
                            ? styles.featuredImageMain
                            : styles.featuredImageSub
                        }
                        href="#"
                        onClick={() => openModal(index)}
                      >
                        <Image
                          className={styles.featuredImageSrc}
                          src={icon}
                          width={index === 0 ? 952 : 296}
                          height={index === 0 ? 520 : 244}
                          alt=""
                        />
                      </Link>
                    ))
                  : [1, 2, 3].map((_, index) => (
                      <div
                        key={index}
                        className={`${
                          index === 0
                            ? styles.featuredImageMain
                            : styles.featuredImageSub
                        } ${styles.featuredImageDummy}`}
                      ></div>
                    ))}
                <span className={styles.featuredImageCount}>
                  {partnerImages.length > 0
                    ? `${activeSlide + 1}/${partnerImages.length}`
                    : "0/0"}
                </span>
              </div>
              {/* -- End Of : Section Featured Image  -- */}
              {/* -- Start Of : Section Content  -- */}
              <div className={styles.booking}>
                <div className={styles.bookingMain}>
                  <div className={styles.bookingDetail}>
                    <div className={styles.bookingDetailNameBookmark}>
                      <div className={styles.bookingDetailName}>
                        <h2>{companyName}</h2>
                        <div className={styles.bookingDetailRating}>
                          <IconStar20
                            className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStar20}`}
                          />
                          <p className={styles.bookingDetailRatingValue}>
                            {starRating.toFixed(1) ?? 0.0}
                          </p>
                          <Link
                            href="#reviewSection"
                            className={styles.bookingDetailRatingReview}
                          >
                            ({review.length ?? 0} Reviews)
                          </Link>
                        </div>
                      </div>
                      {session && (
                        <div className={styles.bookingDetailBookmark}>
                          {/* <Link href="#" className={styles.bookingDetailBookmarkLink}>
                                                        <svg width={32} height={32} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <path className={styles.bookingDetailBookmarkIconStrokePath} d="M9.66887 25.2345L5.64348 28.6184C5.49771 28.741 5.31998 28.8193 5.1312 28.8443C4.94241 28.8693 4.75042 28.8399 4.57779 28.7595C4.40516 28.6791 4.25908 28.551 4.15673 28.3905C4.05437 28.2299 4 28.0434 4 27.853V8C4 7.73478 4.10536 7.48043 4.29289 7.29289C4.48043 7.10536 4.73478 7 5 7H27C27.2652 7 27.5196 7.10536 27.7071 7.29289C27.8946 7.48043 28 7.73478 28 8V24C28 24.2652 27.8946 24.5196 27.7071 24.7071C27.5196 24.8946 27.2652 25 27 25H10.3123C10.0769 25 9.84907 25.0831 9.66887 25.2345Z" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                            <path className={styles.bookingDetailBookmarkIconFillPath} d="M16 17.25C16.6904 17.25 17.25 16.6904 17.25 16C17.25 15.3096 16.6904 14.75 16 14.75C15.3096 14.75 14.75 15.3096 14.75 16C14.75 16.6904 15.3096 17.25 16 17.25Z" fill="#162238" />
                                                            <path className={styles.bookingDetailBookmarkIconFillPath} d="M22 17.25C22.6904 17.25 23.25 16.6904 23.25 16C23.25 15.3096 22.6904 14.75 22 14.75C21.3096 14.75 20.75 15.3096 20.75 16C20.75 16.6904 21.3096 17.25 22 17.25Z" fill="#162238" />
                                                            <path className={styles.bookingDetailBookmarkIconFillPath} d="M10 17.25C10.6904 17.25 11.25 16.6904 11.25 16C11.25 15.3096 10.6904 14.75 10 14.75C9.30964 14.75 8.75 15.3096 8.75 16C8.75 16.6904 9.30964 17.25 10 17.25Z" fill="#162238" />
                                                        </svg>
                                                    </Link> */}
                          <div
                            onClick={onChangeBookmark}
                            className={`${styles.bookingDetailBookmarkLink} ${
                              isBookmarked ? styles.active : ``
                            }`}
                          >
                            <svg
                              width={32}
                              height={32}
                              viewBox="0 0 32 32"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                className={
                                  styles.bookingDetailBookmarkIconStrokePath
                                }
                                d="M24 28L15.9991 23L8 28V6C8 5.73478 8.10536 5.48043 8.29289 5.29289C8.48043 5.10536 8.73478 5 9 5H23C23.2652 5 23.5196 5.10536 23.7071 5.29289C23.8946 5.48043 24 5.73478 24 6V28Z"
                                stroke="#162238"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </div>
                        </div>
                      )}
                    </div>
                    <div className={styles.bookingDetailAddress}>
                      <p className={styles.bookingDetailAddressDetail}>
                        {address}
                      </p>
                      <div className={styles.bookingDetailAddressDistance}>
                        <div
                          className={styles.bookingDetailAddressDistanceIcon}
                        >
                          <IconMapPin16
                            className={`svgr-icon ${styles.itemIconSrc} ${styles.IconMapPin16}`}
                          />
                          <p>{distance} miles from you</p>
                        </div>
                        {latitude && longitude && (
                          <>
                            <span className={styles.dots}></span>
                            <Link
                              href={`https://maps.google.com/?q=${latitude},${longitude}`}
                              target="_blank"
                              className={
                                styles.bookingDetailAddressDistanceLink
                              }
                            >
                              View on Map
                            </Link>
                          </>
                        )}
                      </div>
                    </div>
                    <div className={styles.bookingDetailAbout}>
                      <p className={styles.bookingDetailAboutTitle}>About</p>
                      {companyAbout ? (
                        <p className={styles.bookingDetailAboutDetail}>
                          {companyAbout}
                        </p>
                      ) : (
                        <p className={styles.bookingDetailAboutDetail}>
                          There is no description about this Salon.
                        </p>
                      )}
                    </div>
                  </div>
                  <div className={styles.bookingStaff}>
                    <p className={styles.bookingStaffTitle}>Our Professional</p>
                    <div className={styles.bookingStaffGroup}>
                      {staff.map((item: any, index: number) => (
                        <div className={styles.bookingStaffItem} key={index}>
                          <div className={styles.staffProfile}>
                            {item.profile_icon != null ? (
                              <Image
                                className={styles.staffProfileSrc}
                                src={item.profile_icon ?? bookingStaffOne}
                                width={100}
                                height={100}
                                alt=""
                              />
                            ) : (
                              <div className={styles.staffProfileSpan}>
                                <span>
                                  {item.name.match(/\b(\w)/g)?.join("") ?? "A"}
                                </span>
                              </div>
                            )}
                          </div>
                          <div className={styles.staffDetail}>
                            <p className={styles.staffName}>
                              {item.name.split(" ")[0]}
                            </p>
                            <div className={styles.staffRating}>
                              <IconStar16
                                className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStar16}`}
                              />
                              <p className={styles.staffRatingValue}>
                                {item.star_rating.toFixed(2)}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className={styles.bookingServices}>
                    <p className={styles.bookingServicesTitle}>Our Service</p>
                    <div
                      className={`${
                        styles.bookingServicesTabsWrapper
                      } ${"kyueNavTab"}`}
                    >
                      <Tabs
                        defaultActiveKey="0"
                        id="ourServices"
                        className={styles.bookingServicesTabs}
                      >
                        {partnerCategory.map((item: any, index: number) => (
                          <Tab
                            eventKey={index}
                            title={item.categories.category}
                            key={index}
                          >
                            {item.partner_services.map(
                              (item_service: any, index_service: number) => (
                                <div
                                  className={`${
                                    styles.bookingServicesTabsItem
                                  } ${
                                    selectedItems.includes(
                                      item_service.id_partner_service
                                    ) && styles.active
                                  }`}
                                  key={index_service}
                                >
                                  <div className={styles.bookingServicesLeft}>
                                    <p className={styles.bookingServicesName}>
                                      {item_service.name_service}
                                    </p>
                                    <p
                                      className={styles.bookingServicesDuration}
                                    >
                                      Duration :{" "}
                                      {durationFormatter(item_service.duration)}
                                    </p>
                                  </div>
                                  <div className={styles.bookingServicesRight}>
                                    <div
                                      className={
                                        styles.bookingServicesPriceWrapper
                                      }
                                    >
                                      <p
                                        className={styles.bookingServicesPrice}
                                      >
                                        £{item_service.price.toFixed(2)}
                                      </p>
                                    </div>
                                    <Button
                                      href="#"
                                      className={`${
                                        styles.bookingServicesSelectBtn
                                      } ${
                                        selectedItems.includes(
                                          item_service.id_partner_service
                                        )
                                          ? styles.active
                                          : ""
                                      }`}
                                      onClick={(e) => {
                                        e.preventDefault();
                                        handleSelectButtonClick(
                                          item_service.id_partner_service,
                                          item_service.price,
                                          item_service.duration,
                                          item_service.id_partner_category
                                        );
                                      }}
                                    >
                                      {" "}
                                      {selectedItems.includes(
                                        item_service.id_partner_service
                                      )
                                        ? "Selected"
                                        : "Select"}{" "}
                                    </Button>
                                  </div>
                                </div>
                              )
                            )}
                            {item.partner_services.length === 0 && (
                              <p>There are no service on this category yet.</p>
                            )}
                          </Tab>
                        ))}
                      </Tabs>
                    </div>
                  </div>
                <div className={styles.bookingReview} id={"reviewSection"}>
                  <p className={styles.bookingReviewTitle}>Reviews</p>
                  <div className={styles.bookingReviewGroup}>
                    {review.length != 0 &&
                      review
                        .filter((_, index) => index < 3)
                        .map((item: any, index_item: number) => (
                          <Fragment key={index_item}>
                            <div className={styles.bookingReviewItem}>
                              <div className={styles.reviewProfile}>
                                {item?.customer?.profile_icon != null ? (
                                  <Image
                                    className={styles.reviewProfileSrc}
                                    src={item.customer.profile_icon}
                                    alt=""
                                    width={100}
                                    height={100}
                                  />
                                ) : (
                                  <span className={styles.reviewProfileSrc}>
                                    {item?.customer?.fullname
                                      ?.match(/\b(\w)/g)
                                      ?.join("") ?? "A"}
                                  </span>
                                )}
                              </div>
                              <div className={styles.reviewContent}>
                                <div className={styles.reviewHeader}>
                                  <div className={styles.reviewNameRating}>
                                    <p className={styles.reviewName}>
                                      {item?.customer?.fullname ?? "Anonymous"}
                                    </p>
                                    <div className={styles.reviewRating}>
                                      {Array.from(
                                        Array(Math.floor(item?.star_rating ?? 0)).keys()
                                      ).map((star: any, star_index: number) => (
                                        <IconStarSM
                                          key={star_index}
                                          className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStarSM} ${styles.active}`}
                                        />
                                      ))}
                                      {Array.from(
                                        Array(5 - Math.floor(item?.star_rating ?? 0)).keys()
                                      ).map((star: any, star_index: number) => (
                                        <IconStarSM
                                          key={star_index}
                                          className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStarSM}`}
                                        />
                                      ))}
                                    </div>
                                  </div>
                                  <div className={styles.reviewDates}>
                                    <p className={styles.reviewDatesText}>
                                      {item?.comment_date ?? ""}
                                    </p>
                                  </div>
                                </div>
                                <div className={styles.reviewDetail}>
                                  <p className={styles.reviewDetailText}>
                                    {item?.comment ?? ""}
                                  </p>
                                </div>

                                {item?.review_asset && item.review_asset.length > 0 && (
                                  <div className={styles.bookingReviewContentFilesWrapper}>
                                    <div className={styles.bookingReviewContentFilesGroup}>
                                      {item.review_asset.map((assetItem: any, index: number) => {
                                        if (!assetItem || !assetItem.asset_url) {
                                          console.warn(`Review asset ${index} missing URL`, assetItem);
                                          return null;
                                        }

                                        const assetUrl = assetItem.asset_url;
                                        const urlLower = assetUrl.toLowerCase();

                                        // Check if image
                                        const isImage = urlLower.includes('.png') ||
                                                      urlLower.includes('.jpg') ||
                                                      urlLower.includes('.jpeg') ||
                                                      urlLower.includes('.webp') ||
                                                      urlLower.includes('.svg') ||
                                                      urlLower.includes('.gif');

                                        // Check if video
                                        const isVideo = urlLower.includes('.mp4') ||
                                                      urlLower.includes('.webm') ||
                                                      urlLower.includes('.mov') ||
                                                      urlLower.includes('.avi');

                                        if (isImage) {
                                          return (
                                            <div
                                              className={styles.bookingReviewContentFilesItem}
                                              key={index}
                                            >
                                              <Image
                                                className={styles.bookingReviewContentFilesItemSrc}
                                                src={assetUrl}
                                                placeholder="empty"
                                                alt={`Review image ${index + 1}`}
                                                width={80}
                                                height={80}
                                                onClick={() => {
                                                  const imageUrls = item.review_asset
                                                    .filter((asset: any) => {
                                                      if (!asset?.asset_url) return false;
                                                      const url = asset.asset_url.toLowerCase();
                                                      return url.includes('.png') ||
                                                            url.includes('.jpg') ||
                                                            url.includes('.jpeg') ||
                                                            url.includes('.webp') ||
                                                            url.includes('.svg') ||
                                                            url.includes('.gif');
                                                    })
                                                    .map((asset: any) => asset.asset_url);

                                                  const imageIndex = imageUrls.findIndex(
                                                    (url: string) => url === assetUrl
                                                  );

                                                  if (imageIndex !== -1) {
                                                    handleModalImagePreviewShow(imageUrls, imageIndex);
                                                  }
                                                }}
                                                style={{ cursor: 'pointer' }}
                                                onError={(e) => {
                                                  console.error('Failed to load image:', assetUrl);
                                                  e.currentTarget.style.display = 'none';
                                                }}
                                              />
                                            </div>
                                          );
                                        } else if (isVideo) {
                                          return (
                                            <div
                                              className={styles.bookingReviewContentFilesItem}
                                              key={index}
                                            >
                                              <video
                                                className={styles.bookingReviewContentFilesItemSrc}
                                                src={assetUrl}
                                                autoPlay={false}
                                                loop={true}
                                                muted={true}
                                                playsInline={true}
                                                controls
                                                placeholder="empty"
                                                width={80}
                                                height={80}
                                                onError={(e) => {
                                                  console.error('Failed to load video:', assetUrl);
                                                  e.currentTarget.style.display = 'none';
                                                }}
                                              />
                                            </div>
                                          );
                                        } else {
                                          console.warn('Unknown asset type:', assetUrl);
                                          return null;
                                        }
                                      })}
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>
                            <div className={styles.divider}></div>
                          </Fragment>
                        ))}

                    {isMoreReview &&
                      review.length > 3 &&
                      review
                        .filter((_, index) => index >= 3)
                        .map((item: any, index_item: number) => (
                          <Fragment key={index_item}>
                            <div className={styles.bookingReviewItem}>
                              <div className={styles.reviewProfile}>
                                {item?.customer?.profile_icon != null ? (
                                  <Image
                                    className={styles.reviewProfileSrc}
                                    src={item.customer.profile_icon}
                                    alt=""
                                    width={100}
                                    height={100}
                                  />
                                ) : (
                                  <span className={styles.reviewProfileSrc}>
                                    {item?.customer?.fullname
                                      ?.match(/\b(\w)/g)
                                      ?.join("") ?? "A"}
                                  </span>
                                )}
                              </div>
                              <div className={styles.reviewContent}>
                                <div className={styles.reviewHeader}>
                                  <div className={styles.reviewNameRating}>
                                    <p className={styles.reviewName}>
                                      {item?.customer?.fullname ?? "Anonymous"}
                                    </p>
                                    <div className={styles.reviewRating}>
                                      {Array.from(
                                        Array(Math.floor(item?.star_rating ?? 0)).keys()
                                      ).map((star: any, star_index: number) => (
                                        <IconStarSM
                                          key={star_index}
                                          className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStarSM} ${styles.active}`}
                                        />
                                      ))}
                                      {Array.from(
                                        Array(5 - Math.floor(item?.star_rating ?? 0)).keys()
                                      ).map((star: any, star_index: number) => (
                                        <IconStarSM
                                          key={star_index}
                                          className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStarSM}`}
                                        />
                                      ))}
                                    </div>
                                  </div>
                                  <div className={styles.reviewDates}>
                                    <p className={styles.reviewDatesText}>
                                      {item?.comment_date ?? ""}
                                    </p>
                                  </div>
                                </div>
                                <div className={styles.reviewDetail}>
                                  <p className={styles.reviewDetailText}>
                                    {item?.comment ?? ""}
                                  </p>
                                </div>

                                {item?.review_asset && item.review_asset.length > 0 && (
                                  <div className={styles.bookingReviewContentFilesWrapper}>
                                    <div className={styles.bookingReviewContentFilesGroup}>
                                      {item.review_asset.map((assetItem: any, index: number) => {
                                        if (!assetItem || !assetItem.asset_url) return null;

                                        const assetUrl = assetItem.asset_url;
                                        const urlLower = assetUrl.toLowerCase();

                                        const isImage = urlLower.includes('.png') ||
                                                      urlLower.includes('.jpg') ||
                                                      urlLower.includes('.jpeg') ||
                                                      urlLower.includes('.webp') ||
                                                      urlLower.includes('.svg') ||
                                                      urlLower.includes('.gif');

                                        const isVideo = urlLower.includes('.mp4') ||
                                                      urlLower.includes('.webm') ||
                                                      urlLower.includes('.mov') ||
                                                      urlLower.includes('.avi');

                                        if (isImage) {
                                          return (
                                            <div
                                              className={styles.bookingReviewContentFilesItem}
                                              key={index}
                                            >
                                              <Image
                                                className={styles.bookingReviewContentFilesItemSrc}
                                                src={assetUrl}
                                                placeholder="empty"
                                                alt={`Review image ${index + 1}`}
                                                width={80}
                                                height={80}
                                                onClick={() => {
                                                  const imageUrls = item.review_asset
                                                    .filter((asset: any) => {
                                                      if (!asset?.asset_url) return false;
                                                      const url = asset.asset_url.toLowerCase();
                                                      return url.includes('.png') ||
                                                            url.includes('.jpg') ||
                                                            url.includes('.jpeg') ||
                                                            url.includes('.webp') ||
                                                            url.includes('.svg') ||
                                                            url.includes('.gif');
                                                    })
                                                    .map((asset: any) => asset.asset_url);

                                                  const imageIndex = imageUrls.findIndex(
                                                    (url: string) => url === assetUrl
                                                  );

                                                  if (imageIndex !== -1) {
                                                    handleModalImagePreviewShow(imageUrls, imageIndex);
                                                  }
                                                }}
                                                style={{ cursor: 'pointer' }}
                                                onError={(e) => {
                                                  console.error('Failed to load image:', assetUrl);
                                                  e.currentTarget.style.display = 'none';
                                                }}
                                              />
                                            </div>
                                          );
                                        } else if (isVideo) {
                                          return (
                                            <div
                                              className={styles.bookingReviewContentFilesItem}
                                              key={index}
                                            >
                                              <video
                                                className={styles.bookingReviewContentFilesItemSrc}
                                                src={assetUrl}
                                                autoPlay={false}
                                                loop={true}
                                                muted={true}
                                                playsInline={true}
                                                controls
                                                placeholder="empty"
                                                width={80}
                                                height={80}
                                                onError={(e) => {
                                                  console.error('Failed to load video:', assetUrl);
                                                  e.currentTarget.style.display = 'none';
                                                }}
                                              />
                                            </div>
                                          );
                                        }
                                        return null;
                                      })}
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>
                            <div className={styles.divider}></div>
                          </Fragment>
                        ))}

                    {review.length > 3 && (
                      <div className={styles.showMore}>
                        {isMoreReview && (
                          <button
                            type="button"
                            onClick={() => setisMoreReview(false)}
                            className={styles.showMoreButton}
                          >
                            Show Less
                          </button>
                        )}
                        {!isMoreReview && (
                          <button
                            type="button"
                            onClick={() => setisMoreReview(true)}
                            className={styles.showMoreButton}
                          >
                            Show More
                          </button>
                        )}
                      </div>
                    )}
                    {review.length == 0 && <p>There are no reviews yet.</p>}
                  </div>
                </div>
                </div>
                <div className={styles.bookingSubs}>
                  <div className={styles.bookingHours}>
                    <div className={styles.bookingHoursContent}>
                      <p className={styles.bookingHoursTitle}>Opening Hours</p>
                      <div className={styles.bookingHoursGroup}>
                        {partnerAvailability.map((item: any, index: number) => (
                          <div
                            key={index}
                            className={`${styles.bookingHoursItem} ${
                              item.status == 0 ? styles.offDay : ""
                            }`}
                          >
                            <div className={styles.bookingHoursItemName}>
                              {item.short_day}
                            </div>
                            <div className={styles.bookingHoursItemValue}>
                              {item.status == 0
                                ? "Closed"
                                : `${moment(item.start_time, "HH:mm:ss").format(
                                    "HH.mm"
                                  )} - ${
                                    item.end_time
                                      ? moment(
                                          item.end_time,
                                          "HH:mm:ss"
                                        ).format("HH.mm")
                                      : moment(
                                          item.start_time,
                                          "HH:mm:ss"
                                        ).format("HH.mm")
                                  }`}
                            </div>
                          </div>
                        ))}
                      </div>
                      <div
                        className={`${styles.divider} ${styles.bookingPriceSubmitDivider}`}
                      ></div>
                      <div className={styles.bookingPriceSubmit}>
                        <div
                          className={`${styles.bookingTotalPrice} ${
                            isActiveSelected && styles.active
                          }`}
                        >
                          <div className={styles.bookingTotalPriceContent}>
                            <p className={styles.bookingTotalPriceContentTitle}>
                              Total Price
                            </p>
                            <p
                              className={styles.bookingTotalPriceContentDetail}
                            >
                              {selectedItems.length}{" "}
                              {selectedItems.length > 1
                                ? "services"
                                : "service"}
                            </p>
                          </div>
                          <div className={styles.bookingTotalPriceValue}>
                            <p className={styles.bookingTotalPriceValueText}>
                              £{totalPrice.toFixed(2)}
                            </p>
                          </div>
                        </div>
                        {isClosed && selectedItems.length > 0 && (
                          <p>{closedSpan}</p>
                        )}
                        <Button
                          onClick={bookingSubmit}
                          variant="primary"
                          className={`${styles.bookingHoursSubmit} ${
                            isActiveSelected ? styles.active : styles.disabled
                          }`}
                        >
                          {loading ? "Loading..." : "Book Now"}
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* -- End Of : Section Content  -- */}
            </Col>
          </Row>
        </Container>
      </section>
      {/* -- End Of : Section Main  -- */}
      {/* Start Of : Modal Slider  */}
      <Modal
        show={ModalSlider}
        onHide={handleModalSliderClose}
        animation={true}
        centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.ModalSlider}`}
        contentClassName={`${styles.ModalSliderContainer} ${"sliderPopup"}`}
      >
        <div className={`${styles.modalWrapper} ${styles.ModalSliderWrapper}`}>
          <div className={styles.modalHeader}>
            <h4></h4>
            <button
              className={styles.modalClose}
              onClick={() => {
                handleModalSliderClose();
              }}
            >
              <IconXMark
                className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark}`}
              />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentSlider}`}>
              <div className={`${styles.modalSliderMain} ${"sliderPopupMain"}`}>
                <Slider
                  className={styles.MainSlider}
                  {...modalSliderSettings}
                  ref={sliderRef}
                  beforeChange={handleSlideChange}
                >
                  {partnerImages.map(({ icon }, index) => (
                    <div key={index}>
                      <Image src={icon} width={794} height={580} alt="" />
                    </div>
                  ))}
                  {/* Add more images here */}
                </Slider>
                <span className={styles.modalSliderMainCount}>
                  {activeSlide + 1}/{partnerImages.length}
                </span>
              </div>
              <div className={`${styles.modalSliderNav} ${"sliderPopupNav"}`}>
                <Slider
                  className={styles.NavSlider}
                  ref={navSliderRef}
                  {...navSliderSettings}
                >
                  {partnerImages.map(({ icon }, index) => (
                    <div key={index}>
                      <Image src={icon} width={80} height={80} alt="" />
                    </div>
                  ))}
                </Slider>
              </div>
            </div>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Slider  */}
      {/* Start Of: Modal Image Review */}
      <Modal
        show={ModalImagePreview}
        onHide={handleModalImagePreviewClose}
        animation={true}
        centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.modalImagePreview}`}
        contentClassName={`${styles.modalImagePreviewContainer}`}
      >
        <div
          className={`${styles.modalWrapper} ${styles.modalImagePreviewWrapper}`}
        >
          <div className={styles.modalHeader}>
            <h4>
              Image Preview
              {selectedImages.length > 1 && (
                <span className={styles.modalImageCounter}>
                  {currentImageIndex + 1} / {selectedImages.length}
                </span>
              )}
            </h4>
            <button
              className={styles.modalClose}
              onClick={handleModalImagePreviewClose}
            >
              <IconXMark
                className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark}`}
              />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentImagePreview}`}>
              <div className={styles.modalImagePreviewContent}>
                <div className={styles.modalImagePreviewContainer}>
                  {selectedImages.length > 0 && (
                    <Image
                      src={selectedImages[currentImageIndex]}
                      width={500}
                      height={500}
                      alt={`Preview ${currentImageIndex + 1}`}
                      className={styles.modalImagePreviewSrc}
                    />
                  )}
                  {selectedImages.length > 1 && (
                    <>
                      <button
                        className={`${styles.carouselNavButton} ${styles.carouselNavButtonPrev}`}
                        onClick={handlePreviousImage}
                      >
                        <IconChevronLeft
                          className={`svgr-icon ${styles.carouselNavIcon}`}
                        />
                      </button>
                      <button
                        className={`${styles.carouselNavButton} ${styles.carouselNavButtonNext}`}
                        onClick={handleNextImage}
                      >
                        <IconChevronRight
                          className={`svgr-icon ${styles.carouselNavIcon}`}
                        />
                      </button>
                    </>
                  )}
                </div>
                {selectedImages.length > 1 && (
                  <div className={styles.modalImageThumbnails}>
                    {selectedImages.map((imageUrl, index) => (
                      <div
                        key={index}
                        className={`${styles.modalImageThumbnailItem} ${
                          index === currentImageIndex ? styles.active : ""
                        }`}
                        onClick={() => handleImageClick(index)}
                      >
                        <Image
                          src={imageUrl}
                          width={60}
                          height={60}
                          alt={`Thumbnail ${index + 1}`}
                          className={styles.modalImageThumbnailSrc}
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </Modal>
      {/* End Of: Modal Image Review */}
    </InnerLayout>
  );
};

export default Page;
