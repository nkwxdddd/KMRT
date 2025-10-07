import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
// Import the CSS module for styling
import styles from '../styles/subs.module.css' 


const Subs = () => {
  return (
    <div className={styles.subsContainer}>
        <div className={styles.subsBox}>
            <div className={styles.subsImage}>
                <Image src="/assets/pic1.jpg" alt="Subscription Image" height={500} width={500} className={styles.subsImg} />
            </div>

            <div className={styles.subsContent}>
                <Image src="/assets/pic2.jpg" alt="Subscription Icon" height={500} width={500} className={styles.subsImg} />
                <h2>Subscribe to our Newsletter</h2>
                <p>Stay up to date with the newsletter!  News and developments regarding disruptions, 
                   competitions with special rates, entertaining hints and techniques, and an inside peek.
                </p>
                <div className={styles.subsBtnContainer}>
                  <Link href="/subscribe" className={styles.subsButton}>
                     Subscribe Now
                  </Link>
                </div>
                
            </div>
        </div>
      
    </div>
  )
}

export default Subs
