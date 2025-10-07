import React from 'react'
import Image from 'next/image'
import styles from '../styles/visit.module.css' // Assuming you have a CSS module for style


const Visit = () => {
  return (
    <div className={styles.visitContainer}>

      <div className={styles.visitBox}>

        <div className={styles.visContent}>

          <div className={styles.Visbtn}>
            <a href='https://www.ambardcusa.org/invest-in-the-drc/industries/tourism/'>
              Know More
            </a>
          </div>

          <div className={styles.visText}>
            <p>
              Going to Kinshasa?  Discover helpful information for your visit.
            </p>
            <span className={styles.visShine}>Kinshasa Mboka Elengi</span>
          </div>

        </div>

        <div className={styles.visImg}>
          <Image src="/assets/Hilton.jpg" height={210} width={210}  alt='img' className={styles.kinImg}/>
        </div>


      </div>
      
    </div>
  )
}

export default Visit
