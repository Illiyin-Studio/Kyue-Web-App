'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import styles from './layout.module.scss';

import ProfilePicture from '@/assets/images/illustration/booking-staff-1.png';
import IconChat from '@/assets/images/icons/IconChat.svg';
import IconBell from '@/assets/images/icons/IconBell.svg';
import IconWallet from '@/assets/images/icons/IconWallet.svg';
import IconWalletOutline from '@/assets/images/icons/IconWalletOutline.svg';
import LogoKyue from '@/assets/images/icons/LogoKyue.svg';
import IconDateBlank from '@/assets/images/icons/IconDateBlank.svg';
import IconActivity from '@/assets/images/icons/IconActivity.svg';
import IconScissors from '@/assets/images/icons/IconScissors.svg';
import IconUsers from '@/assets/images/icons/IconUsers.svg';
import IconUsersThree from '@/assets/images/icons/IconUsersThree.svg';
import IconGear from '@/assets/images/icons/IconGear.svg';
import { useSelectedLayoutSegment, usePathname } from 'next/navigation';
import { callAPI } from '@/lib/axiosHelper';
import { useSession } from 'next-auth/react';
import moment from 'moment';
import { ProviderAccount } from './types';
import defaultProfileImage from '@/assets/images/default-profile.jpg';
import { euroFormatter } from '@/lib/currencyHelper';
import { Session } from 'next-auth';

interface IProps {
  children: React.ReactNode;
}

const UserContext = createContext<{ session: Session | null; account: { loading: boolean; error: string; data: ProviderAccount | null } }>({ session: null, account: { loading: true, error: '', data: null } });

export function useUserContext() {
  return useContext(UserContext);
}

const Layout = ({ children }: IProps) => {
  const { data: session, status } = useSession();
  const routerPathname = usePathname()

  const menu: {
    [key: string]: {
      link: string;
      label: string;
      icon: React.ReactNode;
    };
  } = {
    'booking-activity': {
      link: '/provider/booking-activity',
      label: 'Booking Activity',
      icon: <IconDateBlank className={`svgr-icon ${styles.sidebarMenuItemSrc} ${styles.IconDateBlank}`} />,
    },
    dashboard: {
      link: '/provider/dashboard',
      label: 'Dashboard Analytics',
      icon: <IconActivity className={`svgr-icon ${styles.sidebarMenuItemSrc} ${styles.IconActivity}`} />,
    },
    // wallet: {
    //   link: '/provider/wallet',
    //   label: 'Wallet',
    //   icon: <IconWalletOutline className={`svgr-icon ${styles.sidebarMenuItemSrc} ${styles.IconWalletOutline}`} />,
    // },
    services: {
      link: '/provider/services',
      label: 'Services',
      icon: <IconScissors className={`svgr-icon ${styles.sidebarMenuItemSrc} ${styles.IconScissors}`} />,
    },
    client: {
      link: '/provider/client',
      label: 'Client',
      icon: <IconUsersThree className={`svgr-icon ${styles.sidebarMenuItemSrc} ${styles.IconUsersThree}`} />,
    },
    staff: {
      link: '/provider/staff',
      label: 'Staff',
      icon: <IconUsers className={`svgr-icon ${styles.sidebarMenuItemSrc} ${styles.IconUsers}`} />,
    },
  };

  const header: {
    [key: string]: {
      link: string;
      pageTitle: string;
    };
  } = {
    'booking-activity': {
      link: '/provider/booking-activity',
      pageTitle: 'Booking Activity',
    },
    dashboard: {
      link: '/provider/dashboard',
      pageTitle: 'Dashboard Analytics',
    },
    wallet: {
      link: '/provider/wallet',
      pageTitle: 'Wallet',
    },
    services: {
      link: '/provider/services',
      pageTitle: 'Service',
    },
    client: {
      link: '/provider/client',
      pageTitle: 'Client',
    },
    staff: {
      link: '/provider/staff',
      pageTitle: 'Staff',
    },
    notifications: {
      link: '/provider/notifications',
      pageTitle: 'Notifications',
    },
    messages: {
      link: '/provider/messages',
      pageTitle: 'Messages',
    },
  };

  const segment = useSelectedLayoutSegment() || Object.keys(menu)[0];
  const segmentHeader = useSelectedLayoutSegment() || Object.keys(header)[0];

  const noLayout = ['(auth)','(home)','terms','terms-use','privacy','cookie'].includes(segment);

  // Page subtitle for booking-activity page
  const [pageSubtitle, setPageSubtitle] = useState<string>('');
  useEffect(() => {
    (async () => {
      if (segmentHeader === Object.keys(header)[0] && status === 'authenticated') {
        // Prepare our payload
        const payload = {
          id_partner: session.user.id,
          start_date: moment(new Date()).format('YYYY-MM-DD'),
          end_date: moment(new Date()).format('YYYY-MM-DD'),
        };

        // Let's hit the API
        const { data: result, ok } = await callAPI('/partner-homepage/booking', 'POST', payload, true);

        if (ok && result) {
          setPageSubtitle(`You have ${!!result?.length ? result.length : 'no'} booking${result?.length > 0 ? 's' : ''} today`);
        }
      } else {
        setPageSubtitle('');
      }
    })();
  }, [segmentHeader, session, status]);

  // Indicator for notifications page
  const [newNotifications, setNewNotifications] = useState<boolean>(false);
  useEffect(() => {
    (async () => {
      if (status === 'authenticated') {
        if (segmentHeader === 'notifications') {
          setNewNotifications(false);
        } else {
          // Prepare our payload
          const payload = {
            id_partner: session.user.id,
          };

          // Let's hit the API
          const { data: result, ok } = await callAPI('/partner-homepage/notification', 'POST', payload, true);

          if (ok && result?.length) {
            if (!!result.filter((item: any) => item?.notification !== 2)?.length) return setNewNotifications(true);
          }

          setNewNotifications(false);
        }
      }
    })();
  }, [segmentHeader, session, status]);

  // Fetch user data
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [userData, setUserData] = useState<ProviderAccount | null>(null);

  useEffect(() => {
    (async () => {
      if (status === 'authenticated') {
        setError('');
        if (!userData) setLoading(true);

        // Prepare our payload
        const payload = {
          id_partner: session.user.id,
        };

        // Let's hit the API
        const { data: result, ok } = await callAPI('/partner/show', 'POST', payload, true);

        if (ok && result) {
          setUserData(result as ProviderAccount);
        } else {
          setError(error || 'Unknown error');
        }

        setLoading(false);
      }
    })();
  }, [session, status]);

  return noLayout ? (
    children
  ) : (
    <UserContext.Provider
      value={{
        session,
        account: {
          loading,
          error,
          data: userData,
        },
      }}>
      <section className={styles.serviceProviderLayout}>
        {/* Start of : Sidebar */}
        <div className={`${styles.sidebar} ${styles.sidebarServiceProvider}`}>
          <Link href='/provider' className={styles.sidebarLogo}>
            <LogoKyue className={`svgr-icon ${styles.sidebarLogoSrc} ${styles.LogoKyue}`} />
          </Link>
          <div className={styles.sidebarMenuGroups}>
            {Object.keys(menu).map((key) => {
              const isActive = segment === key;
              const { link, label, icon } = menu[key];

              return (
                <Link key={`sidebar-menu-${key}`} href={link} className={`${styles.sidebarMenuItem} ${isActive && styles.active}`}>
                  {icon}
                  <span className={styles.sidebarMenuItemLabel}>{label}</span>
                </Link>
              );
            })}
          </div>
          <div className={styles.sidebarMenuFooter}>
            <Link href='/provider/settings' className={`${styles.sidebarMenuItem} ${segment === 'settings' && styles.active}`}>
              <IconGear className={`svgr-icon ${styles.sidebarMenuItemSrc} ${styles.IconGear}`} />
              <span className={styles.sidebarMenuItemLabel}>Settings</span>
            </Link>
          </div>
        </div>
        {/* End of : Sidebar */}

        {/* Start of : Header */}
        <div className={`${styles.header} ${styles.headerServiceProvider}`}>
          <div className={styles.headerContainer}>
            <div className={styles.headerRow}>
              <div className={styles.headerLeft}>
                {Object.keys(header).map((key) => {
                  const { link, pageTitle } = header[key];
                  const isActive = segmentHeader === key;

                  if (isActive) {
                    return (
                      <React.Fragment key={key}>
                        <h3 className={styles.headerTitle}>{pageTitle}</h3>
                        <p className={styles.headerSubtitle}>{pageSubtitle}</p>
                      </React.Fragment>
                    );
                  }

                  return null; // Return null for inactive items
                })}
              </div>
              <div className={styles.headerRight}>
                <div className={styles.headerRightGroup}>
                  {/* <Link href="/provider/messages" className={`${styles.headerRightItem} ${styles.headerRightItemServiceProvider}`}>
                    <IconChat className={`svgr-icon ${styles.headerRightItemSrc} ${styles.IconChat}`} />
                    <span className={`${styles.notif} ${styles.chat}`}></span>
                  </Link> */}
                  <Link href='/provider/notifications' className={`${styles.headerRightItem} ${styles.headerRightItemServiceProvider}`}>
                    <IconBell className={`svgr-icon ${styles.headerRightItemSrc} ${styles.IconBell}`} />
                    {newNotifications && <span className={`${styles.notif} ${styles.bell}`}></span>}
                  </Link>
                </div>
                <div className={styles.headerRightDivider}></div>
                {!!userData && (
                  <Link href={'/provider/wallet'} className={styles.headerRightWallet}>
                    <IconWallet className={`svgr-icon ${styles.headerRightWalletSrc} ${styles.IconWallet}`} />
                    <p className={styles.headerRightWalletValue}>£{euroFormatter(userData.balance || 0)}</p>
                  </Link>
                )}
                <div className={styles.headerRightProfile}>
                  <Link href='/provider/settings' className={`${styles.headerRightProfileItem}`}>
                    <Image className={`${styles.headerRightProfileItemSrc}`} src={userData?.profile_icon || defaultProfileImage} priority={true} placeholder='empty' alt={userData?.fullname || ''} width={40} height={40} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* End of : Header */}

        {/* Start of : Content */}
        {children}
        {/* End of : Content */}
      </section>
    </UserContext.Provider>
  );
};

export default Layout;
