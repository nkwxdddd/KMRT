'use client';
// This line is necessary for Next.js to treat this file as a client component

import React from 'react'
import Image from 'next/image'
import styles from '../styles/nav.module.css';
// Importing CSS module for styling
import { useState } from 'react';                          // Importing useState hook for managing state
import Link from 'next/link';

const Navbar = () => {
  // State to manage the mobile menu toggle
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  // Function to toggle the mobile menu

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };
  


  return (
    <div>
        <nav className={styles.navbar} >
            <a href="/">
                <Image src="/assets/logometro.png" alt="Logo" width={100} height={100} className={styles.logo_brand} 
                  priority={true} />
            </a>

            <ul className={`${styles.navbar_menu} ${mobileMenuOpen ? styles.active : ''}`}>    {/*  to open navbar menu in mobile version */}
                <li className={styles.navbar_item}>
                    <Link href="/" className={styles.navbar_link}>
                      Explorer
                      <Image src="/assets/arrow-down.png" 
                        alt="Arrow Down" width={18} height={18}
                        className={styles.arrowIcon}
                      />
                    </Link>

                    {/* Dropdown Menu */}

                    <ul className={styles.navbar_dropdown}>
                        <li className={styles.navbar_dropdown_item}>
                            <Link href="/journey" className={styles.navbar_menu_link}>Plan a Journey</Link>
                        </li>
                        <li className={styles.navbar_dropdown_item}>
                            <Link href="/time" className={styles.navbar_menu_link}>TimeTables</Link>
                        </li>
                        <li className={styles.navbar_dropdown_item}>
                            <Link href="/info" className={styles.navbar_menu_link}>Ticket info</Link>
                        </li>
                        <li className={styles.navbar_dropdown_item}>
                            <Link href="/manual" className={styles.navbar_menu_link}>User Manual</Link>
                        </li>
                    </ul>

                </li>


                <li className={styles.navbar_item}>
                    <Link href="/services" className={styles.navbar_menu_link}>Services</Link>
                </li>

                <li className={styles.navbar_item}>
                    <Link href="/contact" className={styles.navbar_menu_link}>Contact</Link>
                </li>
            </ul>

            <div className={styles.navbar_auth}>
                <Link href="/account"  className={styles.navbar_menu_link}>
                  <button className={styles.navbar_btn}>My Account</button>
                </Link>
            </div>

            <div className={styles.navbar_lang}>
              <select className={styles.navbar_lang_select}>
                <option value="en">EN</option>
                <option value="fr">FR</option>
              </select>
            </div>

          <button className={styles.navbar_toggle} onClick={toggleMobileMenu}>

            {/* Button to toggle mobile menu */}

            <Image src="/assets/menu-regular-24.png" alt="Menu Icon" width={20} height={20} />
            <span className={styles.navbar_toggle_text}>Menu</span>

          </button>
            
        </nav>
    </div>
  )
}

export default Navbar
