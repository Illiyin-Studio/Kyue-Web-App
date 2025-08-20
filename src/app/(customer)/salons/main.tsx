'use client';

import React, { useEffect, useState, useRef } from 'react';
import InnerLayout from '../components/layout';
import { Button, Container, Row, Col, Form, InputGroup } from 'react-bootstrap';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

import styles from './page.module.scss';
import IconStar from '@/assets/images/icons/icon-star.svg';
import IconMapPin from '@/assets/images/icons/icon-map-pin-v2.svg';
import salonPlaceholder from '@/assets/images/placeholder.png';
import { callAPI } from '@/lib/axiosHelper';

const Page = () => {
  const [salonData, setSalonData] = useState<any>(null);
  const [salonLoading, setSalonLoading] = useState<boolean>(false);
  const [salonOk, setSalonOk] = useState<boolean>(false);
  const [previousCount, setPreviousCount] = useState(4);

  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('q');

  const [search, setSearch] = useState<any>(null);

  useEffect(() => {
    if (searchQuery) {
      setSearch(searchQuery);
    }
  }, [searchQuery]);

  const [location, setLocation] = useState<any>(null);

  useEffect(() => {
    if ('geolocation' in navigator) {
      // Retrieve latitude & longitude coordinates from `navigator.geolocation` Web API
      navigator.geolocation.getCurrentPosition(({ coords }) => {
        const { latitude, longitude } = coords;
        setLocation({ latitude, longitude });
        localStorage.setItem('location', JSON.stringify({ latitude, longitude }));
      });
    }
    let getLocationStorage: any = localStorage.getItem('location');
    let locationStorage = JSON.parse(getLocationStorage);
    console.log('Location Storage', locationStorage);

    locationStorage && setLocation(locationStorage);
  }, []);

  const payload = {
    id_category: parseInt(search),
    lat: location?.latitude,
    lng: location?.longitude,
  };

  useEffect(() => {
    if (salonData) return;
    const fetchSalonData = async () => {
      setSalonLoading(true);
      const { data, ok, error } = await callAPI('/homepage/salon-list', 'POST', payload);
      if (ok) {
        setSalonData(data);
        setSalonOk(true);
      } else {
        console.log(error);
      }
      setSalonLoading(false);
    };
    fetchSalonData();
  });

  useEffect(() => {
    const lastCount = localStorage.getItem('lastSalonCount');
    if (lastCount && parseInt(lastCount) > 0) {
      setPreviousCount(parseInt(lastCount));
    }
  }, []);

  useEffect(() => {
    if (salonData && salonData.length > 0) {
      setPreviousCount(salonData.length);
      localStorage.setItem('lastSalonCount', salonData.length.toString());
    }
  }, [salonData]);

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
          <Row className={styles.mainRow}>
            <Col xs={12} className={styles.mainContentCol}>
              <div className={`${styles.salons} ${styles.listView}`}>
                <div className={`${styles.salonsMain} ${styles.listView}`}>
                  {salonLoading ? (
                    Array.from({ length: previousCount }, (_, index) => (
                      <SkeletonSalonItem key={index} />
                    ))
                  ) : (
                    salonData &&
                    salonData.map((partner: any, index: number) => (
                      <Link href={`/salon/${partner.slug != null ? partner.slug : partner.uuid}`} key={index} className={styles.salonsItem}>
                        <Image className={styles.salonsItemThumbnails} src={partner.profile_icon ?? salonPlaceholder} alt='' width={150} height={150} />
                        <div className={styles.salonsItemWrapper}>
                          <div className={styles.salonsItemContent}>
                            <h4>{partner.company_name}</h4>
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
                          <p className={styles.salonsItemLinks}>
                            View Details
                            <svg width={20} height={20} viewBox='0 0 20 20' fill='none' xmlns='http://www.w3.org/2000/svg'>
                              <path className={styles.salonsItemPathIcon} d='M3.125 10H16.875' stroke='#162238' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' />
                              <path className={styles.salonsItemPathIcon} d='M11.25 4.375L16.875 10L11.25 15.625' stroke='#162238' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' />
                            </svg>
                          </p>
                        </div>
                      </Link>
                    ))
                  )}
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
      {/* -- End Of : Section Main  -- */}
    </InnerLayout>
  );
};

export default Page;
