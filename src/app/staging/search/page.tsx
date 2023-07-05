'use client'
import { Button, Container, Row, Col, Form } from 'react-bootstrap'
import Image from 'next/image'
import Link from 'next/link'

import styles from './page.module.scss'
import iconRows from '@/assets/images/icons/icon-rows.svg'
import iconArrowRight from '@/assets/images/icons/icon-arrow-right.svg'
import iconFilter from '@/assets/images/icons/icon-filter.svg'
import iconStar from '@/assets/images/icons/icon-star.svg'
import iconMapPin from '@/assets/images/icons/icon-map-pin-v2.svg'
import salonOne from '@/assets/images/illustration/salon-1.png'
import salonFive from '@/assets/images/illustration/salon-5.png'
import salonSix from '@/assets/images/illustration/salon-6.png'

const Page = () => {
  return (
    <InnerLayout isAdmin={false} isLoggedIn={true}>
      {/* -- Start Of : Section Main  -- */}
      <section className={styles.main}>
        <Container className={styles.mainContainer}>
          <Row className={styles.mainRow}>
            <Col xs={12} className={styles.mainContentCol}>

              {/* -- Start Of : Section Search  -- */}
              <div className={styles.search}>
                <form className={styles.searchForm}>
                  <div className={styles.searchTextWrapper}>
                    <svg className={styles.searchTextIcon} width={20} height={20} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9.0625 15.625C12.6869 15.625 15.625 12.6869 15.625 9.0625C15.625 5.43813 12.6869 2.5 9.0625 2.5C5.43813 2.5 2.5 5.43813 2.5 9.0625C2.5 12.6869 5.43813 15.625 9.0625 15.625Z" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M13.7031 13.7031L17.5 17.5" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>

                    <input className={styles.searchFormText} type="text" name="place" id="place" placeholder='What are you looking for?'/>
                  </div>
                  <span></span>
                  <div className={styles.searchSelectWrapper}>
                    <svg className={styles.searchSelectIcon} width={20} height={20} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10 10.625C11.3807 10.625 12.5 9.50571 12.5 8.125C12.5 6.74429 11.3807 5.625 10 5.625C8.61929 5.625 7.5 6.74429 7.5 8.125C7.5 9.50571 8.61929 10.625 10 10.625Z" stroke="#66C1EE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M16.25 8.125C16.25 13.75 10 18.125 10 18.125C10 18.125 3.75 13.75 3.75 8.125C3.75 6.4674 4.40848 4.87769 5.58058 3.70558C6.75269 2.53348 8.3424 1.875 10 1.875C11.6576 1.875 13.2473 2.53348 14.4194 3.70558C15.5915 4.87769 16.25 6.4674 16.25 8.125V8.125Z" stroke="#66C1EE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>

                    <Form.Select className={styles.searchFormSelect} aria-label="location">
                      <option value="Manchester, UK">Manchester, UK</option>
                      <option value="London, UK">London, UK</option>
                      <option value="Liverpool, UK">Liverpool, UK</option>
                      <option value="Birmingham, UK">Birmingham, UK</option>
                    </Form.Select>
                    <svg className={styles.searchSelectIconDown} width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M9.75 4.5L6 8.25L2.25 4.5" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                    </svg>
                  </div>
                </form>
                <div className={styles.searchUtilities}>
                  <div className={styles.searchResult}>
                    <h4>23 Results</h4>
                    <p>for hair in Manchester</p>
                  </div>
                  <div className={styles.searchUtilitiesWrapper}>
                    <Link href="#" className={`${styles.searchUtilitiesButton} ${styles.searchUtilitiesList}`}>
                      <Image className={styles.searchUtilitiesIcon} src={iconRows} priority={false} placeholder='empty' alt='Icon' width={24} height={24}/>  
                      List
                    </Link>
                    <Link href="#" className={`${styles.searchUtilitiesButton} ${styles.searchUtilitiesFilter}`}>
                      <Image className={styles.searchUtilitiesIcon} src={iconFilter} priority={false} placeholder='empty' alt='Icon' width={24} height={24}/>  
                      Filter
                    </Link>
                  </div>
                </div>
                <div className={styles.searchMain}>
                  <Link href="#" className={styles.searchItem}>
                      <Image src={salonFive} priority={true} alt='' width={150} height={150}/> 
                      <div className={styles.searchItemWrapper}>      
                        <div className={styles.searchItemContent}>
                          <h4>Nihala Beauty Salon</h4>
                          <p>16 Newgate Street, United Kingdom</p>
                        </div>       
                        <div className={styles.searchItemRatingLocation}>
                          <div className={styles.searchItemRating}>
                            <Image src={iconStar} priority={true} placeholder='empty' alt='' width={24} height={24}/>                   
                            <p>5.0</p>          
                          </div>
                          <span></span> 
                          <div className={styles.searchItemLocation}>
                            <Image src={iconMapPin} priority={true} placeholder='empty' alt='' width={24} height={24}/>              
                            <p>2.5 miles</p>                            
                          </div>
                        </div>     
                        <Link href="#" className={styles.searchItemLinks}>  
                          View Details
                          <svg width={20} height={20} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path className={styles.searchItemPathIcon} d="M3.125 10H16.875" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            <path className={styles.searchItemPathIcon} d="M11.25 4.375L16.875 10L11.25 15.625" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </Link>
                      </div>        
                  </Link>
                  <Link href="#" className={styles.searchItem}>
                    <Image src={salonOne} priority={true} alt='' width={150} height={150}/>   
                    <div className={styles.searchItemWrapper}>     
                      <div className={styles.searchItemContent}>
                        <h4>Buzzy Salon</h4>
                        <p>16 Newgate Street, United Kingdom</p>
                      </div>       
                      <div className={styles.searchItemRatingLocation}>
                        <div className={styles.searchItemRating}>
                          <Image src={iconStar} priority={true} placeholder='empty' alt='' width={24} height={24}/>                   
                          <p>5.0</p>          
                        </div>
                        <span></span> 
                        <div className={styles.searchItemLocation}>
                          <Image src={iconMapPin} priority={true} placeholder='empty' alt='' width={24} height={24}/>              
                          <p>2.5 miles</p>                            
                        </div>
                      </div>         
                      <Link href="#" className={styles.searchItemLinks}>  
                        View Details
                        <svg width={20} height={20} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path className={styles.searchItemPathIcon} d="M3.125 10H16.875" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path className={styles.searchItemPathIcon} d="M11.25 4.375L16.875 10L11.25 15.625" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </Link>
                    </div>       
                  </Link>
                  <Link href="#" className={styles.searchItem}>
                    <Image src={salonSix} priority={true} alt='' width={150} height={150}/>       
                    <div className={styles.searchItemWrapper}>     
                      <div className={styles.searchItemContent}>
                        <h4>Nails Art NYC</h4>
                        <p>16 Newgate Street, United Kingdom</p>
                      </div>       
                      <div className={styles.searchItemRatingLocation}>
                        <div className={styles.searchItemRating}>
                          <Image src={iconStar} priority={true} placeholder='empty' alt='' width={24} height={24}/>                   
                          <p>5.0</p>          
                        </div>
                        <span></span> 
                        <div className={styles.searchItemLocation}>
                          <Image src={iconMapPin} priority={true} placeholder='empty' alt='' width={24} height={24}/>              
                          <p>2.5 miles</p>                            
                        </div>
                      </div>      
                      <Link href="#" className={styles.searchItemLinks}>  
                        View Details
                        <svg width={20} height={20} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path className={styles.searchItemPathIcon} d="M3.125 10H16.875" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path className={styles.searchItemPathIcon} d="M11.25 4.375L16.875 10L11.25 15.625" stroke="#162238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </Link>
                    </div>      
                  </Link>
                </div>
              </div>
              {/* -- End Of : Section Search  -- */}
            </Col>
          </Row>
        </Container>
        
        {/* -- Start Of : Section Maps  -- */}
        <div className={styles.maps}>
          <iframe className={styles.mapsIframe} src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d151986.85005373548!2d-2.3882685722106!3d53.47213208276878!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487a4d4c5226f5db%3A0xd9be143804fe6baa!2sManchester%2C%20UK!5e0!3m2!1sen!2ssg!4v1688143129240!5m2!1sen!2ssg" width={600} height={870} style={{border: 0}} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
        {/* -- End Of : Section Maps  -- */}

      </section>
      {/* -- End Of : Section Main  -- */}
    </InnerLayout>
  )
}

export default Page