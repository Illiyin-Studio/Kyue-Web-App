'use client';
import React, { useEffect, useState } from 'react';
import InnerLayout from '../components/layout';
import { Button, Container, Row, Col, Form } from 'react-bootstrap';
import Image from 'next/image';
import Link from 'next/link';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

import Slider, { Settings } from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

import styles from './page.module.scss';
import titlePattern from '@/assets/images/pattern/homepage-hero-pattern-4.png';
import heroPattern from '@/assets/images/pattern/homepage-hero-pattern-big.png';
import heroIllustration from '@/assets/images/illustration/homepage-hero-illustration.png';
import IconMore from '@/assets/images/icons/icon-more.svg';
import IconStar from '@/assets/images/icons/icon-star.svg';
import IconStar16 from '@/assets/images/icons/icon-star-16.svg';
import IconMapPin16 from '@/assets/images/icons/icon-map-pin-v2-16.svg';
import IconMapPin from '@/assets/images/icons/icon-map-pin-v2.svg';
import salonOne from '@/assets/images/placeholder.png';
import { Metadata } from 'next';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { callAPI } from '@/lib/axiosHelper';
import useFetch from '@/hooks/useFetch';
import SearchForm from './components/search';

function NextArrow(props: { className?: string; onClick?: () => void }) {
  const { className, onClick } = props;
  return (
    <div className={`${className} ${styles.slickArrow} ${styles.slickNext}`} onClick={onClick}>
      <svg width='24' height='24' viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg'>
        <path d='M9 4.5L16.5 12L9 19.5' stroke='#162238' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'></path>
      </svg>
    </div>
  );
}

function PrevArrow(props: { className?: string; onClick?: () => void }) {
  const { className, onClick } = props;
  return (
    <div className={`${className} ${styles.slickArrow} ${styles.slickPrev}`} onClick={onClick}>
      <svg width='24' height='24' viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg'>
        <path d='M15 19.5L7.5 12L15 4.5' stroke='#162238' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'></path>
      </svg>
    </div>
  );
}

export const metadata: Metadata = {
  title: '...',
  description: '...',
};

const Page = () => {
  const router = useRouter();
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [location, setLocation] = useState<any>();
  const [popularNearYou, setPopularNearYou] = useState<any[]>([]);
  const [topRated, setTopRated] = useState<any[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<any[]>([]);
  const [recentlyViewedStorage, setRecentlyViewedStorage] = useState<any[]>([]);

  // lazy and skeleton loading
  const [isPopularLoading, setIsPopularLoading] = useState<boolean>(true);
  const [isTopRatedLoading, setIsTopRatedLoading] = useState<boolean>(true);
  const [isRecentlyViewedLoading, setIsRecentlyViewedLoading] = useState<boolean>(true);

  const { data: session, status } = useSession();

  useEffect(() => {
    if (session?.user.role === 'provider') router.replace('/provider');
    if (status === 'authenticated') setIsLoggedIn(true);
  }, [session, router, status]);

  useEffect(() => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(({ coords }) => {
        const { latitude, longitude } = coords;
        setLocation({ latitude, longitude });
        localStorage.setItem('location', JSON.stringify({ latitude, longitude }));
      });
    }
    if (process.env.NODE_ENV === 'production') {
      var botPattern = "(googlebot\/|bot|Googlebot-Mobile|Googlebot-Image|Google favicon|Mediapartners-Google|bingbot|slurp|java|wget|curl|Commons-HttpClient|Python-urllib|libwww|httpunit|nutch|phpcrawl|msnbot|jyxobot|FAST-WebCrawler|FAST Enterprise Crawler|biglotron|teoma|convera|seekbot|gigablast|exabot|ngbot|ia_archiver|GingerCrawler|webmon |httrack|webcrawler|grub.org|UsineNouvelleCrawler|antibot|netresearchserver|speedy|fluffy|bibnum.bnf|findlink|msrbot|panscient|yacybot|AISearchBot|IOI|ips-agent|tagoobot|MJ12bot|dotbot|woriobot|yanga|buzzbot|mlbot|yandexbot|purebot|Linguee Bot|Voyager|CyberPatrol|voilabot|baiduspider|citeseerxbot|spbot|twengabot|postrank|turnitinbot|scribdbot|page2rss|sitebot|linkdex|Adidxbot|blekkobot|ezooms|dotbot|Mail.RU_Bot|discobot|heritrix|findthatfile|europarchive.org|NerdByNature.Bot|sistrix crawler|ahrefsbot|Aboundex|domaincrawler|wbsearchbot|summify|ccbot|edisterbot|seznambot|ec2linkfinder|gslfbot|aihitbot|intelium_bot|facebookexternalhit|yeti|RetrevoPageAnalyzer|lb-spider|sogou|lssbot|careerbot|wotbox|wocbot|ichiro|DuckDuckBot|lssrocketcrawler|drupact|webcompanycrawler|acoonbot|openindexspider|gnam gnam spider|web-archive-net.com.bot|backlinkcrawler|coccoc|integromedb|content crawler spider|toplistbot|seokicks-robot|it2media-domain-crawler|ip-web-crawler.com|siteexplorer.info|elisabot|proximic|changedetection|blexbot|arabot|WeSEE:Search|niki-bot|CrystalSemanticsBot|rogerbot|360Spider|psbot|InterfaxScanBot|Lipperhey SEO Service|CC Metadata Scaper|g00g1e.net|GrapeshotCrawler|urlappendbot|brainobot|fr-crawler|binlar|SimpleCrawler|Livelapbot|Twitterbot|cXensebot|smtbot|bnf.fr_bot|A6-Indexer|ADmantX|Facebot|Twitterbot|OrangeBot|memorybot|AdvBot|MegaIndex|SemanticScholarBot|ltx71|nerdybot|xovibot|BUbiNG|Qwantify|archive.org_bot|Applebot|TweetmemeBot|crawler4j|findxbot|SemrushBot|yoozBot|lipperhey|y!j-asr|Domain Re-Animator Bot|AddThis)";
      var re = new RegExp(botPattern, 'i');
      var userAgent = navigator.userAgent;
      // if (!re.test(userAgent)) {
      //   const timer = setTimeout(() => {
      //     router.push('/provider');
      //   }, 3000);
      // }
    }

    saveRecentlyViewed();
  }, []);

  const { ok: categoriesOk, loading: isCategoriesLoading, data: categories } = useFetch('/homepage/list-categories', 'GET');

  useEffect(() => {
    if (location) {
      retrievePopularNearYou(location);
      retrieveTopRated(location);
    }
  }, [location]);

  useEffect(() => {
    if (location && recentlyViewedStorage.length > 0) {
      retrieveRecentlyViewed(location, recentlyViewedStorage);
    }
  }, [recentlyViewedStorage, location]);

  const retrievePopularNearYou = async (loc: any) => {
    setIsPopularLoading(true);
    const payload = {
      lat: loc.latitude,
      lng: loc.longitude,
      limit: 8,
    };

    const { status, data: result, ok, error } = await callAPI('/homepage/popular-near-you', 'POST', payload);

    if (ok && result && Array.isArray(result)) {
      setPopularNearYou(result);
    } else {
      setPopularNearYou([]);
    }

    setIsPopularLoading(false);
  };

  const retrieveTopRated = async (loc: any) => {
    setIsTopRatedLoading(true);
    const payload = {
      lat: loc.latitude,
      lng: loc.longitude,
      limit: 6,
    };

    const { status, data: result, ok, error } = await callAPI('/homepage/top-rated', 'POST', payload);

    if (result && Array.isArray(result)) {
      setTopRated(result);
    } else {
      setTopRated([]);
    }

    setIsTopRatedLoading(false);
  };

  const retrieveRecentlyViewed = async (loc: any, rec: any) => {
    setIsRecentlyViewedLoading(true);
    const payload = {
      lat: loc.latitude,
      lng: loc.longitude,
      id_partner: rec,
    };

    const { status, data: result, ok, error } = await callAPI('/homepage/recently-viewed', 'POST', payload);

    if (result && Array.isArray(result)) {
      setRecentlyViewed(result);
    } else {
      setRecentlyViewed([]);
    }

    setIsRecentlyViewedLoading(false);
  };

  const saveRecentlyViewed = (newViewed: number = 0) => {
    const storageRecentlyViewed = localStorage.getItem('recentlyViewed');
    if (storageRecentlyViewed === 'undefined') {
      localStorage.removeItem('recentlyViewed');
      return;
    }

    if (storageRecentlyViewed) {
      setRecentlyViewedStorage(JSON.parse(storageRecentlyViewed));
    }

    if (newViewed !== 0) {
      if (!storageRecentlyViewed) {
        const arrayStorageRecent = [newViewed];
        localStorage.setItem('recentlyViewed', JSON.stringify(arrayStorageRecent));
        setRecentlyViewedStorage(arrayStorageRecent);
      } else {
        let arrayStorageRecent = JSON.parse(storageRecentlyViewed);
        const indexRecentViewed = arrayStorageRecent.indexOf(newViewed);

        if (indexRecentViewed !== -1) {
          arrayStorageRecent.splice(indexRecentViewed, 1);
        }

        arrayStorageRecent = [newViewed, ...arrayStorageRecent];
        localStorage.setItem('recentlyViewed', JSON.stringify(arrayStorageRecent));
        setRecentlyViewedStorage(arrayStorageRecent);
      }
    }
  };

  const sliderPopular: Settings = {
    arrows: true,
    infinite: popularNearYou && popularNearYou.length >= 4,
    lazyLoad: 'ondemand',
    speed: 500,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    slidesToShow: 4,
    slidesToScroll: 4,
    adaptiveHeight: true,
    responsive: [
      {
        breakpoint: 1440,
        settings: {
          arrows: true,
          infinite: popularNearYou && popularNearYou.length >= 4,
          slidesToShow: 4,
          slidesToScroll: 4,
          variableWidth: true,
        },
      },
    ],
  };

  const sliderTopRated: Settings = {
    arrows: true,
    infinite: topRated && topRated.length >= 3,
    lazyLoad: 'ondemand',
    speed: 500,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    slidesToShow: 3,
    slidesToScroll: 3,
    adaptiveHeight: true,
    responsive: [
      {
        breakpoint: 1440,
        settings: {
          arrows: true,
          infinite: topRated && topRated.length >= 3,
          slidesToShow: 3,
          slidesToScroll: 3,
          variableWidth: true,
        },
      },
    ],
  };

  const SkeletonPopularItem = () => {
    return (
      <div className={styles.popularSlideItem}>
        <div className={`${styles.popularSlideItemImg} ${styles.skeleton}`}></div>
        <div className={styles.slideItemContent}>
          <h4 className={styles.skeleton}></h4>
          <p className={styles.skeleton}></p>
        </div>
        <div className={styles.slideItemRatingLocation}>
          <div className={styles.slideItemRating}>
            <IconStar className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStar}`} />
            <p className={styles.skeleton}></p>
          </div>
          <span></span>
          <div className={styles.slideItemLocation}>
            <IconMapPin className={`svgr-icon ${styles.itemIconSrc} ${styles.IconMapPin}`} />
            <p className={styles.skeleton}></p>
          </div>
        </div>
      </div>
    );
  };

  const SkeletonTopRatedItem = () => {
    return (
      <div className={styles.topRatedSlideItem}>
        <div className={`${styles.skeleton} ${styles.skeletonCircle}`}></div>
        <div className={styles.slideItemWrapper}>
          <div className={styles.slideItemContent}>
            <h4 className={styles.skeleton}></h4>
            <p className={styles.skeleton}></p>
          </div>
          <div className={styles.slideItemRatingLocation}>
            <div className={styles.slideItemRating}>
              <IconStar16 className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStar16}`} />
              <p className={styles.skeleton}></p>
            </div>
            <span></span>
            <div className={styles.slideItemLocation}>
              <IconMapPin16 className={`svgr-icon ${styles.itemIconSrc} ${styles.IconMapPin16}`} />
              <p className={styles.skeleton}></p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const SkeletonRecentViewItem = () => {
    return (
      <div className={styles.recentViewItem}>
        <div className={`${styles.recentViewItemImg} ${styles.skeleton}`}></div>
        <div className={styles.ItemContent}>
          <h4 className={styles.skeleton}></h4>
          <p className={styles.skeleton}></p>
        </div>
        <div className={styles.ItemRatingLocation}>
          <div className={styles.ItemRating}>
            <IconStar className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStar}`} />
            <p className={styles.skeleton}></p>
          </div>
          <span></span>
          <div className={styles.ItemLocation}>
            <IconMapPin className={`svgr-icon ${styles.itemIconSrc} ${styles.IconMapPin}`} />
            <p className={styles.skeleton}></p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <InnerLayout isAdmin={false} isLoggedIn={isLoggedIn}>
      {/* -- Start Of : Section Hero  -- */}
      <section className={styles.hero}>
        <div className={styles.heroBackground}></div>
        <div className={styles.heroPattern}>
          <Image className={styles.heroPatternSrc} src={heroPattern} loading="lazy" placeholder='empty' alt='' width={714.78} height={529} />
        </div>
        <Container className={styles.heroContainer}>
          <Row className={styles.heroRow}>
            <Col xs={12} className={styles.heroContentCol}>
              <h1 className={styles.heroTitle}>
                The Complete <span>booking solution</span>
                <Image className={styles.heroTitlePattern} src={titlePattern} priority={false} loading="lazy" placeholder='empty' alt='' width={488} height={14.97} />
              </h1>
              <p className={styles.heroDesc}>Find and book appointments for beauty, wellness & fitness services.</p>
              <SearchForm />
            </Col>
            <Col xs={12} className={styles.heroFeatureCol}>
              {isCategoriesLoading ? (
                Array.from({ length: 8 }).map((_, index) => (
                  <div className={styles.featureItem} key={index}>
                    <div className={styles.featureItemIcon}>
                      <Skeleton circle width={40} height={40} />
                    </div>
                    <Skeleton width={80} height={20} />
                  </div>
                ))
              ) : (
                <>
                  {categoriesOk &&
                    categories?.slice(0, 8).map((item: any, index: number) => (
                      <Link href={`/salons/category/${item?.uuid}`} className={styles.featureItem} key={index}>
                        <div className={styles.featureItemIcon}>
                          <Image
                            className={`svgr-icon ${styles.featureItemIconSrc} ${styles.IconHaircut}`}
                            src={item?.icon}
                            loading="lazy"
                            alt={item?.category ?? 'Category'}
                            width={100}
                            height={100}
                          />
                        </div>
                        <p>{item?.category ?? 'Category'}</p>
                      </Link>
                    ))}
                  {categories && categories.length > 8 && (
                    <Link href='/salons' className={styles.featureItem}>
                      <div className={styles.featureItemIcon}>
                        <IconMore className={`svgr-icon ${styles.featureItemIconSrc} ${styles.IconMore}`} />
                      </div>
                      <p>More</p>
                    </Link>
                  )}
                </>
              )}
            </Col>
          </Row>
        </Container>
      </section>
      {/* -- End Of : Section Hero  -- */}

      {/* -- Start Of : Section Popular  -- */}
      <section className={styles.popular}>
        <Container className={styles.popularContainer}>
          <Row className={styles.popularRow}>
            <Col xs={12} className={styles.popularContentCol}>
              <div className={styles.popularHeader}>
                <h3 className={styles.popularTitle}>Popular Near You</h3>
                <Link href='/salons' className={styles.popularViewAll}>
                  View All
                </Link>
              </div>
              <div className={`${'slickHomepage'} ${styles.popularSlideWrapper}`}>
                <Slider {...sliderPopular}>
                  {isPopularLoading ? (
                    Array.from({ length: 8 }, (_, index) => (
                      <div key={index}>
                        <SkeletonPopularItem />
                      </div>
                    ))
                  ) : popularNearYou && popularNearYou.length > 0 ? (
                    popularNearYou.map((item: any, index: number) => (
                      <Link
                        onClick={() => saveRecentlyViewed(item?.id_partner)}
                        href={`/salon/${item?.uuid}`}
                        className={styles.popularSlideItem}
                        key={index}
                      >
                        <Image
                          className={styles.popularSlideItemImg}
                          src={item?.profile_icon ?? salonOne}
                          loading="lazy"
                          alt={item?.company_name ?? 'Salon'}
                          width={256}
                          height={210}
                        />
                        <div className={styles.slideItemContent}>
                          <h4>{item?.company_name ?? 'Unnamed Salon'}</h4>
                          <p>{item?.address ?? 'No address'}</p>
                        </div>
                        <div className={styles.slideItemRatingLocation}>
                          <div className={styles.slideItemRating}>
                            <IconStar className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStar}`} />
                            <p>{item?.star_rating ? item.star_rating.toFixed(1) : '0.0'}</p>
                          </div>
                          <span></span>
                          <div className={styles.slideItemLocation}>
                            <IconMapPin className={`svgr-icon ${styles.itemIconSrc} ${styles.IconMapPin}`} />
                            <p>{item?.distance ? item.distance.toFixed(2) : '0.00'} miles</p>
                          </div>
                        </div>
                      </Link>
                    ))
                  ) : (
                    <div className={styles.emptyState}>
                      <p>No popular salons found nearby.</p>
                    </div>
                  )}
                </Slider>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
      {/* -- End Of : Section Popular  -- */}

      {/* -- Start Of : Section Top Rated  -- */}
      <section className={styles.topRated}>
        <Container className={styles.topRatedContainer}>
          <Row className={styles.topRatedRow}>
            <Col xs={12} className={styles.topRatedContentCol}>
              <div className={styles.topRatedHeader}>
                <h3 className={styles.topRatedTitle}>Top Rated</h3>
                <Link href='/salons' className={styles.topRatedViewAll}>
                  View All
                </Link>
              </div>
              <div className={`${'slickHomepage'} ${styles.topRatedSlideWrapper}`}>
                <Slider {...sliderTopRated}>
                  {isTopRatedLoading ? (
                    Array.from({ length: 6 }, (_, index) => (
                      <div key={index}>
                        <SkeletonTopRatedItem />
                      </div>
                    ))
                  ) : topRated && topRated.length > 0 ? (
                    topRated.map((item: any, index: number) => (
                      <Link
                        onClick={() => saveRecentlyViewed(item?.id_partner)}
                        href={`/salon/${item?.uuid}`}
                        className={styles.topRatedSlideItem}
                        key={index}
                      >
                        <Image
                          src={item?.profile_icon ?? salonOne}
                          loading="lazy"
                          alt={item?.company_name ?? 'Salon'}
                          width={100}
                          height={100}
                        />
                        <div className={styles.slideItemWrapper}>
                          <div className={styles.slideItemContent}>
                            <h4>{item?.company_name ?? 'Unnamed Salon'}</h4>
                            <p>{item?.address ?? 'No address'}</p>
                          </div>
                          <div className={styles.slideItemRatingLocation}>
                            <div className={styles.slideItemRating}>
                              <IconStar16 className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStar16}`} />
                              <p>{item?.star_rating ? item.star_rating.toFixed(1) : '0.0'}</p>
                            </div>
                            <span></span>
                            <div className={styles.slideItemLocation}>
                              <IconMapPin16 className={`svgr-icon ${styles.itemIconSrc} ${styles.IconMapPin16}`} />
                              <p>{item?.distance ? item.distance.toFixed(2) : '0.00'} miles</p>
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))
                  ) : (
                    <div className={styles.emptyState}>
                      <p>No top rated salons found nearby.</p>
                    </div>
                  )}
                </Slider>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
      {/* -- End Of : Section Top Rated  -- */}

      {/* -- Start Of : Section RecentView  -- */}
      <section className={styles.recentView}>
        <Container className={styles.recentViewContainer}>
          <Row className={styles.recentViewRow}>
            <Col xs={12} className={styles.recentViewContentCol}>
              <div className={styles.recentViewHeader}>
                <h3 className={styles.recentViewTitle}>Recently Viewed</h3>
              </div>
              <div className={styles.recentViewWrapper}>
                {isRecentlyViewedLoading ? (
                  Array.from({ length: 4 }, (_, index) => (
                    <SkeletonRecentViewItem key={index} />
                  ))
                ) : recentlyViewed && recentlyViewed.length > 0 ? (
                  recentlyViewed.slice(0, 4).map((item: any, index: number) => (
                    <Link
                      onClick={() => saveRecentlyViewed(item?.id_partner)}
                      href={`/salon/${item?.uuid}`}
                      className={styles.recentViewItem}
                      key={index}
                    >
                      <Image
                        className={styles.recentViewItemImg}
                        src={item?.profile_icon ?? salonOne}
                        loading="lazy"
                        alt={item?.company_name ?? 'Salon'}
                        width={256}
                        height={210}
                      />
                      <div className={styles.ItemContent}>
                        <h4>{item?.company_name ?? 'Unnamed Salon'}</h4>
                        <p>{item?.address ?? 'No address'}</p>
                      </div>
                      <div className={styles.ItemRatingLocation}>
                        <div className={styles.ItemRating}>
                          <IconStar className={`svgr-icon ${styles.itemIconSrc} ${styles.IconStar}`} />
                          <p>{item?.star_rating ? item.star_rating.toFixed(1) : '0.0'}</p>
                        </div>
                        <span></span>
                        <div className={styles.ItemLocation}>
                          <IconMapPin className={`svgr-icon ${styles.itemIconSrc} ${styles.IconMapPin}`} />
                          <p>{item?.distance ? item.distance.toFixed(2) : '0.00'} miles</p>
                        </div>
                      </div>
                    </Link>
                  ))
                ) : (
                  <p className={styles.recentViewEmpty}>Visit our salons to discover and avail of the best deals!</p>
                )}
              </div>
            </Col>
          </Row>
        </Container>
      </section>
      {/* -- End Of : Section RecentView  -- */}
    </InnerLayout>
  );
};

export default Page;
