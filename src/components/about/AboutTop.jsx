import React from 'react'
import { motion } from 'framer-motion'

export const AboutHero = () => {
  return (
    <section 
      className="relative pt-[140px] pb-24 text-center bg-cover bg-center"
      style={{ backgroundImage: `url('/about-hero-bg.jpg')` }}
    >
      <div className="absolute inset-0 bg-white/85 backdrop-blur-[2px] z-0"></div>
      <div className="container max-w-3xl flex flex-col items-center relative z-10">
        <motion.div 
          className="eyebrow"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          WHO WE ARE
        </motion.div>
        
        <h1 className="text-hero-h1 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            Data Intelligence,
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <span className="text-gradient">Built for Every Business</span>
          </motion.div>
        </h1>
        
        <motion.p 
          className="text-lead max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          Prodlytics is an early-stage data consultancy founded in 2026 and incubated at Christ University, Bangalore. We exist to make intelligent, evidence-based decision-making accessible to every organisation — regardless of size or sector.
        </motion.p>
      </div>
    </section>
  )
}

export const AboutStory = () => {
  return (
    <section className="section-padding bg-surface-1">
      <div className="container grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        
        {/* LEFT COLUMN */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <div className="eyebrow">HOW WE STARTED</div>
          <h2 className="text-section-h2 mb-4">
            A Problem We Saw.<br />
            A Solution We Built.
          </h2>
          
          <div className="space-y-4 mb-10">
            <p className="text-body">
              Prodlytics was founded in 2026 by Krupa M and Spoorthi S Gowda — two analysts who kept seeing the same problem: businesses drowning in data but starving for the insight to act on it.
            </p>
            <p className="text-body">
              Most organisations — especially growing ones — have more data than direction. The spreadsheets pile up, the dashboards go unread, and decisions keep getting made on gut feeling. We started Prodlytics to change that.
            </p>
            <p className="text-body">
              Incubated at Christ University's R&D hub, we are building a consultancy that brings enterprise-grade data intelligence to the businesses that need it most — the ambitious ones who are just getting started.
            </p>
          </div>
          
          <div className="border-l-[3px] border-[var(--brand-blue)] pl-5">
            <p className="font-heading font-bold text-[22px] leading-tight text-primary">
              "Data is not the future. Knowing what to do with it is."
            </p>
          </div>
        </motion.div>

        {/* RIGHT COLUMN */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="w-full h-[420px] rounded-[20px] overflow-hidden shadow-hover">
            <img 
              src="/story-img.jpg" 
              alt="Prodlytics team collaboration" 
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

      </div>
    </section>
  )
}
