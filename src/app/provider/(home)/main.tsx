'use client'

import React, { useState, useEffect, useRef } from "react"
import { Button, Container, Row, Col, Tab, Tabs, Nav, Badge, Accordion  } from 'react-bootstrap'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'

import styles from './page.module.scss'
import logoKyueFooter from '@/assets/images/logo-kyue-title.png'
import logoKyue from '@/assets/images/logo-kyue-small.png'
import BrowserIllustration from '@/assets/images/illustration/Browser.png'
import BrowserSearchMapsIllustration from '@/assets/images/illustration/BrowserSearchMaps.png'
import IconCheck from '@/assets/images/icons/IconCheckCircle.svg'
import IconDate from '@/assets/images/icons/IconDateBlank.svg'
import IconRows from '@/assets/images/icons/IconRows.svg'
import IconChartBar from '@/assets/images/icons/ChartBar.svg'
import IconWallet from '@/assets/images/icons/IconWalletOutline.svg'
import IllustrationServiceProviderFeaturesOne from '@/assets/images/illustration/service-provider-illustration-features--1.png'
import IllustrationServiceProviderFeaturesTwo from '@/assets/images/illustration/service-provider-illustration-features--2.png'
import IllustrationServiceProviderFeaturesThree from '@/assets/images/illustration/service-provider-illustration-features--3.png'
import IllustrationServiceProviderFeaturesFour from '@/assets/images/illustration/service-provider-illustration-features--4.png'
import IconHaircut from '@/assets/images/icons/IconHaircut.svg'
import IconNails from '@/assets/images/icons/IconNails.svg'
import IconWaxing from '@/assets/images/icons/IconWaxing.svg'
import IconBeauty from '@/assets/images/icons/IconBeauty.svg'
import IconBarbershop from '@/assets/images/icons/IconBarbershop.svg'
import IconEyebrows from '@/assets/images/icons/IconEyebrows.svg'
import IconMassage from '@/assets/images/icons/IconMassage.svg'
import IconPersonalTrainer from '@/assets/images/icons/IconPersonalTrainer.svg'
import IconAesthetics from '@/assets/images/icons/IconAesthetics.svg'
import IconSpa from '@/assets/images/icons/IconSpa.svg'
import IconTherapy from '@/assets/images/icons/IconTherapy.svg'
import IconTanning from '@/assets/images/icons/IconTanning.svg'
import IconPlus from '@/assets/images/icons/IconPlus.svg'
import IconMinus from '@/assets/images/icons/IconMinus.svg'
import IconHighlight from '@/assets/images/icons/IconHighlight.svg'
import IconCaretLeft from '@/assets/images/icons/IconCaretLeft.svg'
import IconCaretRight from '@/assets/images/icons/IconCaretRight.svg'
import IconArrowCta from '@/assets/images/icons/IconArrowCta.svg'
import IconArrowHeroServiceProvider from '@/assets/images/icons/IconArrowHeroServiceProvider.svg'
import SocmedFB from '@/assets/images/icons/icon-fb.svg'
import SocmedIG from '@/assets/images/icons/icon-ig.svg'
import SocmedLinkedin from '@/assets/images/icons/icon-linkedin.svg'
import SocmedTwitter from '@/assets/images/icons/icon-twitter.svg'
import IconList from '@/assets/images/icons/icon-list.svg'
import XMark from '@/assets/images/icons/XMark.svg'
import IconWalletOutline from '@/assets/images/icons/IconWalletOutline.svg';
import IconDateBlank from '@/assets/images/icons/IconDateBlank.svg';
import IconActivity from '@/assets/images/icons/IconActivity.svg';
import IconScissors from '@/assets/images/icons/IconScissors.svg';
import IllustrationPaymentOne from '@/assets/images/illustration/IllustrationPayment--1.png'
import IllustrationPaymentTwo from '@/assets/images/illustration/IllustrationPayment--2.png'
import IllustrationCta from '@/assets/images/illustration/IllustrationCta.png'
import PatternHeroServiceProviderLeft from '@/assets/images/pattern/patternHeroServiceProviderLeft.png'
import PatternHeroServiceProviderRight from '@/assets/images/pattern/patternHeroServiceProviderRight.png'
import { Session } from "next-auth"
import { callAPI } from "@/lib/axiosHelper"
import useFetch from "@/hooks/useFetch"

interface Props {
  session?: Session
}
const Page = ({ session }: Props) => {
  console.log('session', session)
  const [isMobileWrapperOpen, setMobileWrapperOpen] = useState(false);

  const handleToggleMobileWrapper = (event : any) => {
    event.preventDefault();
    setMobileWrapperOpen(!isMobileWrapperOpen);
  };

  useEffect(() => {
    const handleWindowResize = () => {
      const currentWidth = window.innerWidth;

      // Take action based on the width difference
      if (currentWidth > 991.98) {
        setMobileWrapperOpen(false); // Close mobile wrapper when width is reduced
      }
    };

    // Add event listener for window resize
    window.addEventListener('resize', handleWindowResize);

    // Remove the event listener when the component unmounts
    return () => {
      window.removeEventListener('resize', handleWindowResize);
    };
  }, []); // Empty dependency array ensures that the effect runs only once on mount


  //Active NavTab
  const [activeTab, setActiveTab] = useState('manage_bookings');
  const handleTabChange = (eventKey: any) => {
    setActiveTab(eventKey);
  };

  const handlePrevTab = () => {
    // Get the index of the current active tab
    const currentIndex = tabs.findIndex((tab) => tab.eventKey === activeTab);

    // If not the first tab, set the previous tab as active
    if (currentIndex > 0) {
      const prevTab = tabs[currentIndex - 1];
      setActiveTab(prevTab.eventKey);
    }
  };

  const handleNextTab = () => {
    // Get the index of the current active tab
    const currentIndex = tabs.findIndex((tab) => tab.eventKey === activeTab);

    // If not the last tab, set the next tab as active
    if (currentIndex < tabs.length - 1) {
      const nextTab = tabs[currentIndex + 1];
      setActiveTab(nextTab.eventKey);
    }
  };  

  const tabs = [
    { eventKey: 'manage_bookings', label: 'Manage Bookings', icon: <IconDate className={`svgr-icon ${styles.IconDate} ${styles.featuresMobileHeaderIcon}`} /> },
    { eventKey: 'organize_services', label: 'Organize Services', icon: <IconRows className={`svgr-icon ${styles.IconRows} ${styles.featuresMobileHeaderIcon}`} /> },
    { eventKey: 'business_analytics', label: 'Business Analytics', icon: <IconChartBar className={`svgr-icon ${styles.IconChartBar} ${styles.featuresMobileHeaderIcon}`} /> },
    { eventKey: 'receive_payments', label: 'Receive Payments', icon: <IconWallet className={`svgr-icon ${styles.IconWallet} ${styles.featuresMobileHeaderIcon}`} /> },
  ];

  const [accordionIconToggle, setAccordionIconToggle] = useState<{
    '0': boolean;
    '1': boolean;
    '2': boolean;
  }>({
    '0': true,
    '1': true,
    '2': true,
  });
  
  const handleToggle = (eventKey: '0' | '1' | '2') => {
    setAccordionIconToggle((prevToggle) => ({
      ...prevToggle,
      [eventKey]: !prevToggle[eventKey],
    }));
  };

  return (
    <>
    <header className={`${styles.header}`}>
      <Container className={styles.headerContainer}>
        <Row className={styles.headerRow}>
          <Col xs={10} md={10} lg={6} className={styles.headerImageCol}>
            <Link href="/provider" className={styles.headerImageWrapper}>
              <Image src={logoKyue} priority={true} placeholder='empty' alt='Kyue Logo' width={110.67} height={48} />
            </Link>
            <span className={styles.divider}></span>
            <span className={styles.headerLabel}>SERVICE PROVIDER</span>
          </Col>
          <Col xs={2} md={2} lg={6} className={styles.headerButtonCol}>
            <div className={`${styles.headerButtonWrapper} ${session ? styles.headerButtonWrapperLogin : null}`}>
              {session ? (
                <>
                <Button variant="link" href='/provider/dashboard' className={`${styles.buttonLink} ${styles.buttonLinkLogin}`}>
                  <IconActivity className={`svgr-icon ${styles.buttonLinkSrc} ${styles.IconActivity}`} />
                  <span>Dashboard</span>
                </Button>
                <Button variant="link" href='/provider/booking-activity' className={`${styles.buttonLink} ${styles.buttonLinkLogin}`}>
                  <IconDateBlank className={`svgr-icon ${styles.buttonLinkSrc} ${styles.IconDateBlank}`} />
                  <span>Booking Activity</span>
                </Button>
                <Button variant="link" href='/provider/wallet' className={`${styles.buttonLink} ${styles.buttonLinkLogin}`}>
                  <IconWalletOutline className={`svgr-icon ${styles.buttonLinkSrc} ${styles.IconWalletOutline}`} />
                  <span>Wallet</span>
                </Button>
                <Button variant="link" href='/provider/services' className={`${styles.buttonLink} ${styles.buttonLinkLogin}`}>
                  <IconScissors className={`svgr-icon ${styles.buttonLinkSrc} ${styles.IconScissors}`} />
                  <span>Services</span>
                </Button>
                </>
              ) : (
                <>
                <Button href="/provider/signin" variant="link" className={styles.buttonLink}>Login</Button>
                <Button href="/provider/signup" variant="outline-dark" className={styles.buttonDark}>Create Account</Button>
                </>
              )}
            </div>
            <div className={styles.headerButtonMobile}>
              <a href="#" className={styles.headerButtonMobileLink} onClick={handleToggleMobileWrapper}>
                <IconList className={`svgr-icon ${styles.headerButtonMobileLinkSrc} ${styles.IconList}`} />
              </a>
            </div>
          </Col>
        </Row>
      </Container>
    </header>
    <div className={`${styles.headerMobileWrapper} ${isMobileWrapperOpen ? styles.active : ""}`} >
      <a href="#" className={styles.headerMobileWrapperClose} onClick={handleToggleMobileWrapper}>
        <XMark className={`svgr-icon ${styles.headerMobileWrapperCloseSrc} ${styles.XMark}`} />
      </a>
      <div className={`${styles.headerMobileContent} ${styles.headerMobileContentLogin}`}>
        {session ? (
          <>
          <Button variant="link" href='/provider/dashboard' className={`${styles.buttonLink} ${styles.buttonLinkLogin}`}>
            <IconActivity className={`svgr-icon ${styles.buttonLinkSrc} ${styles.IconActivity}`} />
            <span>Dashboard</span>
          </Button>
          <Button variant="link" href='/provider/booking-activity' className={`${styles.buttonLink} ${styles.buttonLinkLogin}`}>
            <IconDateBlank className={`svgr-icon ${styles.buttonLinkSrc} ${styles.IconDateBlank}`} />
            <span>Booking Activity</span>
          </Button>
          <Button variant="link" href='/provider/wallet' className={`${styles.buttonLink} ${styles.buttonLinkLogin}`}>
            <IconWalletOutline className={`svgr-icon ${styles.buttonLinkSrc} ${styles.IconWalletOutline}`} />
            <span>Wallet</span>
          </Button>
          <Button variant="link" href='/provider/services' className={`${styles.buttonLink} ${styles.buttonLinkLogin}`}>
            <IconScissors className={`svgr-icon ${styles.buttonLinkSrc} ${styles.IconScissors}`} />
            <span>Services</span>
          </Button>
          </>
        ) : (
          <>
          <Button href="/provider/signin" variant="outline-dark" className={styles.buttonUnAuth}>Login</Button>
          <Button href="/provider/signup" variant="outline-dark" className={styles.buttonUnAuth}>Create Account</Button>
          </>
        )}
      </div>
    </div>
    <section className={styles.hero}>
      <Container className={styles.heroContainer}>
        <Image src={PatternHeroServiceProviderLeft} className={styles.heroPatternLeft} priority={true} placeholder='empty' alt='Kyue Logo' width={425.11} height={420.17} />
        <Image src={PatternHeroServiceProviderRight} className={styles.heroPatternRight} priority={true} placeholder='empty' alt='Kyue Logo' width={420} height={415.12} />
        <Row className={styles.heroRow}>
          <Col xs={12} className={styles.heroCol}>
            <div className={styles.heroWrapper}>
              <div className={styles.heroContent}>
                <p className={styles.heroSubtitle}>FOR BEAUTY, WELLNESS & FITNESS</p>
                <h1 className={styles.heroTitle}>Free <span>Booking</span> Software</h1>
              </div>
              <div className={styles.heroGroups}>
                <div className={styles.heroItem}>
                  <IconCheck className={`svgr-icon ${styles.IconCheck}`} />
                  <p>UK Based Support</p>
                </div>
                <div className={styles.heroItem}>
                  <IconCheck className={`svgr-icon ${styles.IconCheck}`} />
                  <p>24/7 Online Bookings</p>
                </div>
                <div className={styles.heroItem}>
                  <IconCheck className={`svgr-icon ${styles.IconCheck}`} />
                  <p>No Card Details Required</p>
                </div>
                <div className={styles.heroItem}>
                  <IconCheck className={`svgr-icon ${styles.IconCheck}`} />
                  <p>No Installation Necessary</p>
                </div>
              </div>
              <Button href="/provider/signup" variant="dark" className={styles.heroButton}>Get Started</Button>
            </div>
            <div className={styles.heroIllustration}>
              <IconArrowHeroServiceProvider className={`svgr-icon ${styles.heroIllustrationIcon} ${styles.IconArrowHeroServiceProvider}`} />
              <Image className={styles.heroIllustrationSrc} src={BrowserIllustration} priority={true} placeholder='empty' alt='Hero Illustration' width={1000} height={612.5} />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
    <section className={styles.features}>
      <Container className={styles.featuresContainer}>
        <Row className={styles.featuresRow}>
          <Col xs={12} className={styles.featuresCol}>
            <div className={styles.featuresMobileHeader}>
              <div className={styles.featuresMobileHeaderLeft}>
                {tabs.map((tab) => (
                  <React.Fragment key={tab.eventKey}>
                    {activeTab === tab.eventKey && (
                      <>
                        {tab.icon}
                        {tab.label}
                      </>
                    )}
                  </React.Fragment>
                ))}              
              </div>
              <div className={styles.featuresMobileHeaderRight}>
                <button className={`${styles.featuresMobileNavButton} ${styles.featuresMobileNavButtonLeft}  ${activeTab === tabs[0].eventKey ? styles.disabled : ""}`} onClick={handlePrevTab}>
                  <IconCaretLeft className={`svgr-icon ${styles.featuresMobileNavButtonIcon} ${styles.IconCaretLeft}`} />
                </button>
                <button className={`${styles.featuresMobileNavButton} ${styles.featuresMobileNavButtonRight} ${activeTab === tabs[tabs.length - 1].eventKey ? styles.disabled : ""}`} onClick={handleNextTab}>
                  <IconCaretRight className={`svgr-icon ${styles.featuresMobileNavButtonIcon} ${styles.IconCaretRight}`} />
                </button>
              </div>              
            </div>
            <Tab.Container id="features" defaultActiveKey={activeTab} onSelect={handleTabChange}>
              <Nav variant="pills" className={`${styles.featuresNavHeader} ${"flex-column"}`}>
                <Nav.Item className={`${styles.featuresNavHeaderItem} ${activeTab === "manage_bookings" ? styles.active : ""}`}>
                  <Nav.Link eventKey="manage_bookings" className={`${styles.featuresNavHeaderItemLink}`}>
                    <IconDate className={`svgr-icon ${styles.IconDate} ${styles.featuresNavHeaderItemLinkIcon}`} />
                    Manage Bookings 
                  </Nav.Link>
                </Nav.Item>
                <Nav.Item className={`${styles.featuresNavHeaderItem} ${activeTab === "organize_services" ? styles.active : ""}`}>
                  <Nav.Link eventKey="organize_services" className={`${styles.featuresNavHeaderItemLink}`}>
                    <IconRows className={`svgr-icon ${styles.IconRows} ${styles.featuresNavHeaderItemLinkIcon}`} />
                    Organize Services 
                  </Nav.Link>
                </Nav.Item>
                <Nav.Item className={`${styles.featuresNavHeaderItem} ${activeTab === "business_analytics" ? styles.active : ""}`}>
                  <Nav.Link eventKey="business_analytics" className={`${styles.featuresNavHeaderItemLink}`}>
                    <IconChartBar className={`svgr-icon ${styles.IconChartBar} ${styles.featuresNavHeaderItemLinkIcon}`} />
                    Business Analytics 
                  </Nav.Link>
                </Nav.Item>
                <Nav.Item className={`${styles.featuresNavHeaderItem} ${activeTab === "receive_payments" ? styles.active : ""}`}>
                  <Nav.Link eventKey="receive_payments" className={`${styles.featuresNavHeaderItemLink}`}>
                    <IconWallet className={`svgr-icon ${styles.IconWallet} ${styles.featuresNavHeaderItemLinkIcon}`} />
                    Receive Payments
                  </Nav.Link>
                </Nav.Item>
              </Nav>
              <Tab.Content className={styles.featuresContent}>
                <Tab.Pane className={`${styles.featuresPane} ${activeTab === "manage_bookings" ? styles.active : ""}`} eventKey="manage_bookings">
                  <Image className={styles.featuresIllustrationSrc} src={IllustrationServiceProviderFeaturesOne} priority={false} placeholder='empty' alt='' width={564} height={532} />
                  <div className={styles.featuresPaneContent}>
                    <h2 className={styles.featuresPaneContentTitle}>Manage all your bookings in one place.</h2>
                    <p className={styles.featuresPaneContentSubitle}>With the option to view and manage your staffs bookings too!</p>
                  </div>
                </Tab.Pane>
                <Tab.Pane className={`${styles.featuresPane} ${activeTab === "organize_services" ? styles.active : ""}`} eventKey="organize_services">
                  <Image className={styles.featuresIllustrationSrc} src={IllustrationServiceProviderFeaturesTwo} priority={false} placeholder='empty' alt='' width={564} height={532} />
                  <div className={styles.featuresPaneContent}>
                    <h2 className={styles.featuresPaneContentTitle}>Organise all of your services easily.</h2>
                    <p className={styles.featuresPaneContentSubitle}>Make adjustments to your services anytime and allow your customers to make bookings 24/7.</p>
                  </div>                  
                </Tab.Pane>
                <Tab.Pane className={`${styles.featuresPane} ${activeTab === "business_analytics" ? styles.active : ""}`} eventKey="business_analytics">
                  <Image className={styles.featuresIllustrationSrc} src={IllustrationServiceProviderFeaturesThree} priority={false} placeholder='empty' alt='' width={564} height={532} />
                  <div className={styles.featuresPaneContent}>
                    <h2 className={styles.featuresPaneContentTitle}>Get up to date analytic on your business.</h2>
                    <p className={styles.featuresPaneContentSubitle}>See upcoming bookings, cashflow summaries + more...</p>
                  </div>                  
                </Tab.Pane>
                <Tab.Pane className={`${styles.featuresPane} ${activeTab === "receive_payments" ? styles.active : ""}`} eventKey="receive_payments">
                  <Image className={styles.featuresIllustrationSrc} src={IllustrationServiceProviderFeaturesFour} priority={false} placeholder='empty' alt='' width={564} height={532} />
                  <div className={styles.featuresPaneContent}>
                    <h2 className={styles.featuresPaneContentTitle}>Easily withdraw your balance income</h2>
                    <p className={styles.featuresPaneContentSubitle}>See upcoming bookings, cashflow summaries + more...</p>
                  </div>          
                </Tab.Pane>
              </Tab.Content>
            </Tab.Container>
          </Col>
        </Row>
      </Container>
    </section>
    <section className={styles.services}>
      <Container className={styles.servicesContainer}>
        <Row className={styles.servicesRow}>
          <Col xs={12} className={styles.servicesCol}>
            <div className={styles.servicesHeader}>
              <h2 className={styles.servicesHeaderTitle}>The complete booking solution</h2>
              <p className={styles.servicesHeaderSubitle}>Pick a business type to get started for free</p>
            </div>
            <div className={styles.servicesGroups}>
              <a href="#" className={styles.servicesItem}>
                <IconHaircut className={`svgr-icon ${styles.servicesItemIcon} ${styles.IconHaircut}`} />
                <p className={styles.servicesName}>Hair Salon</p>
              </a>
              <a href="#" className={styles.servicesItem}>
                <IconNails className={`svgr-icon ${styles.servicesItemIcon} ${styles.IconNails}`} />
                <p className={styles.servicesName}>Nails Salon</p>
              </a>
              <a href="#" className={styles.servicesItem}>
                <IconWaxing className={`svgr-icon ${styles.servicesItemIcon} ${styles.IconWaxing}`} />
                <p className={styles.servicesName}>Waxing Salon</p>
              </a>
              <a href="#" className={styles.servicesItem}>
                <IconBeauty className={`svgr-icon ${styles.servicesItemIcon} ${styles.IconBeauty}`} />
                <p className={styles.servicesName}>Beauty Salon</p>
              </a>
              <a href="#" className={styles.servicesItem}>
                <IconBarbershop className={`svgr-icon ${styles.servicesItemIcon} ${styles.IconBarbershop}`} />
                <p className={styles.servicesName}>Barbershop</p>
              </a>
              <a href="#" className={styles.servicesItem}>
                <IconEyebrows className={`svgr-icon ${styles.servicesItemIcon} ${styles.IconEyebrows}`} />
                <p className={styles.servicesName}>Eyebrows & Lashes</p>
              </a>
              <a href="#" className={styles.servicesItem}>
                <IconMassage className={`svgr-icon ${styles.servicesItemIcon} ${styles.IconMassage}`} />
                <p className={styles.servicesName}>Massage</p>
              </a>
              <a href="#" className={styles.servicesItem}>
                <IconPersonalTrainer className={`svgr-icon ${styles.servicesItemIcon} ${styles.IconPersonalTrainer}`} />
                <p className={styles.servicesName}>Personal Trainer</p>
              </a>
              <a href="#" className={styles.servicesItem}>
                <IconAesthetics className={`svgr-icon ${styles.servicesItemIcon} ${styles.IconAesthetics}`} />
                <p className={styles.servicesName}>Aesthetics</p>
              </a>
              <a href="#" className={styles.servicesItem}>
                <IconSpa className={`svgr-icon ${styles.servicesItemIcon} ${styles.IconSpa}`} />
                <p className={styles.servicesName}>Spa</p>
              </a>
              <a href="#" className={styles.servicesItem}>
                <IconTherapy className={`svgr-icon ${styles.servicesItemIcon} ${styles.IconTherapy}`} />
                <p className={styles.servicesName}>Therapy</p>
              </a>
              <a href="#" className={styles.servicesItem}>
                <IconTanning className={`svgr-icon ${styles.servicesItemIcon} ${styles.IconTanning}`} />
                <p className={styles.servicesName}>Tanning Studio</p>
              </a>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
    <section className={styles.marketplace}>      
      <div className={styles.marketplaceIllustration}>
        <Image className={styles.marketplaceIllustrationSrc} src={BrowserSearchMapsIllustration} priority={true} placeholder='empty' alt='Hero Illustration' width={705} height={432} />
      </div>
      <Container className={styles.marketplaceContainer}>
        <Row className={styles.marketplaceRow}>
          <Col xs={12} className={styles.marketplaceCol}>
            <div className={styles.marketplaceContent}>
              <p className={styles.marketplaceContentTitle}>MARKETPLACE</p>
              <h2 className={styles.marketplaceContentSubtitle}>Expand Your Reach 
& Find New Clients</h2>
              <p className={styles.marketplaceContentDesc}>List your business on our marketplace to attract new customers.</p>     
              <div className={styles.marketplaceContentGroups}>           
                <div className={styles.marketplaceContentItem}>
                  <IconCheck className={`svgr-icon ${styles.IconCheck}`} />
                  <p>You keep 100% of the profits</p>
                </div>                
                <div className={styles.marketplaceContentItem}>
                  <IconCheck className={`svgr-icon ${styles.IconCheck}`} />
                  <p>Get booked while you sleep</p>
                </div>                
                <div className={styles.marketplaceContentItem}>
                  <IconCheck className={`svgr-icon ${styles.IconCheck}`} />
                  <p>Build trust with verified customer reviews</p>
                </div>                
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
    <section className={styles.payments}>
      <Container className={styles.paymentsContainer}>
        <Row className={styles.paymentsRow}>
          <Col xs={12} className={styles.paymentsCol}>
            <div className={styles.paymentsHeader}>
              <h2 className={styles.paymentsHeaderTitle}>
                Optional paid features
              </h2>
            </div>
            <div className={styles.paymentsGroup}>
              <div className={styles.paymentsCard}>
                <Image className={styles.paymentsCardImage} src={IllustrationPaymentOne} priority={true} placeholder='empty' alt='' width={401} height={256} />
                <div className={styles.paymentsCardContent}>
                  <p className={styles.paymentsCardTitle}>Payment processing</p>
                  <p className={styles.paymentsCardSubtitle}>Low credit card processing with no hidden fees</p>
                </div>
                <div className={styles.paymentsCardDetail}>
                  <p className={styles.paymentsCardDetailName}>1.5% + 50p</p>
                  <p className={styles.paymentsCardDetailDesc}>One fee per transaction, online and in-store</p>
                </div>
              </div>
              <div className={styles.paymentsCard}>
                <Image className={styles.paymentsCardImage} src={IllustrationPaymentTwo} priority={true} placeholder='empty' alt='' width={401} height={256} />
                <div className={styles.paymentsCardContent}>
                  <p className={styles.paymentsCardTitle}>Blast marketing</p>
                  <p className={styles.paymentsCardSubtitle}>Send promotional texts and emails to clients</p>
                </div>
                <div className={styles.paymentsCardDetail}>
                  <p className={styles.paymentsCardDetailName}>£0.05 <span>/text</span> +  £0.02 <span>/email</span></p>
                  <p className={styles.paymentsCardDetailDesc}>Calculated based on the number of text messages or emails you choose to send</p>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
    <section className={styles.faq}>
      <Container className={styles.faqContainer}>
        <Row className={styles.faqRow}>
          <Col xs={12} className={styles.faqCol}>
            <div className={styles.faqHeader}>
              <h2 className={styles.faqHeaderTitle}>Frequently Asked Questions</h2>
            </div>
            <Accordion className={styles.faqAccordion} defaultActiveKey={['0','1','2']} alwaysOpen>
              <Accordion.Item className={styles.faqAccordionItem} eventKey="0">
                <Accordion.Header className={styles.faqAccordionItemHeader} onClick={() => handleToggle('0')}>Is Kyue  FREE to use?                
                {accordionIconToggle['0'] ? (
                  <IconMinus className={`svgr-icon ${styles.faqAccordionItemHeaderIcon} ${styles.IconMinus}`} />
                ) : (
                  <IconPlus className={`svgr-icon ${styles.faqAccordionItemHeaderIcon} ${styles.IconPlus}`} />
                )}
                </Accordion.Header>
                <Accordion.Body className={styles.faqAccordionItemBody}>
                Yes, the majority of features we offer are completely FREE to use. Additionally, we do have a few <span>optional paid features</span> you can also use too.
                </Accordion.Body>
              </Accordion.Item>
              <Accordion.Item className={styles.faqAccordionItem} eventKey="1" onClick={() => handleToggle('1')}>
                <Accordion.Header className={styles.faqAccordionItemHeader}>Are you an app?                           
                {accordionIconToggle['1'] ? (
                  <IconMinus className={`svgr-icon ${styles.faqAccordionItemHeaderIcon} ${styles.IconMinus}`} />
                ) : (
                  <IconPlus className={`svgr-icon ${styles.faqAccordionItemHeaderIcon} ${styles.IconPlus}`} />
                )}
                </Accordion.Header>
                <Accordion.Body className={styles.faqAccordionItemBody}>
                We are a cloud-based system; you can access your account and platform from anywhere. There is no need to download an app. Simply go to <a href="https://partners.kyue.app" className={styles.faqAccordionDetailLink}>partners.kyue.app</a> and enter your login credentials.
                </Accordion.Body>
              </Accordion.Item>
              <Accordion.Item className={styles.faqAccordionItem} eventKey="2" onClick={() => handleToggle('2')}>
                <Accordion.Header className={styles.faqAccordionItemHeader}>Can I move my data from my old                       
                {accordionIconToggle['2'] ? (
                  <IconMinus className={`svgr-icon ${styles.faqAccordionItemHeaderIcon} ${styles.IconMinus}`} />
                ) : (
                  <IconPlus className={`svgr-icon ${styles.faqAccordionItemHeaderIcon} ${styles.IconPlus}`} />
                )}
                </Accordion.Header>
                <Accordion.Body className={styles.faqAccordionItemBody}>
                  Yes and no. We can help you transfer important data from your old system to your new Kyue platform. Currently, we can transfer your client list and set up your platform for you for an easy and quick start.
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>
          </Col>
        </Row>
      </Container>
    </section>
    <section className={styles.cta}>
      <Container className={styles.ctaContainer}>
        <Row className={styles.ctaRow}>
          <Col xs={12} className={styles.ctaCol}>
            <div className={styles.ctaBox}>
              <div className={styles.ctaContent}>
                <IconHighlight className={`svgr-icon ${styles.ctaContentIcon} ${styles.IconHighlight}`} />
                <h2 className={styles.ctaTitle}>Everything your business needs, all in one place.</h2>
                <Button href="/provider/signup" variant="dark" className={styles.ctaButton}>Get Started</Button>
                <IconArrowCta className={`svgr-icon ${styles.ctaContentIcon} ${styles.IconArrowCta}`} />
              </div>     
              <Image className={styles.ctaIllustrationSrc} src={IllustrationCta} priority={false} placeholder='empty' alt='' width={626} height={367} />         
            </div>
          </Col>
        </Row>
      </Container>
    </section>
    <section className={styles.footer}>
      <Container className={styles.footerContainer}>
        <Row className={styles.footerRow}>
          <Col xs={12} className={styles.footerCol}>
            <div className={styles.footerContent}>
              <div className={styles.footerContentMain}>
                <Image src={logoKyue} priority={false} placeholder='empty' alt='Kyue' width={166} height={72}/>
                <p className={styles.footerContentDesc}>Making your booking easy</p>
              </div>
              <div className={styles.footerSocialMedia}>
                <Link href="#" className={styles.socmedItem}>
                  <SocmedFB className={`svgr-icon ${styles.socmedItemSrc} ${styles.SocmedFB}`} />    
                </Link>
                <Link href="#" className={styles.socmedItem}>
                  <SocmedLinkedin className={`svgr-icon ${styles.socmedItemSrc} ${styles.SocmedLinkedin}`} />        
                </Link>
                <Link href="#" className={styles.socmedItem}>
                  <SocmedIG className={`svgr-icon ${styles.socmedItemSrc} ${styles.SocmedIG}`} />          
                </Link>
                <Link href="#" className={styles.socmedItem}>
                  <SocmedTwitter className={`svgr-icon ${styles.socmedItemSrc} ${styles.SocmedTwitter}`} />            
                </Link>
              </div>
            </div>
            <div className={styles.footerBottom}>
              <p>© 2024 Kyue. All Rights Reserved</p>
              <div className={styles.footerBottomLink}>
                <Link href={"#"}>Privacy Policy</Link>
                <Link href={"#"}>Terms of Service</Link>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
    </>
  )
}

export default Page