import React from 'react'
import styles from '../styles/free.module.css' // Assuming you have a CSS module for styles

const Freepass = () => {
  return (
    <div className={styles.freepassContainer}>
       
        <div className={styles.freepassContent}>
            <div className={styles.freepassText}>


              <h2>One Pass, Endless Journeys</h2>

              <p>Unlock the world of travel with our exclusive KMRT pass! Enjoy unlimited access to a variety of destinations, experiences, and adventures. Whether you're a seasoned traveler or just starting your journey, 
                our KMRT pass is your ticket to explore new horizons.</p>
              <span>Sign up now and embark on a journey of a lifetime!</span>

              <div className={styles.linkContainer}>
                <a href='/pass' className={styles.freepassLink}>Get Your KMRT Pass</a>
              </div>
            </div>
            <div className={styles.freepassImage}>
              <img src="/assets/metro pass.jpg" alt="Free Pass" className={styles.imgPass}/>
            </div>
        </div>
        
    </div>
  )
}

export default Freepass
