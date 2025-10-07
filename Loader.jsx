// app/loading.jsx
import React from 'react'
import styles from '../styles/loading.module.css' // Assuming you have a CSS module for style

export default function Loading() {
  return (
    <div className={styles.loaderWrapper}>
      <h1 className={styles.logo}>KMRT</h1>
      <div className={styles.dots}>
        <span></span>
        <span></span>
        <span></span>
      </div>
      <p className={styles.text}>Loading your ride...</p>
    </div>
  );
}