import React from 'react';
import styles from '../page.module.scss';

const ServiceSkeleton = () => {
  return (
    <div className={`${styles.serviceCard}`} style={{ opacity: 0.7 }}>
      <div className={`${styles.serviceCardHeader}`}>
        <div className={`${styles.serviceCardHeaderBG}`} style={{ backgroundColor: '#f0f0f0' }} />
        <div className={styles.serviceCardHeaderTitle}>
          <div style={{ width: 24, height: 24, backgroundColor: '#ddd', borderRadius: '50%' }} />
          <div style={{ width: 150, height: 20, backgroundColor: '#ddd', borderRadius: 4 }} />
        </div>
        <div style={{ width: 24, height: 24, backgroundColor: '#ddd', borderRadius: 4 }} />
      </div>
      <div className={`${styles.serviceCardGroup}`}>
        {/* Placeholder untuk 3 services */}
        {Array.from({ length: 3 }).map((_, index) => (
          <React.Fragment key={index}>
            {index !== 0 && <div className={`${styles.divider}`} />}
            <div className={`${styles.serviceCardItem}`}>
              <div className={`${styles.serviceCardItemContent}`}>
                <div style={{ width: 200, height: 20, backgroundColor: '#ddd', borderRadius: 4 }} />
                <div className={`${styles.serviceCardItemPriceAndStaff}`}>
                  <div style={{ width: 50, height: 16, backgroundColor: '#ddd', borderRadius: 4 }} />
                </div>
              </div>
              <div style={{ width: 20, height: 20, backgroundColor: '#ddd', borderRadius: 4 }} />
            </div>
          </React.Fragment>
        ))}
      </div>
      <div style={{ width: '100%', height: 40, backgroundColor: '#ddd', borderRadius: 8, marginTop: 16 }} />
    </div>
  );
};

export default ServiceSkeleton;
