import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import styles from '../styles/footer.module.css' // Assuming you have a CSS module for style


const Footer = () => {
  return (
    <footer className={styles.footer}>
       <hr className={styles.footerLine}/>
        {/* Footer content */}
        <div className={styles.footerContainer}>
            <div className={styles.footerContent}>
                {/* Footer content can include links, text, or any other elements you want to display */}
                <div className={styles.footerLogo}>
                   <Image src="/assets/footerLogo.png" alt="Logo" 
                      width={100} height={100} 
                       className={styles.footerLogoImage} 
                       priority 
                       loading="eager" 
                    />
                </div>

                {/* Footer Social Media Links */}

                <div className={styles.footerSocials}>
                   <a href="https://twitter.com">
                       <Image src="/assets/icons/x.png" alt="Twitter" width={24} height={24} />
                   </a>
                   <a href="https://facebook.com">
                       <Image src="/assets/icons/facebook.png" alt="Facebook" width={24} height={24} />
                   </a>
                   <a href="https://instagram.com">
                       <Image src="/assets/icons/instagram.png" alt="Instagram" width={24} height={24} />
                   </a>
                   <a href="https://whatsapp.com">
                       <Image src="/assets/icons/whatsapp.png" alt="WhatsApp" width={24} height={24} />
                   </a>
                   <a href="https://messenger.com">
                       <Image src="/assets/icons/messenger.png" alt="Messenger" width={24} height={24} />
                   </a>
                   <a href="https://tiktok.com">
                       <Image src="/assets/icons/tiktok.png" alt="TikTok" width={24} height={24} />
                   </a>
                </div>
            </div>

            {/* Footer Links */}    

            <div className={styles.footerLinks}>
                <Link href="/about"  className={styles.footerLink} >About Us</Link>
                <Link href="/services" className={styles.footerLink}>Mobility Services</Link>
                <Link href="/contact" className={styles.footerLink}>Reach Us</Link>
                <Link href="/account" className={styles.footerLink}>Join Us</Link>
                <Link href="/privacy" className={styles.footerLink}>Privacy Policy</Link>
                <Link href="/terms" className={styles.footerLink}>Terms of Service</Link>
                <Link href="/help" className={styles.footerLink}>Helpline</Link>

            </div>
        </div>

        <div className={styles.footerText}>
            <p>© 2025 Made with ❤️ by KMRT. All rights reserved.</p>
        </div>
    </footer>
  )
}
      

export default Footer
