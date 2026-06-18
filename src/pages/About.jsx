import React from 'react'
import { motion } from 'framer-motion'
import { AboutHero, AboutStory } from '../components/about/AboutTop'
import { MissionVision, CompanyValues } from '../components/about/AboutBottom'

const About = () => {
  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
      >
        <AboutHero />
        <AboutStory />
        <MissionVision />
      </motion.div>
      <CompanyValues />
    </>
  )
}

export default About
