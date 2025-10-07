'use client'; // This line is required to enable client-side rendering

import React from "react";
import "./globals.css";
import { useState, useEffect } from "react";


// Import the Navbar component

import Hero from "./components/Hero";
import Freepass from "./components/Freepass";
import Overview from "./components/Overview";
import Visit from "./components/Visit";
import Option from "./components/Option";
import MetroInfo from "./components/MetroInfo"; // Import the MetroInfo component
import Subs from "./components/Subs";
import Loader from "./components/Loader";


export default function Home() {
  
  // loading

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate a loading delay (2s) → replace with real fetch if needed
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />; // Show loading component
  }


  // End of loading code


 
  // Render the main content after loading
  // You can replace this with your actual content
  // For example, you can render a main component or a dashboard
  return (
    <>
     {/* Render the main components */}
      
      <Hero />
      <Freepass />
      <Overview />
      <Visit />
      <Option />
      <MetroInfo />
      <Subs />
      
    </>
  )
}
