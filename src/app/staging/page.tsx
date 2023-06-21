'use client'
import { Button, Container, Row, Col, Form } from 'react-bootstrap'
import Image from 'next/image'
import Link from 'next/link'

import styles from './page.module.scss'
import titlePattern from '@/assets/images/pattern/homepage-hero-pattern-4.png'
import heroPattern from '@/assets/images/pattern/homepage-hero-pattern-big.png'
import heroIllustration from '@/assets/images/illustration/homepage-hero-illustration.png'
import iconHaircut from '@/assets/images/icons/icon-haircut.svg'
import iconNails from '@/assets/images/icons/icon-nails.svg'
import iconWaxing from '@/assets/images/icons/icon-waxing.svg'
import iconBeauty from '@/assets/images/icons/icon-beauty.svg'
import iconBarbershop from '@/assets/images/icons/icon-barbershop.svg'
import iconEyebrows from '@/assets/images/icons/icon-eyebrows.svg'
import iconMassage from '@/assets/images/icons/icon-massage.svg'
import iconGym from '@/assets/images/icons/icon-gym.svg'
import iconMore from '@/assets/images/icons/icon-more.svg'

const Page = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.heroBackground}>
      </div>
      <div className={styles.heroPattern}>
        <Image className={styles.heroPatternSrc} src={heroPattern} priority={false} placeholder='empty' alt='' width={714.78} height={529}/>               
      </div>
      <div className={styles.heroIllustration}>
        <Image className={styles.heroIllustrationSrc} src={heroIllustration} priority={false} placeholder='empty' alt='Hero Illustration' width={548.61} height={623.42}/>               
      </div>
      <Container className={styles.heroContainer}>
        <Row className={styles.heroRow}>
          <Col xs={12} className={styles.heroContentCol}>
            <h1 className={styles.heroTitle}>The Complete <span>booking solution</span>
            <Image className={styles.heroTitlePattern} src={titlePattern} priority={false} placeholder='empty' alt='' width={488} height={14.97}/>               
            </h1>
            <p className={styles.heroDesc}>Find and book appointments for beauty, wellness & freelance services.</p>
            <form className={styles.heroForm}>
              
              <div className={styles.heroTextWrapper}>
                <svg className={styles.heroTextIcon} width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9.0625 15.625C12.6869 15.625 15.625 12.6869 15.625 9.0625C15.625 5.43813 12.6869 2.5 9.0625 2.5C5.43813 2.5 2.5 5.43813 2.5 9.0625C2.5 12.6869 5.43813 15.625 9.0625 15.625Z" stroke="#162238" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M13.7031 13.7031L17.5 17.5" stroke="#162238" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <input className={styles.heroFormText} type="text" name="place" id="place" placeholder='What are you looking for?'/>
              </div>
              <span></span>
              <div className={styles.heroSelectWrapper}>
                <svg className={styles.heroSelectIcon} width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 10.625C11.3807 10.625 12.5 9.50571 12.5 8.125C12.5 6.74429 11.3807 5.625 10 5.625C8.61929 5.625 7.5 6.74429 7.5 8.125C7.5 9.50571 8.61929 10.625 10 10.625Z" stroke="#66C1EE" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M16.25 8.125C16.25 13.75 10 18.125 10 18.125C10 18.125 3.75 13.75 3.75 8.125C3.75 6.4674 4.40848 4.87769 5.58058 3.70558C6.75269 2.53348 8.3424 1.875 10 1.875C11.6576 1.875 13.2473 2.53348 14.4194 3.70558C15.5915 4.87769 16.25 6.4674 16.25 8.125V8.125Z" stroke="#66C1EE" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <Form.Select className={styles.heroFormSelect} aria-label="location">
                  <option value="Manchester, UK">Manchester, UK</option>
                  <option value="London, UK">London, UK</option>
                  <option value="Liverpool, UK">Liverpool, UK</option>
                  <option value="Birmingham, UK">Birmingham, UK</option>
                </Form.Select>
                <svg className={styles.heroSelectIconDown} width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9.75 4.5L6 8.25L2.25 4.5" stroke="#162238" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
            </form>
          </Col>
          <Col xs={12} className={styles.heroFeatureCol}>
            <Link href="#" className={styles.featureItem}>
              <div className={styles.featureItemIcon}>
                <Image className={styles.featureItemIconSrc} src={iconHaircut} priority={false} placeholder='empty' alt='Icon' width={40} height={40}/>  
              </div>
              <p>Hair Cut</p>
            </Link>
            <Link href="#" className={styles.featureItem}>
              <div className={styles.featureItemIcon}>
                <Image className={styles.featureItemIconSrc} src={iconNails} priority={false} placeholder='empty' alt='Icon' width={40} height={40}/>  
              </div>
              <p>Nails</p>
            </Link>
            <Link href="#" className={styles.featureItem}>
              <div className={styles.featureItemIcon}>
                <Image className={styles.featureItemIconSrc} src={iconWaxing} priority={false} placeholder='empty' alt='Icon' width={40} height={40}/>  
              </div>
              <p>Waxing</p>
            </Link>
            <Link href="#" className={styles.featureItem}>
              <div className={styles.featureItemIcon}>
                <Image className={styles.featureItemIconSrc} src={iconBeauty} priority={false} placeholder='empty' alt='Icon' width={40} height={40}/>  
              </div>
              <p>Beauty</p>
            </Link>
            <Link href="#" className={styles.featureItem}>
              <div className={styles.featureItemIcon}>
                <Image className={styles.featureItemIconSrc} src={iconBarbershop} priority={false} placeholder='empty' alt='Icon' width={40} height={40}/>  
              </div>
              <p>Barbershop</p>
            </Link>
            <Link href="#" className={styles.featureItem}>
              <div className={styles.featureItemIcon}>
                <Image className={styles.featureItemIconSrc} src={iconEyebrows} priority={false} placeholder='empty' alt='Icon' width={40} height={40}/>  
              </div>
              <p>Eyebrows</p>
            </Link>
            <Link href="#" className={styles.featureItem}>
              <div className={styles.featureItemIcon}>
                <Image className={styles.featureItemIconSrc} src={iconMassage} priority={false} placeholder='empty' alt='Icon' width={40} height={40}/>  
              </div>
              <p>Massage</p>
            </Link>
            <Link href="#" className={styles.featureItem}>
              <div className={styles.featureItemIcon}>
                <Image className={styles.featureItemIconSrc} src={iconGym} priority={false} placeholder='empty' alt='Icon' width={40} height={40}/>  
              </div>
              <p>Gym</p>
            </Link>
            <Link href="#" className={styles.featureItem}>
              <div className={styles.featureItemIcon}>
                <Image className={styles.featureItemIconSrc} src={iconMore} priority={false} placeholder='empty' alt='Icon' width={40} height={40}/>  
              </div>
              <p>More</p>
            </Link>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default Page