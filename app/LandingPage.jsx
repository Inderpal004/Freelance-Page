'use client'

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Users, Building, Globe, CheckCircle, DollarSign, Clock, Shield} from 'lucide-react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import Features from './components/Features';
import Success from './components/Success';
import OurFeatures from './components/OurFeatures';
import Services from './components/Services';
import Projects from './components/Projects';
import Testimonials from './components/Testimonials';
import FeaturesAgents from './components/FeaturesAgents';
import Cta from './components/Cta';

export default function FreelancerLanding() {

  return (
    <div className="min-h-screen ">
      <Navbar/>
      <HeroSection/>
      <Features/>
      <Success/>
      <OurFeatures/>
      <Services/>      
      <Projects/>
      <Testimonials/>
      <FeaturesAgents/>
      <Cta/>      
    </div>
  );
}