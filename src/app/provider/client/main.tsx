'use client';

import React, { useEffect, useState } from 'react';
import styles from './page.module.scss';
import { Button, Container, Row, Col, Tab, Tabs, Modal } from 'react-bootstrap';
import Image, { StaticImageData } from 'next/image';
import Link from 'next/link';
import IconDotsThree from '@/assets/images/icons/icon-dots-three.svg';
import IconDotsGray from '@/assets/images/icons/icon-dot-gray.svg';
import IconSearch from '@/assets/images/icons/icon-search.svg';
import CaretRight from '@/assets/images/icons/icon-caret-right.svg';
import { Session } from 'next-auth';
import { Client, ClientList } from './types';
import { callAPI } from '@/lib/axiosHelper';
import defaultProfileImage from '@/assets/images/default-profile.jpg';
import LoadingState from '../components/loading';
import moment from 'moment';

interface Props {
  session: Session;
}

const BOOKING_STATUS = ['Unknown Status', 'Need Acc From Partner', 'Accepted ', 'Completed', 'Cancelled'];
const BOOKING_STATUS_STYLE = ['unknown', 'pending', 'accepted ', 'completed', 'cancelled'];

const Page = ({ session }: Props) => {
  const [search, setSearch] = useState<string>('');

  const alphabet = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'];
  const initialGroupedClient: { [key: string]: ClientList[] } = {};
  alphabet.map((letter) => {
    initialGroupedClient[letter.trim().toLowerCase()] = [];
  });

  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [data, setData] = useState<ClientList[]>([]);
  const [groupedClient, setGroupedClient] = useState<{ [key: string]: ClientList[] }>(initialGroupedClient);

  const [loadingSelectedClient, setLoadingSelectedClient] = useState<boolean>(true);
  const [errorSelectedClient, setErrorSelectedClient] = useState<string>('');
  const [selectedClient, setSelectedClient] = useState<ClientList | null>(null);
  const [selectedClientData, setSelectedClientData] = useState<Client | null>();

  const [viewAllPurchaseHistory, setViewAllPurchaseHistory] = useState<boolean>(false);
  const [viewAllBooking, setViewAllBooking] = useState<boolean>(false);

  const fetchClientList = async () => {
    setError('');
    setLoading(true);

    // Prepare our payload
    const payload = {
      id_partner: session.user.id,
    };

    // Let's hit the API
    const { ok, data, error } = await callAPI('/partner-client/list', 'POST', payload, true);

    if (ok) setData(data?.length ? (data as ClientList[]) : []);
    else setError(error || 'Unknown error');

    setLoading(false);
  };

  useEffect(() => {
    fetchClientList();
  }, []);

  useEffect(() => {
    if (!selectedClient) return;

    setViewAllPurchaseHistory(false);
    setViewAllBooking(false);
    (async () => {
      setLoadingSelectedClient(true);
      setErrorSelectedClient('');

      // Prepare our payload
      const payload = {
        id_partner: session.user.id,
        id_customer: selectedClient.id_customer,
      };

      // Let's hit the API
      const { ok, data, error } = await callAPI('/partner-client/details', 'POST', payload, true);

      if (ok && data) setSelectedClientData(data as Client);
      else setErrorSelectedClient(error || 'Unknown error');

      setLoadingSelectedClient(false);
    })();
  }, [selectedClient]);

  useEffect(() => {
    const newGroupedClient = initialGroupedClient;

    data
      .filter(({ fullname, email }) => fullname.toLowerCase().trim().includes(search.toLowerCase().trim()) || email.toLowerCase().trim().includes(search.toLowerCase().trim()))
      .sort(function (a, b) {
        if (a.fullname.trim().toLowerCase() < b.fullname.trim().toLowerCase()) return -1;
        if (a.fullname.trim().toLowerCase() > b.fullname.trim().toLowerCase()) return 1;
        return 0;
      })
      .map((client, index) => {
        const firstLetter = client.fullname.trim().toLowerCase().charAt(0);
        newGroupedClient[firstLetter] = [...newGroupedClient[firstLetter], client];

        if (selectedClient) {
          const updatedData = data.find(({ id_customer }) => id_customer === selectedClient.id_customer);
          setSelectedClient(updatedData || null);
        } else {
          if (index === 0) setSelectedClient(client);
        }
      });

    setGroupedClient(newGroupedClient);
  }, [data, search]);

  return (
    <div className={styles.mainClient}>
      {/* -- Start Of : Section Sidebar Login  -- */}
      <div className={styles.sidebarClient}>
        {loading ? (
          <div className={`${styles.loadingState}`}>
            <h6>Loading the data...</h6>
            <p>Please wait while we fetch the data, they'll be here shortly.</p>
          </div>
        ) : error ? (
          <div className={`${styles.loadingState}`}>
            <h6>Oops, we hit a snag!</h6>
            <p>Please try refreshing the page, and we'll have your data back on track soon!</p>
          </div>
        ) : !data.length ? (
          <div className={styles.sidebarClientHeader}>
            <div className={styles.sidebarClientHeaderDesc}>
              <h4>Client List</h4>
              <p>You have no client.</p>
            </div>
            <Button variant='dark' className={`${styles.sidebarClientHeader} ${styles.sidebarClientHeaderButton}`}>
              Add New Client
            </Button>
          </div>
        ) : !!Object.keys(groupedClient).length ? (
          <>
            <div className={styles.sidebarClientHeader}>
              <div className={styles.sidebarClientHeaderDesc}>
                <h4>Client List</h4>
                <p>You have {data.length} client</p>
              </div>
              <Button variant='dark' className={`${styles.sidebarClientHeader} ${styles.sidebarClientHeaderButton}`}>
                Add New Client
              </Button>
            </div>
            <div className={styles.sidebarClientSearch}>
              <div className={styles.sidebarClientField}>
                <IconSearch className={`svgr-icon ${styles.sidebarClientFieldIcon}`} width={20} height={20} />
                <input className={styles.sidebarClientInput} value={search} onChange={(e) => setSearch(e.target.value)} type='text' name='search' placeholder='Search client' autoComplete='off' />
              </div>
            </div>
            <div className={styles.sidebarClientWrapper}>
              {Object.keys(groupedClient).map(
                (key, index) =>
                  !!groupedClient[key].length && (
                    <div key={`grouped-client-${key}`} className={styles.sidebarClientGroup}>
                      <p className={styles.sidebarClientGroupTitle}>{key.toUpperCase()}</p>
                      {groupedClient[key].map((client, clientIndex) => (
                        <Button
                          key={`client-${key}-${index}-${clientIndex}`}
                          onClick={() => !loadingSelectedClient && setSelectedClient(client)}
                          type='button'
                          variant=''
                          className={`${styles.sidebarClientItem} ${selectedClient?.id_customer === client.id_customer ? styles.active : ''}`}>
                          <Image src={client.profile_icon || defaultProfileImage} priority={true} placeholder='empty' alt='' width={300} height={300} />
                          <div className={styles.sidebarClientItemWrap}>
                            <p className={styles.sidebarClientItemName}>{client.fullname}</p>
                            <p className={styles.sidebarClientItemMail}>{client.email || ''}</p>
                          </div>
                          <CaretRight className={`svgr-icon ${styles.sidebarClientItemSrc} ${styles.CaretRight}`} />
                        </Button>
                      ))}
                    </div>
                  )
              )}
            </div>
          </>
        ) : (
          <div className={`${styles.loadingState}`}>
            <h6>Oops, no results found.</h6>
            <p>There's no client data match with your filter.</p>
          </div>
        )}
      </div>
      {/* -- End Of : Section Sidebar Login  -- */}
      <div className={styles.mainClientContent}>
        {selectedClient && !loading && (
          <>
            {loadingSelectedClient ? (
              <LoadingState title='Loading the client details...' description="Please wait while we fetch the data, they'll be here shortly." />
            ) : errorSelectedClient || !selectedClientData ? (
              <LoadingState title='Oops, we hit a snag!' description="Please try refreshing the page, and we'll have your data back on track soon!" />
            ) : (
              <>
                <div className={styles.mainClientContentHeader}>
                  <div className={styles.mainClientContentHeaderDesc}>
                    <div className={styles.mainClientContentHeaderImage}>
                      <Image src={selectedClient.profile_icon || defaultProfileImage} priority={true} placeholder='empty' alt={selectedClient.fullname} width={300} height={300} />
                    </div>
                    <h4>{selectedClient.fullname}</h4>
                  </div>
                  {/* <Link href={'#'}>
                    <IconDotsThree className={`svgr-icon ${styles.mainClientContentHeaderIcon} ${styles.DotsThree}`} />
                  </Link> */}
                </div>
                <div className={styles.mainClientContentSeparator}></div>
                <div className={styles.mainClientInfo}>
                  <p className={styles.mainClientInfoHeader}>Client Info</p>
                  <div className={styles.mainClientInfoItem}>
                    <p className={`${styles.mainClientInfoItem} ${styles.Desc}`}>Phone Number</p>
                    <p className={`${styles.mainClientInfoItem} ${styles.Value}`}>{selectedClientData.customer.phone || '-'}</p>
                  </div>
                  <div className={styles.mainClientInfoItem}>
                    <p className={`${styles.mainClientInfoItem} ${styles.Desc}`}>Email Address</p>
                    <p className={`${styles.mainClientInfoItem} ${styles.Value}`}>{selectedClientData.customer.email}</p>
                  </div>
                  <div className={styles.mainClientInfoItem}>
                    <p className={`${styles.mainClientInfoItem} ${styles.Desc}`}>Age</p>
                    <div className={`${styles.mainClientInfoItem} ${styles.ageValue}`}>
                      <p>{selectedClientData.customer.birth ? moment(selectedClientData.customer.birth).format('MMMM DD, YYYY') : '-'}</p>
                      {!!selectedClientData.customer.birth && (
                        <>
                          <IconDotsGray width={4} height={4} />
                          <p>{selectedClientData.customer.age}</p>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                {!!selectedClientData.purchases_history.length && (
                  <div className={styles.mainClientPurchases}>
                    <div className={styles.mainClientPurchasesHeader}>
                      <p className={styles.mainClientPurchasesInfoHeader}>Purchases History</p>
                      {selectedClientData.purchases_history.length > 4 && (
                        <div onClick={() => setViewAllPurchaseHistory(!viewAllPurchaseHistory)} className={styles.mainClientPurchasesLinkHeader} style={{ cursor: 'pointer' }}>
                          {viewAllPurchaseHistory ? 'View Less' : 'View All'}
                        </div>
                      )}
                    </div>
                    {selectedClientData.purchases_history.map(
                      ({ name_service, duration, price }, index) =>
                        ((!viewAllPurchaseHistory && index < 4) || viewAllPurchaseHistory) && (
                          <div key={`client-purchase-history-${index}`} className={styles.mainClientPurchasesItem}>
                            <div className={styles.mainClientPurchasesItemDesc}>
                              <p className={`${styles.mainClientPurchasesItemInfo}`}>{name_service || '-'}</p>
                              <p className={`${styles.mainClientPurchasesItemTime}`}>{duration || 0}m</p>
                            </div>
                            <p className={`${styles.mainClientPurchasesItemPrice}`}>£{price || 0}</p>
                          </div>
                        )
                    )}
                  </div>
                )}
                {!!selectedClientData.bookings.length && (
                  <div className={styles.mainClientBookings}>
                    <div className={styles.mainClientBookingsHeader}>
                      <p className={styles.mainClientBookingsInfoHeader}>List Of Bookings</p>
                      {selectedClientData.bookings.length > 4 && (
                        <div onClick={() => setViewAllBooking(!viewAllBooking)} className={styles.mainClientBookingsLinkHeader} style={{ cursor: 'pointer' }}>
                          {viewAllBooking ? 'View Less' : 'View All'}
                        </div>
                      )}
                    </div>
                    {selectedClientData.bookings.map(
                      ({ customer, many_booking_service, status }, index) =>
                        ((!viewAllBooking && index < 4) || viewAllBooking) && (
                          <div key={`client-booking-${index}`} className={styles.mainClientBookingsItem}>
                            <div className={styles.mainClientBookingsItemWrap}>
                              <div className={styles.mainClientBookingsItemCustomer}>
                                <Image src={customer.profile_icon || defaultProfileImage} priority={true} placeholder='empty' alt='' width={100} height={100} />
                                <p className={`${styles.mainClientBookingsItemCustomer} ${styles.Name}`}>{customer.fullname || '-'}</p>
                              </div>
                              {!!many_booking_service?.length && (
                                <div>
                                  {many_booking_service.map(({ range_time, one_partner_service: { name_service } }, bookingIndex) => (
                                    <div key={`client-booking-${index}-${bookingIndex}`} className={styles.mainClientBookingsItemDesc}>
                                      <p className={`${styles.mainClientBookingsItemInfo}`}>{name_service || '-'}</p>
                                      <IconDotsGray width={4} heigth={4} />
                                      <p className={`${styles.mainClientBookingsItemTime}`}>{range_time || '-'}</p>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                            <p className={`${styles.mainClientBookingsItemLabel} ${styles[BOOKING_STATUS_STYLE[status || 0]]}`}>{BOOKING_STATUS[status || 0]}</p>
                          </div>
                        )
                    )}
                  </div>
                )}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Page;
