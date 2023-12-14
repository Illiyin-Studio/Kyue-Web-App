'use client';

import React, { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import InnerLayout from '../../(customer)/components/layout';
import { Button, Container } from 'react-bootstrap';
import Image from 'next/image';
import styles from './page.module.scss';
import logoKyue from '@/assets/images/logo-kyue-small.png';

const Page = () => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  const { data: session, status } = useSession();
  useEffect(() => {
    if (status === 'authenticated') setIsLoggedIn(true);
    // else router.replace('/signin')
  }, [session, status]);

  return (
    <InnerLayout isAdmin={true} isLoggedIn={isLoggedIn} hideFooter={true}>
      <section className={styles.main}>
        <Container className={styles.mainContainer}>
          <Image src={logoKyue} priority={true} placeholder='empty' alt='Kyue Logo' width={150} height={60} />
          <h1 className={styles.comingSoonTitle}>Coming Soon</h1>
          <p className={styles.comingSoonText}>We are working on something awesome! Stay tuned for updates.</p>
          <Button href='/' variant='dark'>
            Back to homepage
          </Button>
        </Container>
      </section>
    </InnerLayout>
  );
};

export default Page;
