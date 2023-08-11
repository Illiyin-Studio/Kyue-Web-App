'use client'

import React, { useState, useEffect, useRef } from "react"
import { useSearchParams } from "next/navigation"
import { Button, Container, Row, Col, Tab, Tabs, Nav, Badge, Modal } from 'react-bootstrap'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

import styles from './page.module.scss'
import BookingStaff1 from '@/assets/images/illustration/booking-staff-1.png'
import BookingStaff2 from '@/assets/images/illustration/booking-staff-2.png'
import BookingStaff3 from '@/assets/images/illustration/booking-staff-3.png'
import BookingStaff4 from '@/assets/images/illustration/booking-staff-4.png'
import BookingStaff5 from '@/assets/images/illustration/profile-booking-service-provider-7.png'
import BookingStaff6 from '@/assets/images/illustration/profile-booking-service-provider-4.png'
import BookingStaff7 from '@/assets/images/illustration/profile-booking-service-provider-2.png'
import IconCheck from '@/assets/images/icons/IconCheck.svg'
import IconChecks from '@/assets/images/icons/IconChecks.svg'
import DotsThreeOutline from '@/assets/images/icons/DotsThreeOutline.svg'
import IconTrash from '@/assets/images/icons/IconTrash.svg'
import Camera from '@/assets/images/icons/Camera.svg'
import PaperPlaneTilt from '@/assets/images/icons/PaperPlaneTilt.svg'

const Page = () => {
  const [isMessageDelete, setIsMessageDelete] = useState(false);
  const messagesHeaderTrashRef = useRef(null);

  const handleMessagesHeaderOptionClick = () => {
    setIsMessageDelete(!isMessageDelete);
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (messagesHeaderTrashRef.current && !(messagesHeaderTrashRef.current as Element).contains(event.target as Element)) {
      setIsMessageDelete(false);
    }
  };

  useEffect(() => {
    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  function handleMessageItemClick(event: React.MouseEvent<HTMLDivElement>) {
    const clickedItem = event.currentTarget;
    const allItems = document.querySelectorAll(`.${styles.messagesItem}`);
  
    allItems.forEach(item => {
      if (item === clickedItem) {
        item.classList.toggle(styles.active);
      } else {
        item.classList.remove(styles.active);
      }
    });
  }

  return (
    <>
    {/* Start of : Layout Section Service Provider */}
    <section className={`${styles.main} ${styles.mainServiceProvider}`}>
      {/* Start Of : Section Messages */}
      <div className={`${styles.mainWrapper} ${styles.messages}`}>
        <div className={styles.messagesHeader}>
          <p className={styles.messagesHeaderSubtitle}>2 unread messages</p>
        </div>
        <div className={styles.messagesBody}>
          <div className={styles.messagesGroups}>                    
            <div className={styles.messagesGroup}>              
              <div className={`${styles.messagesItem} ${styles.active}`} onClick={handleMessageItemClick}>             
                <div className={styles.messagesItemLeft}>
                  <div className={styles.messagesItemLeftImage}>
                    <Image className={styles.messagesItemAvatar} src={BookingStaff1} alt="" width={40} height={40} />
                  </div>
                  <div className={styles.messagesItemLeftContent}>
                    <h3 className={styles.messagesItemLeftContentName}>Sharon Robinson</h3>
                    <p className={styles.messagesItemLeftContentMessage}>Can I help you?</p>
                  </div>
                </div>        
                <div className={styles.messagesItemRight}>
                  <p className={styles.messagesItemRightDateTime}>02:12</p>
                  <div className={styles.messagesItemRightBadge}>
                    <Badge bg="primary">3</Badge>
                  </div>
                </div>
              </div>             
              <div className={`${styles.messagesItem}`} onClick={handleMessageItemClick}>             
                <div className={styles.messagesItemLeft}>
                  <div className={styles.messagesItemLeftImage}>
                    <Image className={styles.messagesItemAvatar} src={BookingStaff2} alt="" width={40} height={40} />
                  </div>
                  <div className={styles.messagesItemLeftContent}>
                    <h3 className={styles.messagesItemLeftContentName}>Frances Parker</h3>
                    <p className={styles.messagesItemLeftContentMessage}>Ok, thanks!</p>
                  </div>
                </div>        
                <div className={styles.messagesItemRight}>
                  <p className={styles.messagesItemRightDateTime}>
                    <IconChecks className={`svgr-icon ${styles.messagesItemIconSending} ${styles.IconChecks} ${styles.read}`} />
                    Yesterday
                  </p>
                  <div className={styles.messagesItemRightBadge}>
                  </div>
                </div>
              </div>        
              <div className={`${styles.messagesItem}`} onClick={handleMessageItemClick}>             
                <div className={styles.messagesItemLeft}>
                  <div className={styles.messagesItemLeftImage}>
                    <Image className={styles.messagesItemAvatar} src={BookingStaff3} alt="" width={40} height={40} />
                  </div>
                  <div className={styles.messagesItemLeftContent}>
                    <h3 className={styles.messagesItemLeftContentName}>Diana Alexander</h3>
                    <p className={styles.messagesItemLeftContentMessage}>Thank you for your revi...</p>
                  </div>
                </div>        
                <div className={styles.messagesItemRight}>
                  <p className={styles.messagesItemRightDateTime}>30.12.23</p>
                  <div className={styles.messagesItemRightBadge}>
                  </div>
                </div>
              </div>
              <div className={`${styles.messagesItem}`} onClick={handleMessageItemClick}>             
                <div className={styles.messagesItemLeft}>
                  <div className={styles.messagesItemLeftImage}>
                    <Image className={styles.messagesItemAvatar} src={BookingStaff4} alt="" width={40} height={40} />
                  </div>
                  <div className={styles.messagesItemLeftContent}>
                    <h3 className={styles.messagesItemLeftContentName}>Sara Perry</h3>
                    <p className={styles.messagesItemLeftContentMessage}>Can I help you?</p>
                  </div>
                </div>        
                <div className={styles.messagesItemRight}>
                  <p className={styles.messagesItemRightDateTime}>30.12.23</p>
                  <div className={styles.messagesItemRightBadge}>
                    <Badge bg="primary">3</Badge>
                  </div>
                </div>
              </div>   
              <div className={`${styles.messagesItem}`} onClick={handleMessageItemClick}>             
                <div className={styles.messagesItemLeft}>
                  <div className={styles.messagesItemLeftImage}>
                    <Image className={styles.messagesItemAvatar} src={BookingStaff5} alt="" width={40} height={40} />
                  </div>
                  <div className={styles.messagesItemLeftContent}>
                    <h3 className={styles.messagesItemLeftContentName}>Diana Alexander</h3>
                    <p className={styles.messagesItemLeftContentMessage}>Thank you for your revi...</p>
                  </div>
                </div>        
                <div className={styles.messagesItemRight}>
                  <p className={styles.messagesItemRightDateTime}>30.12.23</p>
                  <div className={styles.messagesItemRightBadge}>
                  </div>
                </div>
              </div>
              <div className={`${styles.messagesItem}`} onClick={handleMessageItemClick}>             
                <div className={styles.messagesItemLeft}>
                  <div className={styles.messagesItemLeftImage}>
                    <Image className={styles.messagesItemAvatar} src={BookingStaff6} alt="" width={40} height={40} />
                  </div>
                  <div className={styles.messagesItemLeftContent}>
                    <h3 className={styles.messagesItemLeftContentName}>Miriam Martinez</h3>
                    <p className={styles.messagesItemLeftContentMessage}>Thank you for your revi...</p>
                  </div>
                </div>        
                <div className={styles.messagesItemRight}>
                  <p className={styles.messagesItemRightDateTime}>30.12.23</p>
                  <div className={styles.messagesItemRightBadge}>
                  </div>
                </div>
              </div>
              <div className={`${styles.messagesItem}`} onClick={handleMessageItemClick}>             
                <div className={styles.messagesItemLeft}>
                  <div className={styles.messagesItemLeftImage}>
                    <Image className={styles.messagesItemAvatar} src={BookingStaff7} alt="" width={40} height={40} />
                  </div>
                  <div className={styles.messagesItemLeftContent}>
                    <h3 className={styles.messagesItemLeftContentName}>Carol Garcia</h3>
                    <p className={styles.messagesItemLeftContentMessage}>Thank you for your revi...</p>
                  </div>
                </div>        
                <div className={styles.messagesItemRight}>
                  <p className={styles.messagesItemRightDateTime}>30.12.23</p>
                  <div className={styles.messagesItemRightBadge}>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={styles.messagesDetail}>
            <div className={styles.messagesHeader}>
              <div className={styles.messagesHeaderProfile}>
                <div className={styles.messagesHeaderProfileImage}>
                  <Image className={styles.messagesHeaderProfileImageSrc} src={BookingStaff1} alt="" width={40} height={40} />
                </div>
                <div className={styles.messagesHeaderProfileContent}>
                  <p className={styles.messagesHeaderProfileName}>Sharon Robinson</p>
                  <span className={styles.messagesHeaderProfileStatus}>last seen 2min ago</span>
                </div>
              </div>
              <div className={styles.messagesHeaderRight} ref={messagesHeaderTrashRef}>
                <Link href="#" className={styles.messagesHeaderOption} onClick={handleMessagesHeaderOptionClick}>
                  <DotsThreeOutline className={`svgr-icon ${styles.messagesHeaderOptionSrc} ${styles.DotsThreeOutline}`} />
                </Link>
                {isMessageDelete && (
                  <Link href="#" className={`${styles.messagesHeaderTrash}`}>
                    <IconTrash className={`svgr-icon ${styles.messagesHeaderTrashSrc} ${styles.IconTrash}`} />
                    Delete
                  </Link>
                )}
              </div>                      
            </div>
            <div className={styles.messagesContent}>
              <div className={styles.messagesContentWrapper}>
                <div className={styles.messagesContentGroup}>
                  <div className={`${styles.messagesContentItem} ${styles.center}`}>
                    <p className={styles.messagesContentDate}>Yesterday</p>
                  </div>
                  <div className={`${styles.messagesContentItem}`}>
                    <p className={styles.messagesContentChat}>Can I Help You ?</p>
                    <p className={styles.messagesContentChatTime}>09.12</p>
                  </div>
                  <div className={`${styles.messagesContentItem} ${styles.right}`}>
                    <p className={`${styles.messagesContentChat} ${styles.babyblue}`}>Yes, I want to booking Hair Treatment</p>
                    <p className={styles.messagesContentChatTime}>10.15</p>
                  </div>
                  <div className={`${styles.messagesContentItem}`}>
                    <p className={styles.messagesContentChat}>Okay</p>
                    <p className={styles.messagesContentChat}>Let me check your booking</p>
                    <p className={styles.messagesContentChatTime}>11.28</p>
                  </div>
                  <div className={`${styles.messagesContentItem} ${styles.center}`}>
                    <p className={styles.messagesContentDate}>Today</p>
                  </div>
                  <div className={`${styles.messagesContentItem}`}>
                    <p className={styles.messagesContentChat}>Can I Help You ?</p>
                    <p className={styles.messagesContentChatTime}>09.12</p>
                  </div>
                  <div className={`${styles.messagesContentItem} ${styles.right}`}>
                    <p className={`${styles.messagesContentChat} ${styles.babyblue}`}>Yes, I want to booking Hair Treatment</p>
                    <p className={styles.messagesContentChatTime}>10.15</p>
                  </div>
                  <div className={`${styles.messagesContentItem}`}>
                    <p className={styles.messagesContentChat}>Okay</p>
                    <p className={styles.messagesContentChat}>Let me check your booking</p>
                    <p className={styles.messagesContentChatTime}>11.28</p>
                  </div>
                </div>
              </div>
            </div>
            <div className={styles.messagesFooter}>
              <div className={styles.messagesFooterImage}>
                <input type="file" id="file" multiple className={styles.messagesFooterImageInput} />
                <label htmlFor="file" className={styles.messagesFooterImageLabel}>
                  <Camera className={`svgr-icon ${styles.messagesFooterImageLabelSrc} ${styles.Camera}`} />
                </label>
              </div>
              <div className={styles.messagesFooterInput}>
                <input type="text" placeholder="Type a message..." className={styles.messagesFooterInputText} />
              </div>
              <div className={styles.messagesFooterButton}>
                <Button variant="dark" className={styles.messagesFooterButtonSend}>
                  <PaperPlaneTilt className={`svgr-icon ${styles.messagesFooterButtonSendSrc} ${styles.PaperPlaneTilt}`} />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* End of : Section Messages */}
    </section>
    </>
  )
}

export default Page