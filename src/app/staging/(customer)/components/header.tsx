'use client';
import React from 'react';
import { Button, Container, Row, Col } from 'react-bootstrap';
import Image from 'next/image';
import Link from 'next/link';

import styles from './header.module.scss';
import logoKyue from '@/assets/images/logo-kyue-small.png';
import IconDate from '@/assets/images/icons/icon-date.svg';
import IconSaved from '@/assets/images/icons/icon-saved.svg';
import IconMessage from '@/assets/images/icons/icon-message.svg';
import IconAccount from '@/assets/images/icons/icon-account.svg';

interface HeaderProps {
  isAdmin?: boolean;
  isLoggedIn?: boolean;
}

const Header = ({ isAdmin, isLoggedIn }: HeaderProps) => {
  return (
    <header className={`${styles.header} ${isAdmin && styles.headerAdmin}`}>
      <Container className={styles.headerContainer}>
        <Row className={styles.headerRow}>
          <Col xs={6} className={styles.headerImageCol}>
            <Link href='/staging' className={styles.headerImageWrapper}>
              <Image src={logoKyue} priority={true} placeholder='empty' alt='Kyue Logo' width={110.67} height={48} />
            </Link>
            <span className={styles.divider}></span>
            <Button href='/staging/provider' variant='outline-warning' className={`${styles.btnListBusiness} ${styles.buttonWarning}`}>
              List Your Business
            </Button>
          </Col>
          {isLoggedIn ? (
            <>
              {/* ADMIN */}
              {isAdmin ? (
                <Col xs={6} className={styles.headerMenuCol}>
                  <div className={styles.headerMenuWrapper}>
                    <Link href='/staging/account/bookings' className={`${styles.headerMenuItem} ${styles.headerMenuItemAdmin}`}>
                      <IconDate className={`svgr-icon ${styles.socmedItemSrc} ${styles.IconDate}`} />
                      <span>My Bookings</span>
                    </Link>
                    <Link href='/staging/account/saved' className={`${styles.headerMenuItem} ${styles.headerMenuItemAdmin}`}>
                      <IconSaved className={`svgr-icon ${styles.socmedItemSrc} ${styles.IconSaved}`} />
                      <span>Saved</span>
                    </Link>
                    <Link href='/staging/account/messages' className={`${styles.headerMenuItem} ${styles.headerMenuItemAdmin}`}>
                      <IconMessage className={`svgr-icon ${styles.socmedItemSrc} ${styles.IconMessage}`} />
                      <span>Messages</span>
                    </Link>
                    <Link href='/staging/account' className={`${styles.headerMenuItem} ${styles.headerMenuItemAdmin}`}>
                      <IconAccount className={`svgr-icon ${styles.socmedItemSrc} ${styles.IconAccount}`} />
                      <span>Account</span>
                    </Link>
                  </div>
                </Col>
              ) : (
                <Col xs={6} className={styles.headerMenuCol}>
                  <div className={styles.headerMenuWrapper}>
                    <Link href='/staging/account/bookings' className={styles.headerMenuItem}>
                      <IconDate className={`svgr-icon ${styles.socmedItemSrc} ${styles.IconDate}`} />
                      <span>My Bookings</span>
                    </Link>
                    <Link href='/staging/account/saved' className={styles.headerMenuItem}>
                      <IconSaved className={`svgr-icon ${styles.socmedItemSrc} ${styles.IconSaved}`} />
                      <span>Saved</span>
                    </Link>
                    <Link href='/staging/account/messages' className={styles.headerMenuItem}>
                      <IconMessage className={`svgr-icon ${styles.socmedItemSrc} ${styles.IconMessage}`} />
                      <span>Messages</span>
                    </Link>
                    <Link href='/staging/account' className={styles.headerMenuItem}>
                      <IconAccount className={`svgr-icon ${styles.socmedItemSrc} ${styles.IconAccount}`} />
                      <span>Account</span>
                    </Link>
                  </div>
                </Col>
              )}
            </>
          ) : (
            <Col xs={6} className={styles.headerButtonCol}>
              <div className={styles.headerButtonWrapper}>
                {isAdmin ? (
                  <>
                    <Button href='/staging/signin' variant='link' className={styles.buttonLink}>
                      Sign In
                    </Button>
                    <Button href='/staging/signup' variant='dark' className={styles.buttonDark}>
                      Sign Up
                    </Button>
                  </>
                ) : (
                  <>
                    <Button href='/staging/signin' variant='link' className={styles.buttonLink}>
                      Login
                    </Button>
                    <Button href='/staging/signup' variant='dark' className={styles.buttonDark}>
                      Create Account
                    </Button>
                  </>
                )}
              </div>
            </Col>
          )}
        </Row>
      </Container>
    </header>
  );
};

export default Header;
