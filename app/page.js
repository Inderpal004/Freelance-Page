'use client'

import React, { useEffect } from 'react'
import FreelancerLanding from './LandingPage'
import AOS from "aos";
import "aos/dist/aos.css";

const page = () => {

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
    });

    AOS.refresh();
  }, []);

  return (
    <FreelancerLanding />
  )
}

export default page