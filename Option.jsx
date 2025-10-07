import React from 'react'
import Link from 'next/link';
import styles from '../styles/option.module.css' // Assuming you have a CSS module for style


const Option = () => {
  return (
    <div className={styles.opt_Container}>
        <h2>Additional choices for your trip</h2>
        
        <div className={styles.optBox}>
            <div className={styles.optContent1}>
              <div className={styles.optDesc}>
                <h4>Timetable</h4>
                <span>Examine the stop's timetable.</span>
                <div className={styles.optBtnContainer}>
                  {/* Assuming you want to link to a page named Times.jsx */}
                  <Link href="/time">
                    <button className={styles.optBtn}>Click here</button>
                  </Link>
                </div>
              </div>
               
            </div>

            <div className={styles.optContent2}>
               <div className={styles.optDesc}>
                  <h4>Maps and places</h4>
                  <span>Locate the line maps in the PDF.</span>

                  <div className={styles.optBtnContainer}>
                    {/* Assuming you want to link to a PDF file named MetroMap.pdf */}
                    <a href="/files/MetroMap.pdf" download>
                      <button className={styles.optBtn}>Download</button>
                    </a>
                  </div>
                  
               </div>
            </div>

            <div className={styles.optContent3}>
               <div className={styles.optDesc}>
                 <h4>User Manual</h4>
                 <span>Metro culture and system,Benefits.</span>

                  {/* Assuming you want to link to a page named Manual.jsx */}
                  <div className={styles.optBtnContainer}>
                    <Link href="/manual">
                      <button className={styles.optBtn}>Click here</button>
                    </Link>
                  </div>
               </div>
            </div>
        </div>
      
    </div>
  )
}

export default Option
