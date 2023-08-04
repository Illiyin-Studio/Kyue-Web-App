'use client'

import React, { useState, useEffect, useRef } from "react"
import { Button, Container, Row, Col, Tab, Tabs, Nav, Modal } from 'react-bootstrap'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'
import Dropdown from 'react-bootstrap/Dropdown';
import DropdownButton from 'react-bootstrap/DropdownButton';
import styles from './page.module.scss'
import RecentTransactionPeople1 from '@/assets/images/illustration/service-provider-wallet-1.png'
import RecentTransactionPeople2 from '@/assets/images/illustration/service-provider-wallet-2.png'
import IconDollar from '@/assets/images/icons/icon-dollar-2.svg'
import IconCreditCard from '@/assets/images/icons/icon-credit-card-outline.svg'
import IconXMark from '@/assets/images/icons/icon-x-mark.svg'
import ArrowUpRight from '@/assets/images/icons/ArrowUpRight.svg'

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

// const optionsCharts = {

//   maintainAspectRatio: false,
//   responsive: true,
//   locale: 'en',
//   scales: {
//     x: {
//       ticks: {
//         fontFamily: "Outfit",
//         color: '#959EAE',
//       },
//       grid: { display: false }
//     },
//     y: {
//       ticks: {
//         fontFamily: "Outfit",
//         color: '#959EAE',
//         stepSize: 200,
//         maxTicksLimit: 6,
//         callback: function (value: any, index: any, values: any) {
//           return '€' + value;
//         }
//       },
//       beginAtZero: true,
//       grid: { display: false }
//     }
//   },

//   plugins: {
//     legend: {
//       display: false,
//       position: 'bottom' as const,
//     },
//     title: {
//       display: false,
//       text: 'Chart.js Line Chart',
//     },
//     customCanvasBackgroundColor: {
//       color: 'lightGreen',
//     }
//   },
// };


// const labels = ['1 Apr', '2 Apr', '3 Apr', '4 Apr', '5 Apr', '6 Apr', '7 Apr'];

// const dataCharts = {
//   labels,
//   datasets: [
//     {
//       label: 'Apple Pay',
//       data: [500, 600, 400, 550, 400, 650],
//       borderColor: '#66C1EE',
//       pointRadius: 0,
//       borderWidth: 1.5,
//     },

//     {
//       label: 'Google Pay',
//       data: [600, 80, 400, 300, 100, 800],
//       borderColor: '#6F7DF5',
//       pointRadius: 0,
//       borderWidth: 1.5,
//     },

//     {
//       label: 'Credit Card',
//       data: [600, 400, 400, 200, 100, 100],
//       borderColor: '#FD964B',
//       pointRadius: 0,
//       borderWidth: 1.5,
//     },

//     {
//       label: 'Cash',
//       data: [50, 200, 150, 150, 800, 500],
//       borderColor: '#2DC19D',
//       pointRadius: 0,
//       borderWidth: 1.5,
//     },

//   ],
// };

const PaymentChart = () => {
  const [paymentType, setPaymentType] = useState('all');
  const [chart, setChart] = useState(null);

  useEffect(() => {
    // Dummy data representing monthly payments, you can replace this with your data
    const paymentData = {
      January: { cash: 500, creditCard: 300, bankTransfer: 200 },
      February: { cash: 450, creditCard: 350, bankTransfer: 180 },
      March: { cash: 550, creditCard: 280, bankTransfer: 210 },
      // Add data for other months here
    };

    // Function to get the data based on the selected payment type
    const getDataByPaymentType = (type) => {
      if (type === 'all') {
        return Object.values(paymentData).reduce((acc, curr) => {
          for (const paymentType in curr) {
            acc[paymentType] = (acc[paymentType] || []).concat(curr[paymentType]);
          }
          return acc;
        }, {});
      } else {
        return { [type]: Object.values(paymentData).map((month) => month[type]) };
      }
    };

    const ctx = document.getElementById('paymentChart').getContext('2d');

    // Initial chart configuration
    const initialChartData = getDataByPaymentType('all');

    const chartConfig = {
      type: 'line',
      data: {
        labels: Object.keys(paymentData),
        datasets: Object.keys(initialChartData).map((type, index) => ({
          label: type.toUpperCase(),
          data: initialChartData[type],
          borderColor: `rgba(${255 - index * 60}, ${index * 60}, 192, 1)`,
          fill: false,
        })),
      },
      options: {
        scales: {
          y: {
            beginAtZero: true,
          },
        },
      },
    };

    const newChart = new Chart(ctx, chartConfig);
    setChart(newChart);

    // Cleanup function to destroy the chart when the component unmounts
    return () => {
      if (chart) {
        chart.destroy();
      }
    };
  }, [paymentType]);

  // Handler for changing the payment type filter
  const handlePaymentTypeChange = (event) => {
    setPaymentType(event.target.value);
  };



  const Page = () => {


    //for modal pop up Filter
    const [withDrawal, setwithDrawal] = useState(false);
    const [ModalWithdrawal, setModalWithdrawal] = useState(false);
    const handleModalWithdrawalClose = () => setModalWithdrawal(false);
    const handleModalWithdrawalShow = () => setModalWithdrawal(true);

    //for modal pop up Filter Services
    const [withDrawalConfirm, setwithDrawalConfirm] = useState(false);
    const [ModalWithdrawalConfirm, setModalWithdrawalConfirm] = useState(false);
    const handleModalWithdrawalConfirmClose = () => setModalWithdrawalConfirm(false);
    const handleModalWithdrawalConfirmShow = () => setModalWithdrawalConfirm(true);


    return (
      <>
        {/* Start of : Main Service Wallet Content */}
        <section className={styles.mainContent}>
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
              <button className={`btn btn-md btn-babyblue-20 ${styles.leftMainContentTopButton}`} onClick={(e) => { e.preventDefault(); handleModalWithdrawalShow(); }}>Withdraw</button>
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
                        <Dropdown.Item href="#">Action</Dropdown.Item>
                        <Dropdown.Item href="#">Another action</Dropdown.Item>
                        <Dropdown.Item href="#">Something else</Dropdown.Item>
                      </DropdownButton>
                    </div>
                    <div className={styles.leftMainContentBottomChartDropwdown}>
                      <p>Payment Type</p>
                      <DropdownButton id="dropdown-basic-button" className={styles.leftMainContentBottomChartToggle} title="All">
                        <Dropdown.Item value="0" href="#">Apple Pay</Dropdown.Item>
                        <Dropdown.Item value="1" href="#">Google Pay</Dropdown.Item>
                        <Dropdown.Item value="2" href="#">Credit Card</Dropdown.Item>
                        <Dropdown.Item value="3" href="#">Cash</Dropdown.Item>
                      </DropdownButton>
                    </div>
                  </div>
                  {/* Chart */}
                  <Line options={optionsCharts} data={dataCharts} height={212} className={styles.leftMainContentBottomChartContent} />
                  {/* Chart */}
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
                    <IconDollar />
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
                <p className={styles.rightMainContentBottomItemInfoIncrease}>+£95.00</p>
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
                <p className={styles.rightMainContentBottomItemInfoIncrease}>+£95.00</p>
              </div>
              <div className={styles.rightMainContentBottomSeparator}></div>
              <p>Yesterday</p>
              <div className={styles.rightMainContentBottomItem}>
                <div className={styles.rightMainContentBottomItemDesc}>
                  <div className={styles.rightMainContentBottomItemIcon}>
                    <IconDollar />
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
                <p className={styles.rightMainContentBottomItemInfoIncrease}>+£95.00</p>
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
                <p className={styles.rightMainContentBottomItemInfoIncrease}>+£95.00</p>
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
                <p className={styles.rightMainContentBottomItemInfoIncrease}>+£95.00</p>
              </div>
            </div>
          </div>
        </section>
        {/* End of : Main Service Wallet Content */}

        {/* Start Of : Modal Withdrawal  */}
        <Modal show={ModalWithdrawal} onHide={handleModalWithdrawalClose} animation={true} centered={true}
          dialogClassName={`${styles.modalBootstrap} ${styles.modalFilter}`}
          contentClassName={`${styles.modalFilterContainer}`}
          withDrawal={withDrawal} setwithDrawal={setwithDrawal} >
          <div className={`${styles.modalWrapper} ${styles.modalFilterWrapper}`}>
            <div className={styles.modalHeader}>
              <h4>Choose withdrawal method</h4>
              <button className={styles.modalClose} onClick={() => { handleModalWithdrawalClose() }}>
                <IconXMark className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark}`} />
              </button>
            </div>
            <div className={styles.modalContent}>
              <div className={`${styles.modalContentFilter}`}>
                <div className={`${styles.cardGroups}`}>
                  <div className={`${styles.cardItems}`}>
                    <div className={`${styles.cardItemsIconWrap}`}>
                      <IconCreditCard className={`svgr-icon ${styles.cardItemsIcon} ${styles.IconXMark}`} />
                    </div>
                    <div className={`${styles.cardItemsDesc}`}>
                      <p className={`${styles.cardItemsDescHeader}`}>Debit card or Bank Account</p>
                      <div className={`${styles.cardItemsDescWrap}`}>
                        <ul>
                          <li className={`${styles.cardItemsDescValue}`}>You'll be redirected to the Stripe website</li>
                        </ul>
                        <ul>
                          <li className={`${styles.cardItemsDescValue}`}>Up to 5-7 business days to receive funds</li>
                        </ul>
                      </div>

                    </div>
                  </div>
                  <div className={styles.modalSelectPaymentItem}>
                    <input type="radio" id="ApplePay" name="selectPayment" value="ApplePay" />
                    <label className={styles.modalSelectPaymentItemLabel} htmlFor="ApplePay">
                      <div className={styles.modalSelectPaymentItemRadio}>
                      </div>
                    </label>
                  </div>
                </div>
                <Button href="#" variant="dark" onClick={() => { handleModalWithdrawalClose(); handleModalWithdrawalConfirmShow(); }} className={`${styles.rescheduleSubmit}`}>Process to Confirmation</Button>
              </div>
            </div>
          </div>
        </Modal>
        {/* End Of : Modal Withdrawal  */}

        {/* Start Of : Modal Withdrawal Confirmation  */}
        <Modal show={ModalWithdrawalConfirm} onHide={handleModalWithdrawalConfirmClose} animation={true} centered={true}
          dialogClassName={`${styles.modalBootstrap} ${styles.modalFilter}`}
          contentClassName={`${styles.modalFilterContainer}`}
          filterEmployee={withDrawalConfirm} setFilterEmployee={setwithDrawalConfirm} >
          <div className={`${styles.modalWrapper} ${styles.modalFilterWrapper}`}>
            <div className={styles.modalHeader}>
              <h4>Choose withdrawal method</h4>
              <button className={styles.modalClose} onClick={() => { handleModalWithdrawalConfirmClose(); }}>
                <IconXMark className={`svgr-icon ${styles.modalCloseSrc} ${styles.IconXMark}`} />
              </button>
            </div>
            <div className={styles.modalContent}>
              <div className={`${styles.modalContentFilter}`}>
                <div className={`${styles.cardWithdraw}`}>
                  <div className={`${styles.cardConfirm}`}>
                    <div className={`${styles.cardConfirmIconWrap}`}>
                      <IconCreditCard className={`svgr-icon ${styles.cardConfirmIcon} ${styles.IconXMark}`} />
                    </div>
                    <div className={`${styles.cardConfirmDesc}`}>
                      <p className={`${styles.cardConfirmDescHeader}`}>Debit card or Bank Account</p>
                      <p className={`${styles.cardConfirmDescDate}`}>1234 **** **** ****</p>
                    </div>
                  </div>
                  <div className={`${styles.cardWithdrawSeparator}`}></div>
                  <div className={`${styles.cardConfirmBottom}`}>
                    <p className={`${styles.cardConfirmBottomDesc}`}>Total</p>
                    <p className={`${styles.cardConfirmBottomPrice}`}>£45.00</p>
                  </div>
                </div>
                <Button href="#" variant="dark" onClick={() => { handleModalWithdrawalConfirmClose(); }} className={`${styles.rescheduleSubmit}`}>Withdraw Balance</Button>
              </div>
            </div>
          </div>
        </Modal>
        {/* End Of : Modal Filter Confirmation */}

      </>
    )
  }

  export default Page