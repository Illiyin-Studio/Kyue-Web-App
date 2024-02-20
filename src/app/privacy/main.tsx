'use client'
import React, {useState, useEffect} from 'react'
import TermlyScriptWrapper from '../components/termly'
import InnerLayout from '@/app/(customer)/components/layout';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { callAPI } from '@/lib/axiosHelper';
import styles from './page.module.scss';
import '@/assets/outfit/stylesheet.css';  // Import the external stylesheet

const Page = () => {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const { data: session, status } = useSession();
  useEffect(() => {
    if (status === 'authenticated') setIsLoggedIn(true);
  }, [session]);
  return (
    <InnerLayout isAdmin={false} isLoggedIn={isLoggedIn}>
      <div className={`container ${styles.container}`}>
        <TermlyScriptWrapper dataId={"2bf46aab-1921-42cc-9003-72e0ca89e911"} />
      </div>
    </InnerLayout>
  )
}

export default Page
