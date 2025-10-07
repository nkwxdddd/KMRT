'use client'; // This file is a client component in Next.js
// It uses client-side rendering features like hooks and state management

import React from 'react'
import { useState, useEffect } from 'react'    // Importing React and hooks for state management and side effects
import Image from 'next/image'
import styles from '../styles/hero.module.css' // Assuming you have a CSS module for styles 
import { supabase } from '../../lib/supabaseClient'  // Importing Supabase client for database interactions

// Importing the video files

const videoSrc = [
  "/videos/vid.mp4",
  "/videos/vid2.mp4",
  "/videos/vid3.mp4"
];

// Hero component
// This component displays a hero section with a booking form and a video background
const Hero = () => {

  const [activeIndex, setActiveIndex] = useState(0);

  // Auto slide every 6 seconds
  // This effect changes the active video index every 6 seconds
  // It uses a setInterval to update the index and clears the interval on component unmount

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % videoSrc.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);



    /* State for form data */

const [formData, setFormData] = useState({

  pickupLocation: '',
  destination: '',
  date: '',
  time: '',
  transportType: '' 
});

const [loading, setLoading] = useState(false);
const [message, setMessage] = useState(null);


/* Form submission handler */

const handleChange = (e) => {
  const { id, value } = e.target;
  setFormData({ ...formData, [id]: value });
};

const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setMessage(null);
  
  // Insert booking data into Supabase

  const { error } = await supabase.from('bookings').insert([

    {
      pickup_location: formData.pickupLocation,
      dest: formData.destination,
      row_date: formData.date,
      row_time: formData.time,
      transport_type: formData.transportType
    }

  ]);

  if (error) {
    setMessage('Error booking your ride. Please try again.');
  } else {
    setMessage('Your ride has been booked successfully!');
  }

  setLoading(false);
};


  // Render the hero section
  // It includes a video background, an overlay, and a booking form
  // The video is set to autoplay, loop, and muted for a seamless background effect

  return (

    <div className={styles.heroContainer}>

      {/* Video Background */}

      <div className={styles.videoContainer}>

       {/* Map through video sources and render video elements */}


        {videoSrc.map((src, index) => (
          <video
            key={index}
            className={`${styles.video} ${index === activeIndex ? styles.active : ''}`}
            src={src}
            type="video/mp4"
            autoPlay
            loop
            muted

          />

        ))}
      </div>

      {/* Overlay */}

      <div className={styles.overlay}></div>

      {/* Metro Booking Form */}

      <form className={styles.bookingForm} onSubmit={handleSubmit}>

        <h2 className={styles.title}>Book Your Ride 
            <Image src="/assets/icons/location-pin.png" 
              width={24} 
              height={24} alt="Hero Image" className={styles.icon} 
            />
        </h2>

        <div className={styles.formContent}>


          <div className={styles.formGroup}>
            <label htmlFor="pickupLocation">Pickup Station</label>
            <input type="text" id="pickupLocation"  value={formData.pickupLocation} onChange={handleChange} placeholder="Enter pickup location" required />
          </div>

          <Image src="/assets/icons/directions.png" width={24} height={24} alt="direction" className={styles.directionIcon} />

          <div className={styles.formGroup}>
            <label htmlFor="destination">Destination</label>
            <input type="text" id="destination"  value={formData.destination} onChange={handleChange} placeholder="Enter destination" required />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="date">Date</label>
            <input type="date" id="date"  value={formData.date} onChange={handleChange} required />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="time">Time</label>
            <input type="time" id="time"  value={formData.time} onChange={handleChange} required />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="transportType">Type of Transport</label>
            <select id="transportType" value={formData.transportType} onChange={handleChange} required>
              <option value="">Select transport type</option>
              <option value="metro">Metro</option>
              <option value="bus">Train</option>
              <option value="train">Bus</option>
            </select>
          </div>

          <button type="submit" className={styles.submitButton} disabled={loading}>
            {loading ? 'Booking...' : 'Book Now'}
          </button>

          {message && <p className={styles.message}>{message}</p>}
          <p className={styles.terms}>
            By booking, you agree to our <a href="/terms" className={styles.link}>Terms and Conditions</a>.
          </p>

        </div>

      </form>

    </div>
  )
}

export default Hero
