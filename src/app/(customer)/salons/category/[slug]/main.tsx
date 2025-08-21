'use client';

import React, { useEffect, useState, useMemo } from 'react';
import InnerLayout from '../../../components/layout';
import { Container, Row, Col } from 'react-bootstrap';
import Image from 'next/image';
import Link from 'next/link';

import styles from './page.module.scss';
import IconStar from '@/assets/images/icons/icon-star.svg';
import IconMapPin from '@/assets/images/icons/icon-map-pin-v2.svg';
import salonPlaceholder from '@/assets/images/placeholder.png';
import { callAPI } from '@/lib/axiosHelper';

interface Props {
  data: {
    id_category: string;
    uuid: string;
  };
}

const Page = ({ data: { id_category, uuid } }: Props) => {
  const [salonData, setSalonData] = useState<any>(null);
  const [salonLoading, setSalonLoading] = useState<boolean>(true);
  const [salonOk, setSalonOk] = useState<boolean>(false);
  const [location, setLocation] = useState<any>(null);
  const [dataFetched, setDataFetched] = useState<boolean>(false);

  useEffect(() => {
    const getLocationStorage = localStorage.getItem('location');
    if (getLocationStorage) {
      const locationStorage = JSON.parse(getLocationStorage);
      if (JSON.stringify(locationStorage) !== JSON.stringify(location)) {
        setLocation(locationStorage);
      }
    } else if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        ({ coords }) => {
          const { latitude, longitude } = coords;
          const newLocation = { latitude, longitude };
          setLocation(newLocation);
          localStorage.setItem('location', JSON.stringify(newLocation));
        },
        (error) => {
          console.error('Geolocation error:', error);
        }
      );
    }
  }, [location]);

  const payload = useMemo(
    () => ({
      id_category,
      uuid,
      lat: location?.latitude,
      lng: location?.longitude,
    }),
    [id_category, location, uuid]
  );

  useEffect(() => {
    if (!id_category || !uuid || dataFetched || (!location && !localStorage.getItem('location'))) {
      return;
    }
    const fetchSalonData = async () => {
      setSalonLoading(true);
      try {
        const { data, ok, error } = await callAPI('/homepage/salon-list-v2', 'POST', payload);
        if (ok) {
          setSalonOk(true);
          if (Array.isArray(data) && data.length > 0) {
            setSalonData(data[0]);
          } else {
            setSalonData(data);
          }
        } else {
          console.error('Error fetching salon data:', error);
        }
      } catch (error) {
        console.error('An error occurred during the API call:', error);
      }
      setSalonLoading(false);
      setDataFetched(true);
    };
    fetchSalonData();
  }, [id_category, location, payload, dataFetched, uuid]);

  console.log('salon ok?', salonOk);
  console.log('salonData :', salonData);

  const SkeletonSalonItem = () => {
    return (
      <div className={styles.salonsItem}>
        <div className={`${styles.salonsItemThumbnails} ${styles.skeleton}`}></div>
        <div className={styles.salonsItemWrapper}>
          <div className={styles.salonsItemContent}>
            <h4 className={styles.skeleton}></h4>
            <p className={styles.skeleton}></p>
          </div>
          <div className={styles.salonsItemRatingLocation}>
            <div className={styles.salonsItemRating}>
              <IconStar className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStar}`} />
              <p className={styles.skeleton}></p>
            </div>
            <span></span>
            <div className={styles.salonsItemLocation}>
              <IconMapPin className={`svgr-icon ${styles.itemIconSrc} ${styles.IconMapPin}`} />
              <p className={styles.skeleton}></p>
            </div>
          </div>
          <p className={`${styles.salonsItemLinks} ${styles.skeleton}`}></p>
        </div>
      </div>
    );
  };

  return (
    <InnerLayout isAdmin={true} isLoggedIn={false} hideFooter={true}>
      {/* -- Start Of : Section Main  -- */}
      <section className={styles.main}>
        <Container className={styles.mainContainer}>
          <h4>Salons Category : {salonData?.category_name}</h4>
          <Row className={styles.mainRow}>
            <Col xs={12} className={styles.mainContentCol}>
              {salonLoading ? (
                <div className={`${styles.salons} ${styles.listView}`}>
                  <div className={`${styles.salonsMain} ${styles.listView}`}>
                    {Array.from({ length: salonData?.salon?.length || 4 }, (_, index) => (
                      <SkeletonSalonItem key={index} />
                    ))}
                  </div>
                </div>
              ) : salonData?.salon ? (
                <div className={`${styles.salons} ${styles.listView}`}>
                  <div className={`${styles.salonsMain} ${styles.listView}`}>
                    {salonData.salon.map((partner: any, index: number) => (
                      <div key={index} className={styles.salonsItem}>
                        <Image
                          className={styles.salonsItemThumbnails}
                          src={partner.profile_icon ?? salonPlaceholder}
                          alt="Salon Image"
                          width={150}
                          height={150}
                          loading="lazy"
                        />
                        <div className={styles.salonsItemWrapper}>
                          <div className={styles.salonsItemContent}>
                            <h4>
                              <Link href={`/salon/${partner.uuid}`}>{partner.company_name}</Link>
                            </h4>
                            <p>
                              {partner.address}, {partner.country}
                            </p>
                          </div>
                          <div className={styles.salonsItemRatingLocation}>
                            <div className={styles.salonsItemRating}>
                              <IconStar className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStar}`} />
                              <p>{partner.star_rating}</p>
                            </div>
                            <span></span>
                            <div className={styles.salonsItemLocation}>
                              <IconMapPin className={`svgr-icon ${styles.itemIconSrc} ${styles.IconMapPin}`} />
                              <p>{partner.distance ? partner.distance.toFixed(2) : '0'} miles</p>
                            </div>
                          </div>
                          <Link href={`/salon/${partner.uuid}`} className={styles.salonsItemLinks}>
                            View Details
                            <svg width={20} height={20} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path
                                className={styles.salonsItemPathIcon}
                                d="M3.125 10H16.875"
                                stroke="#162238"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                              <path
                                className={styles.salonsItemPathIcon}
                                d="M11.25 4.375L16.875 10L11.25 15.625"
                                stroke="#162238"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <p>No data available</p>
              )}
            </Col>
          </Row>
        </Container>
      </section>
      {/* -- End Of : Section Main  -- */}
    </InnerLayout>
  );
};

export default Page;
