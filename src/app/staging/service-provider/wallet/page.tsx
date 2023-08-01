'use client'

import React, { useState, useEffect, useRef } from "react"
import InnerLayout from '../../components/layout'
import { Button, Container, Row, Col, Tab, Tabs, Nav, Modal } from 'react-bootstrap'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'
import Dropdown from 'react-bootstrap/Dropdown';
import DropdownButton from 'react-bootstrap/DropdownButton';

// Chart Js
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export const options = {
  responsive: true,
  locale: 'en',
  scales: {
    x: {
      ticks: {
        fontFamily: "Outfit",
        color: '#959EAE',
      },
      grid: { display: false }
    },
    y: {
      ticks: {
        fontFamily: "Outfit",
        color: '#959EAE',
        stepSize: 200,
        maxTicksLimit: 6,
        callback: function (value: any, index: any, values: any) {
          return '€' + value;
        }
      },
      beginAtZero: true,
    }
  },

  plugins: {
    legend: {
      display: false,
      position: 'bottom' as const,
    },
    title: {
      display: false,
      text: 'Chart.js Line Chart',
    },
    customCanvasBackgroundColor: {
      color: 'lightGreen',
    }
  },
};

const labels = ['1 Apr', '2 Apr', '3 Apr', '4 Apr', '5 Apr', '6 Apr', '7 Apr'];

export const data = {
  labels,
  datasets: [
    {
      label: 'Apple Pay',
      data: [500, 600, 400, 550, 400, 650],
      borderColor: '#66C1EE',
      pointRadius: 0,
      borderWidth: 1.5,
    },
    {
      label: 'Google Pay',
      data: [600, 80, 400, 300, 100, 800],
      borderColor: '#6F7DF5',
      pointRadius: 0,
      borderWidth: 1.5,
    },
    {
      label: 'Credit Card',
      data: [600, 400, 400, 200, 100, 100],
      borderColor: '#FD964B',
      pointRadius: 0,
      borderWidth: 1.5,
    },
    {
      label: 'Cash',
      data: [50, 200, 150, 150, 800, 500],
      borderColor: '#2DC19D',
      pointRadius: 0,
      borderWidth: 1.5,
    },
  ],
};



//DatePicker
import { DateRange, DateRangeProps } from 'react-date-range';
import 'react-date-range/dist/styles.css'; // main style file
import 'react-date-range/dist/theme/default.css'; // theme css file

import styles from './page.module.scss'
import ProfilePicture from '@/assets/images/illustration/booking-staff-1.png'
import RecentTransactionPeople1 from '@/assets/images/illustration/service-provider-wallet-1.png'
import RecentTransactionPeople2 from '@/assets/images/illustration/service-provider-wallet-2.png'
import IconChat from '@/assets/images/icons/IconChat.svg'
import IconBell from '@/assets/images/icons/IconBell.svg'
import IconWallet from '@/assets/images/icons/IconWallet.svg'
import IconWalletOutline from '@/assets/images/icons/IconWalletOutline.svg'
import LogoKyue from '@/assets/images/icons/LogoKyue.svg'
import IconDateBlank from '@/assets/images/icons/IconDateBlank.svg'
import IconActivity from '@/assets/images/icons/IconActivity.svg'
import IconScissors from '@/assets/images/icons/IconScissors.svg'
import IconUsers from '@/assets/images/icons/IconUsers.svg'
import IconUsersThree from '@/assets/images/icons/IconUsersThree.svg'
import IconGear from '@/assets/images/icons/IconGear.svg'
import IconCreditCard from '@/assets/images/icons/icon-dollar-2.svg'
import IconXMark from '@/assets/images/icons/icon-x-mark.svg'
import ArrowUpRight from '@/assets/images/icons/ArrowUpRight.svg'


const Page = () => {
  //for datepick to choose month and year
  const [startDate, setStartDate] = useState(new Date());

  //function to calculate duration of service
  function calculateDuration(start: string, end: string): number {
    const [startHour, startMinute] = start.split('.').map(Number);
    const [endHour, endMinute] = end.split('.').map(Number);
    const startMinutes = startHour * 60 + startMinute;
    const endMinutes = endHour * 60 + endMinute;
    return endMinutes - startMinutes;
  }


  //for modal pop up Filter
  const [ModalFilter, setModalFilter] = useState(false);
  const handleModalFilterClose = () => setModalFilter(false);
  const handleModalFilterShow = () => setModalFilter(true);

  //for modal pop up Filter Services
  const [ModalFilterServices, setModalFilterServices] = useState(false);
  const handleModalFilterServicesClose = () => setModalFilterServices(false);
  const handleModalFilterServicesShow = () => setModalFilterServices(true);


  // CurentStep


  //for datepicker
  const [selectedDate, setSelectedDate] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: 'selection'
    }
  ]);

  const month = selectedDate[0].startDate.toLocaleString('default', { month: 'long' });
  const year = selectedDate[0].startDate.getFullYear();

  //Toggle View List And Date Table 
  const [showDateTable, setShowDateTable] = useState(true);
  const [viewListText, setViewListText] = useState('View as list');
  const toggleView = () => {
    setShowDateTable(!showDateTable);
    setViewListText(showDateTable ? 'View as date table' : 'View as list');
  };

  //scroll to hour now
  const [bookingNowTimeValue, setBookingNowTimeValue] = useState('');
  const hourRef = useRef(null);
  const now = new Date();
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();

  //use effect to scroll hour now
  useEffect(() => {
    const currentHourMinus1 = currentHour - 1;
    const currentHourElement = document.getElementById(`hour${currentHourMinus1}`);
    if (currentHourElement) {
      const wrapper = document.getElementById(`bookingDateTableView`);
      if (wrapper) {
        const targetScrollTop = currentHourElement.offsetTop - wrapper.offsetTop;
        const duration = 500; // milliseconds
        let start: number | null = null;
        const step = (timestamp: number) => {
          if (!start) start = timestamp;
          const progress = timestamp - start;
          const percent = Math.min(progress / duration, 1);
          wrapper.scrollTop = wrapper.scrollTop + (targetScrollTop - wrapper.scrollTop) * percent;
          if (progress < duration) {
            window.requestAnimationFrame(step);
          }
        };
        window.requestAnimationFrame(step);
      }
    }
    setBookingNowTimeValue(`${currentHour.toString().padStart(2, '0')}:${currentMinute.toString().padStart(2, '0')}`);
    console.log('currentHour ', bookingNowTimeValue);
  }, []);

  // // for update line hour now every minute
  useEffect(() => {
    const intervalId = setInterval(() => {
      const now = new Date();
      const currentHour = now.getHours();
      const currentMinute = now.getMinutes();
      setBookingNowTimeValue(`${currentHour.toString().padStart(2, '0')}:${currentMinute.toString().padStart(2, '0')}`);
    }, 60000); // update every minute

    return () => clearInterval(intervalId);
  }, []);


  // for checkbox inside modal
  // for the checkbox value of service
  const [filterServices, setFilterServices] = useState({
    HairCut: false,
    Waxing: false,
    Nails: false,
    Beauty: false,
    Barbershop: false,
    Eyebrows: false,
    Massage: false,
    Gym: false
  });

  // for the checkbox value of employee
  const [filterEmployee, setFilterEmployee] = useState({
    Anneth: false,
    Angelia: false,
    Amelia: false,
    Chyntia: false,
    Rebecca: false,
    JamieWelson: false,
    MandyPierce: false,
  });


  return (
    <InnerLayout hideHeader={true} hideFooter={true}>
      {/* Start of : Layout Service Provider */}
      <section className={styles.serviceProviderLayout}>
        {/* Start of : Sidebar Service Provider */}
        <div className={`${styles.sidebar} ${styles.sidebarServiceProvider}`}>
          <Link href="#" className={styles.sidebarLogo}>
            <LogoKyue className={`svgr-icon ${styles.sidebarLogoSrc} ${styles.LogoKyue}`} />
          </Link>
          <div className={styles.sidebarMenuGroups}>
            <Link href="/staging/service-provider/homepage" className={styles.sidebarMenuItem}>
              <IconDateBlank className={`svgr-icon ${styles.sidebarMenuItemSrc} ${styles.IconDateBlank}`} />
              <span className={styles.sidebarMenuItemLabel}>Booking</span>
            </Link>
            <Link href="#" className={styles.sidebarMenuItem}>
              <IconActivity className={`svgr-icon ${styles.sidebarMenuItemSrc} ${styles.IconActivity}`} />
              <span className={styles.sidebarMenuItemLabel}>Activity</span>
            </Link>
            <Link href="/staging/service-provider/wallet" className={`${styles.sidebarMenuItem} ${styles.active}`}>
              <IconWalletOutline className={`svgr-icon ${styles.sidebarMenuItemSrc} ${styles.IconWalletOutline}`} />
              <span className={styles.sidebarMenuItemLabel}>Wallet</span>
            </Link>
            <Link href="#" className={styles.sidebarMenuItem}>
              <IconScissors className={`svgr-icon ${styles.sidebarMenuItemSrc} ${styles.IconScissors}`} />
              <span className={styles.sidebarMenuItemLabel}>Services</span>
            </Link>
            <Link href="#" className={styles.sidebarMenuItem}>
              <IconUsersThree className={`svgr-icon ${styles.sidebarMenuItemSrc} ${styles.IconUsersThree}`} />
              <span className={styles.sidebarMenuItemLabel}>Groups</span>
            </Link>
            <Link href="#" className={styles.sidebarMenuItem}>
              <IconUsers className={`svgr-icon ${styles.sidebarMenuItemSrc} ${styles.IconUsers}`} />
              <span className={styles.sidebarMenuItemLabel}>Users</span>
            </Link>
          </div>
          <div className={styles.sidebarMenuFooter}>
            <Link href="#" className={`${styles.sidebarMenuItem}`}>
              <IconGear className={`svgr-icon ${styles.sidebarMenuItemSrc} ${styles.IconGear}`} />
              <span className={styles.sidebarMenuItemLabel}>Settings</span>
            </Link>
          </div>
        </div>
        {/* End of : Sidebar Service Provider */}
        {/* Start of : Header Service Provider */}
        <div className={`${styles.header} ${styles.headerServiceProvider}`}>
          <div className={styles.headerContainer}>
            <div className={styles.headerRow}>
              <div className={styles.headerLeft}>
                <h3 className={styles.headerTitle}>Wallet</h3>
              </div>
              <div className={styles.headerRight}>
                <div className={styles.headerRightGroup}>
                  <Link href="/#" className={`${styles.headerRightItem} ${styles.headerRightItemServiceProvider}`}>
                    <IconChat className={`svgr-icon ${styles.headerRightItemSrc} ${styles.IconChat}`} />
                    <span className={`${styles.notif} ${styles.chat}`}></span>
                  </Link>
                  <Link href="/#" className={`${styles.headerRightItem} ${styles.headerRightItemServiceProvider}`}>
                    <IconBell className={`svgr-icon ${styles.headerRightItemSrc} ${styles.IconBell}`} />
                    <span className={`${styles.notif} ${styles.bell}`}></span>
                  </Link>
                </div>
                <div className={styles.headerRightDivider}></div>
                <div className={styles.headerRightWallet}>
                  <IconWallet className={`svgr-icon ${styles.headerRightWalletSrc} ${styles.IconWallet}`} />
                  <p className={styles.headerRightWalletValue}>£7,812</p>
                </div>
                <div className={styles.headerRightProfile}>
                  <Link href="/#" className={`${styles.headerRightProfileItem}`}>
                    <Image className={`${styles.headerRightProfileItemSrc}`} src={ProfilePicture} priority={true} placeholder='empty' alt='' width={40} height={40} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* End of : Header Service Provider */}

        {/* Start of : Main Service Wallet Content */}

        <div className={styles.mainContent}>
          <div className={styles.leftMainContent}>
            <div className={styles.leftMainContentTop}>
              <div className={styles.leftMainContentTopWallet}>
                <div className={styles.leftMainContentTopBalance}>
                  <p>Your Balance</p>
                  <div className={styles.leftMainContentTopCurrency}>£<span className={styles.leftMainContentTopPrice}>7,812</span></div>
                </div>
                <div className={styles.leftMainContentTopGrowth}>
                  <div className={styles.leftMainContentTopGrowthIcon}>
                    <ArrowUpRight className={`svgr-icon ${styles.growthIcon}`} />
                  </div>
                  <p>1.82% (£210)</p>
                </div>
              </div>
              <button className={`btn btn-md btn-babyblue-20 ${styles.leftMainContentTopButton}`} onClick={(e) => { e.preventDefault(); handleModalFilterShow(); }}>Withdraw</button>
            </div>
            <div className={styles.leftMainContentBottomWrap}>
              <p className={styles.leftMainContentBottomDesc}>Cashflow Analytics</p>
              <div className={styles.leftMainContentBottom}>
                <div className={styles.leftMainContentBottomWallet}>
                  <div className={styles.leftMainContentBottomEarned}>
                    <p>Total Earned : </p>
                    <p className={styles.leftMainContentBottomEarnedValue}>£7,812</p>
                  </div>
                  <button className={`btn btn-lg btn-babyblue-20 ${styles.leftMainContentBottomButton}`}>View Wallet</button>
                </div>
                <div className={styles.leftMainContentBottomChart}>
                  <div className={styles.leftMainContentBottomChartHeader}>
                    <div className={styles.leftMainContentBottomChartDropwdown}>
                      <p>Period</p>
                      <DropdownButton id="dropdown-basic-button" className={styles.leftMainContentBottomChartToggle} title="This Month">
                        <Dropdown.Item value="a" href="#">Action</Dropdown.Item>
                        <Dropdown.Item href="#">Another action</Dropdown.Item>
                        <Dropdown.Item href="#">Something else</Dropdown.Item>
                      </DropdownButton>
                    </div>
                    <div className={styles.leftMainContentBottomChartDropwdown}>
                      <p>Payment Type</p>
                      <DropdownButton id="dropdown-basic-button" className={styles.leftMainContentBottomChartToggle} title="All">
                        <Dropdown.Item href="#">Action</Dropdown.Item>
                        <Dropdown.Item href="#">Another action</Dropdown.Item>
                        <Dropdown.Item href="#">Something else</Dropdown.Item>
                      </DropdownButton>
                    </div>
                  </div>
                  <Line options={options} data={data} />
                  <div className={styles.leftMainContentBottomChartType}>
                    <div className={styles.leftMainContentBottomChartItem1}>
                      <div className={styles.leftMainContentBottomChartItemRounded1}></div>
                      <p className={styles.leftMainContentBottomChartItem1}>Apple Pay</p>
                    </div>
                    <div className={styles.leftMainContentBottomChartItem2}>
                      <div className={styles.leftMainContentBottomChartItemRounded2}></div>
                      <p className={styles.leftMainContentBottomChartItem2}>Google Pay</p>
                    </div>
                    <div className={styles.leftMainContentBottomChartItem3}>
                      <div className={styles.leftMainContentBottomChartItemRounded3}></div>
                      <p className={styles.leftMainContentBottomChartItem3}>Credit Card</p>
                    </div>
                    <div className={styles.leftMainContentBottomChartItem4}>
                      <div className={styles.leftMainContentBottomChartItemRounded4}></div>
                      <p className={styles.leftMainContentBottomChartItem4}>Cash</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={styles.rightMainContentBottomWrap}>
            <p className={styles.rightMainContentBottomDesc}>Recent Transaction</p>
            <div className={styles.rightMainContentBottom}>
              <p>Yesterday</p>
              <div className={styles.rightMainContentBottomItem}>
                <div className={styles.rightMainContentBottomItemDesc}>
                  <div className={styles.rightMainContentBottomItemIcon}>
                    <IconCreditCard />
                  </div>
                  <div className={styles.rightMainContentBottomItemInfo}>
                    <p className={styles.rightMainContentBottomItemInfoMinus}>Card Withdrawal</p>
                    <div className={styles.rightMainContentBottomItemDate}>
                      <p>Aug 23, 2023</p>
                      <div className={styles.rightMainContentBottomItemRounded}></div>
                      <p>11.00</p>
                    </div>
                  </div>
                </div>
                <p className={styles.rightMainContentBottomItemInfoMinus}>-£45.00</p>
              </div>
              <div className={styles.rightMainContentBottomItem}>
                <div className={styles.rightMainContentBottomItemDesc}>
                  <div className={styles.rightMainContentBottomItemImage}>
                    <Image src={RecentTransactionPeople1} priority={true} placeholder='empty' alt='' width={40} height={40} />
                  </div>
                  <div className={styles.rightMainContentBottomItemInfo}>
                    <p className={styles.rightMainContentBottomItemInfoMinus}>Jennie Whang</p>
                    <div className={styles.rightMainContentBottomItemDate}>
                      <p>Aug 23, 2023</p>
                      <div className={styles.rightMainContentBottomItemRounded}></div>
                      <p>11.00</p>
                    </div>
                  </div>
                </div>
                <p className={styles.rightMainContentBottomItemInfoIncrease}>-£45.00</p>
              </div>
              <div className={styles.rightMainContentBottomItem}>
                <div className={styles.rightMainContentBottomItemDesc}>
                  <div className={styles.rightMainContentBottomItemImage}>
                    <Image src={RecentTransactionPeople2} priority={true} placeholder='empty' alt='' width={40} height={40} />
                  </div>
                  <div className={styles.rightMainContentBottomItemInfo}>
                    <p className={styles.rightMainContentBottomItemInfoMinus}>Mandy Pierce</p>
                    <div className={styles.rightMainContentBottomItemDate}>
                      <p>Aug 23, 2023</p>
                      <div className={styles.rightMainContentBottomItemRounded}></div>
                      <p>11.00</p>
                    </div>
                  </div>
                </div>
                <p className={styles.rightMainContentBottomItemInfoIncrease}>-£45.00</p>
              </div>
              <div className={styles.rightMainContentBottomSeparator}></div>
              <div className={styles.rightMainContentBottomItem}>
                <div className={styles.rightMainContentBottomItemDesc}>
                  <div className={styles.rightMainContentBottomItemIcon}>
                    <IconCreditCard />
                  </div>
                  <div className={styles.rightMainContentBottomItemInfo}>
                    <p className={styles.rightMainContentBottomItemInfoMinus}>Card Withdrawal</p>
                    <div className={styles.rightMainContentBottomItemDate}>
                      <p>Aug 23, 2023</p>
                      <div className={styles.rightMainContentBottomItemRounded}></div>
                      <p>11.00</p>
                    </div>
                  </div>
                </div>
                <p className={styles.rightMainContentBottomItemInfoMinus}>-£45.00</p>
              </div>
              <div className={styles.rightMainContentBottomItem}>
                <div className={styles.rightMainContentBottomItemDesc}>
                  <div className={styles.rightMainContentBottomItemImage}>
                    <Image src={RecentTransactionPeople1} priority={true} placeholder='empty' alt='' width={40} height={40} />
                  </div>
                  <div className={styles.rightMainContentBottomItemInfo}>
                    <p className={styles.rightMainContentBottomItemInfoMinus}>Jennie Whang</p>
                    <div className={styles.rightMainContentBottomItemDate}>
                      <p>Aug 23, 2023</p>
                      <div className={styles.rightMainContentBottomItemRounded}></div>
                      <p>11.00</p>
                    </div>
                  </div>
                </div>
                <p className={styles.rightMainContentBottomItemInfoIncrease}>-£45.00</p>
              </div>
              <div className={styles.rightMainContentBottomItem}>
                <div className={styles.rightMainContentBottomItemDesc}>
                  <div className={styles.rightMainContentBottomItemImage}>
                    <Image src={RecentTransactionPeople1} priority={true} placeholder='empty' alt='' width={40} height={40} />
                  </div>
                  <div className={styles.rightMainContentBottomItemInfo}>
                    <p className={styles.rightMainContentBottomItemInfoMinus}>Jennie Whang</p>
                    <div className={styles.rightMainContentBottomItemDate}>
                      <p>Aug 23, 2023</p>
                      <div className={styles.rightMainContentBottomItemRounded}></div>
                      <p>11.00</p>
                    </div>
                  </div>
                </div>
                <p className={styles.rightMainContentBottomItemInfoIncrease}>-£45.00</p>
              </div>
            </div>
          </div>
        </div>

        {/* End of : Main Service Wallet Content */}

      </section>

      {/* Start Of : Modal Filter  */}
      <Modal show={ModalFilter} onHide={handleModalFilterClose} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.modalFilter}`}
        contentClassName={`${styles.modalFilterContainer}`}
        filterServices={filterServices} setFilterServices={setFilterServices}
        filterEmployee={filterEmployee} setFilterEmployee={setFilterEmployee} >
        <div className={`${styles.modalWrapper} ${styles.modalFilterWrapper}`}>
          <div className={styles.modalHeader}>
            <h4>Filter</h4>
            <button className={styles.modalClose} onClick={() => { handleModalFilterClose() }}>
              <IconXMark className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentFilter}`}>
              <div className={`${styles.filterGroups}`}>
                <div className={`${styles.filterItems}`}>
                  <div className={`${styles.filterItemsHeader}`}>
                    <p className={styles.filterItemsHeaderTitle}>Service</p>
                    <Link href="#" className={styles.filterItemsHeaderLink} onClick={(e) => { e.preventDefault(); handleModalFilterClose(); handleModalFilterServicesShow(); }}>View All</Link>
                  </div>
                  <div className={`${styles.filterItemsContent} ${styles.filterServices}`}>
                    <div className={`${styles.filterServicesItems}`}>
                      <input type="checkbox" name="filterServicesInput" id="ServiceHairCut" value="HairCut" className={styles.filterServicesInput} checked={filterServices.HairCut} onChange={(e) => setFilterServices({ ...filterServices, HairCut: e.target.checked })} /><label htmlFor="ServiceHairCut" className={styles.filterServicesLabel}>Hair Cut</label>
                    </div>
                    <div className={`${styles.filterServicesItems}`}>
                      <input type="checkbox" name="filterServicesInput" id="ServiceWaxing" value="Waxing" className={styles.filterServicesInput} checked={filterServices.Waxing} onChange={(e) => setFilterServices({ ...filterServices, Waxing: e.target.checked })} /><label htmlFor="ServiceWaxing" className={styles.filterServicesLabel}>Waxing</label>
                    </div>
                    <div className={`${styles.filterServicesItems}`}>
                      <input type="checkbox" name="filterServicesInput" id="ServiceNails" value="Nails" className={styles.filterServicesInput} checked={filterServices.Nails} onChange={(e) => setFilterServices({ ...filterServices, Nails: e.target.checked })} /><label htmlFor="ServiceNails" className={styles.filterServicesLabel}>Nails</label>
                    </div>
                    <div className={`${styles.filterServicesItems}`}>
                      <input type="checkbox" name="filterServicesInput" id="ServiceBeauty" value="Beauty" className={styles.filterServicesInput} checked={filterServices.Beauty} onChange={(e) => setFilterServices({ ...filterServices, Beauty: e.target.checked })} /><label htmlFor="ServiceBeauty" className={styles.filterServicesLabel}>Beauty</label>
                    </div>
                    <div className={`${styles.filterServicesItems}`}>
                      <input type="checkbox" name="filterServicesInput" id="ServiceBarbershop" value="Barbershop" className={styles.filterServicesInput} checked={filterServices.Barbershop} onChange={(e) => setFilterServices({ ...filterServices, Barbershop: e.target.checked })} /><label htmlFor="ServiceBarbershop" className={styles.filterServicesLabel}>Barbershop</label>
                    </div>
                    <div className={`${styles.filterServicesItems}`}>
                      <input type="checkbox" name="filterServicesInput" id="ServiceEyebrows" value="Eyebrows" className={styles.filterServicesInput} checked={filterServices.Eyebrows} onChange={(e) => setFilterServices({ ...filterServices, Eyebrows: e.target.checked })} /><label htmlFor="ServiceEyebrows" className={styles.filterServicesLabel}>Eyebrows</label>
                    </div>
                    <div className={`${styles.filterServicesItems}`}>
                      <input type="checkbox" name="filterServicesInput" id="ServiceMassage" value="Massage" className={styles.filterServicesInput} checked={filterServices.Massage} onChange={(e) => setFilterServices({ ...filterServices, Massage: e.target.checked })} /><label htmlFor="ServiceMassage" className={styles.filterServicesLabel}>Massage</label>
                    </div>
                  </div>
                </div>
              </div>
              <Button href="#" variant="dark" onClick={() => { handleModalFilterClose(); handleModalFilterServicesShow(); }} className={`${styles.rescheduleSubmit}`}>Apply</Button>
            </div>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Filter  */}

      {/* Start Of : Modal Filter Services */}
      <Modal show={ModalFilterServices} onHide={handleModalFilterServicesClose} animation={true} centered={true}
        dialogClassName={`${styles.modalBootstrap} ${styles.modalFilterServices}`}
        contentClassName={`${styles.modalFilterServicesContainer}`}
        filterServices={filterServices} setFilterServices={setFilterServices} >
        <div className={`${styles.modalWrapper} ${styles.modalFilterServicesWrapper}`}>
          <div className={styles.modalHeader}>
            <div className={styles.modalHeaderTitle}>
              {/* <ArrowLeft className={`svgr-icon ${styles.modalHeaderTitleBack} ${styles.ArrowLeft}`} onClick={() => { handleModalFilterServicesClose(); handleModalFilterShow(); }} /> */}
              <h4>Service</h4>
            </div>
            <button className={styles.modalClose} onClick={() => { handleModalFilterServicesClose() }}>
              <IconXMark className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark}`} />
            </button>
          </div>
          <div className={styles.modalContent}>
            <div className={`${styles.modalContentFilterServices}`}>
              <div className={`${styles.filterServicesGroups}`}>
                <div className={`${styles.filterServicesItems}`}>
                  <input type="checkbox" name="filterServicesInput" id="ServiceHairCut" value="HairCut" className={styles.filterServicesInput} checked={filterServices.HairCut} onChange={(e) => setFilterServices({ ...filterServices, HairCut: e.target.checked })} />
                  <label htmlFor="ServiceHairCut" className={styles.filterServicesLabel}>
                    <span className={styles.filterEmployeeLabelBox}>
                      {/* <IconHaircut className={`svgr-icon ${styles.filterEmployeeLabelIcon} ${styles.IconHaircut}`} /> */}
                      Hair Cut
                    </span>
                    <span className={styles.checkBox}>
                      {/* <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} /> */}
                    </span>
                  </label>
                </div>
                <div className={`${styles.filterServicesItems}`}>
                  <input type="checkbox" name="filterServicesInput" id="ServiceWaxing" value="Waxing" className={styles.filterServicesInput} checked={filterServices.Waxing} onChange={(e) => setFilterServices({ ...filterServices, Waxing: e.target.checked })} />
                  <label htmlFor="ServiceWaxing" className={styles.filterServicesLabel}>
                    <span className={styles.filterEmployeeLabelBox}>
                      {/* <IconWaxing className={`svgr-icon ${styles.filterEmployeeLabelIcon} ${styles.IconWaxing}`} /> */}
                      Waxing
                    </span>
                    <span className={styles.checkBox}>
                      {/* <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} /> */}
                    </span>
                  </label>
                </div>
                <div className={`${styles.filterServicesItems}`}>
                  <input type="checkbox" name="filterServicesInput" id="ServiceNails" value="Nails" className={styles.filterServicesInput} checked={filterServices.Nails} onChange={(e) => setFilterServices({ ...filterServices, Nails: e.target.checked })} />
                  <label htmlFor="ServiceNails" className={styles.filterServicesLabel}>
                    <span className={styles.filterEmployeeLabelBox}>
                      {/* <IconNails className={`svgr-icon ${styles.filterEmployeeLabelIcon} ${styles.IconNails}`} /> */}
                      Nails
                    </span>
                    <span className={styles.checkBox}>
                      {/* <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} /> */}
                    </span>
                  </label>
                </div>
                <div className={`${styles.filterServicesItems}`}>
                  <input type="checkbox" name="filterServicesInput" id="ServiceBeauty" value="Beauty" className={styles.filterServicesInput} checked={filterServices.Beauty} onChange={(e) => setFilterServices({ ...filterServices, Beauty: e.target.checked })} />
                  <label htmlFor="ServiceBeauty" className={styles.filterServicesLabel}>
                    <span className={styles.filterEmployeeLabelBox}>
                      {/* <IconBeauty className={`svgr-icon ${styles.filterEmployeeLabelIcon} ${styles.IconBeauty}`} /> */}
                      Beauty
                    </span>
                    <span className={styles.checkBox}>
                      {/* <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} /> */}
                    </span>
                  </label>
                </div>
                <div className={`${styles.filterServicesItems}`}>
                  <input type="checkbox" name="filterServicesInput" id="ServiceBarbershop" value="Barbershop" className={styles.filterServicesInput} checked={filterServices.Barbershop} onChange={(e) => setFilterServices({ ...filterServices, Barbershop: e.target.checked })} />
                  <label htmlFor="ServiceBarbershop" className={styles.filterServicesLabel}>
                    <span className={styles.filterEmployeeLabelBox}>
                      {/* <IconBarbershop className={`svgr-icon ${styles.filterEmployeeLabelIcon} ${styles.IconBarbershop}`} /> */}
                      Barbershop
                    </span>
                    <span className={styles.checkBox}>
                      {/* <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} /> */}
                    </span>
                  </label>
                </div>
                <div className={`${styles.filterServicesItems}`}>
                  <input type="checkbox" name="filterServicesInput" id="ServiceEyebrows" value="Eyebrows" className={styles.filterServicesInput} checked={filterServices.Eyebrows} onChange={(e) => setFilterServices({ ...filterServices, Eyebrows: e.target.checked })} />
                  <label htmlFor="ServiceEyebrows" className={styles.filterServicesLabel}>
                    <span className={styles.filterEmployeeLabelBox}>
                      {/* <IconEyebrows className={`svgr-icon ${styles.filterEmployeeLabelIcon} ${styles.IconEyebrows}`} /> */}
                      Eyebrows
                    </span>
                    <span className={styles.checkBox}>
                      {/* <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} /> */}
                    </span>
                  </label>
                </div>
                <div className={`${styles.filterServicesItems}`}>
                  <input type="checkbox" name="filterServicesInput" id="ServiceMassage" value="Massage" className={styles.filterServicesInput} checked={filterServices.Massage} onChange={(e) => setFilterServices({ ...filterServices, Massage: e.target.checked })} />
                  <label htmlFor="ServiceMassage" className={styles.filterServicesLabel}>
                    <span className={styles.filterEmployeeLabelBox}>
                      {/* <IconMassage className={`svgr-icon ${styles.filterEmployeeLabelIcon} ${styles.IconMassage}`} /> */}
                      Massage
                    </span>
                    <span className={styles.checkBox}>
                      {/* <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} /> */}
                    </span>
                  </label>
                </div>
                <div className={`${styles.filterServicesItems}`}>
                  <input type="checkbox" name="filterServicesInput" id="ServiceGym" value="Gym" className={styles.filterServicesInput} checked={filterServices.Gym} onChange={(e) => setFilterServices({ ...filterServices, Gym: e.target.checked })} />
                  <label htmlFor="ServiceGym" className={styles.filterServicesLabel}>
                    <span className={styles.filterEmployeeLabelBox}>
                      {/* <IconGym className={`svgr-icon ${styles.filterEmployeeLabelIcon} ${styles.IconGym}`} /> */}
                      Gym
                    </span>
                    <span className={styles.checkBox}>
                      {/* <IconCheck className={`svgr-icon ${styles.checkBoxIcon} ${styles.IconCheck}`} /> */}
                    </span>
                  </label>
                </div>
              </div>
              <Button href="#" variant="dark" onClick={() => { handleModalFilterServicesClose(); }} className={`${styles.rescheduleSubmit}`}>Apply</Button>
            </div>
          </div>
        </div>
      </Modal>
      {/* End Of : Modal Filter Services */}
    </InnerLayout>
  )
}

export default Page