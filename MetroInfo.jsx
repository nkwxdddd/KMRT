import React from 'react'
import Image from 'next/image'
import Link from 'next/link';
import styles from '../styles/metroinfo.module.css'         // Assuming you have a CSS module for style


const metroInfo = () => {
  return (
    <div className={styles.metroInfoContainer}>
      <div  className={styles.metroInfoBox}>
          <div className={styles.metroInfoHeader}>
              <Link href="/info" className={styles.backLink}>
                    Every Metro Info
              </Link>
          </div>
          <div className={styles.metroInfoContent}>
               <div className={styles.metroInfoTitle}>
                  <p>All traffic information </p>
               </div>
               <div className={styles.metroInfoImage}>
                 <Image src="/assets/road-work.png" alt="Metro Image" width={80} height={80} />
               </div>
           </div>
       </div>
    </div>

  )
}

export default metroInfo
