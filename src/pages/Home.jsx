import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroSection from '../components/quantexa/HeroSection';
import CircularServices from '../components/quantexa/CircularServices';
import LightBurstSection from '../components/quantexa/LightBurstSection';
import WaveGraphSection from '../components/quantexa/WaveGraphSection';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const scrollRef = useRef(null);

  // Scroll tracking for background color transition
  const { scrollYProgress } = useScroll();

  // Mapping the page sections (Approximate percentages based on scroll length)
  // Section 1 (Hero): 0 - 15% (75% mark is around 11%)
  // Section 2 (Circular): 15% - 30%
  // Section 3 (Pinned steps): 30% - 85% (Hold fixed color here for legibility)
  // Section 4 (Why Choose Us): 85% - 100% (Fully dark navy at arrival)
  const bgColor = useTransform(
    scrollYProgress,
    [0, 0.15, 0.30, 0.50, 0.75, 0.82, 0.90, 1],
    [
      '#FFFFFF', 
      '#FFFFFF', 
      '#D5EEF5', 
      '#D1DDED', 
      '#D1DDED',
      '#C0D4ED',
      '#B8CEED', 
      '#B8CEED'  
    ]
  );

  return (
    <motion.div
      ref={scrollRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      style={{ backgroundColor: bgColor }}
      className="w-full relative overflow-x-hidden"
    >

      <div className="relative z-10">
        <HeroSection />
      </div>

      <div className="relative z-10">
         <CircularServices />
      </div>

      <div className="relative z-10">
         <WaveGraphSection />
      </div>

      <div className="relative z-20">
         <LightBurstSection />
      </div>

    </motion.div>
  );
}
