import React from 'react'
import  Image from 'next/image'
import styles from '../styles/overview.module.css' // Assuming you have a CSS module for style
import Link from 'next/link'; // Import Link for navigation 




const Overview = () => {
  return (
    <div className={styles.mainContainer}>
      <div className={styles.mainContent}>

        {/*---------------Content1------------ */}

        <Link href='/Info' className={styles.ContentLink}>
           <div className={styles.Contentbox}>
              <div className={styles.overText}>
                <h4 className={styles.overTitle}>
                    Tickets
                </h4>
                <span> Grab Your Ticket for occasional travelers</span>
              </div>

              <div className={styles.overIcon}>
                <Image src="/assets/icons/tickets.png"  height={100}  width={100}  alt="ticket" />
              </div>
           </div>
        </Link>

        {/*---------------End of content1-------- */}


        {/*---------------content2-----------------*/}

        <a href='https://tcc-metrokin.com/' >
          <div className={styles.Contentbox}>
              <div className={styles.overText}>
                <h4 className={styles.overTitle}>
                    Traffic News
                </h4>
                <span>Verify if everything is good  on your line</span>
              </div>

              <div className={styles.overIcon}>
                <Image src="/assets/icons/news.png"  height={100}  width={100}  alt="ticket" />
              </div>
           </div>
        </a>

        {/*---------------End of content2--------- */} 
      </div>
        
      
    </div>
  )
}

export default Overview
