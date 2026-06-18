import React from 'react'
import { motion } from 'framer-motion'
import { ServicesHero, ServicesGrid } from '../components/services/ServicesContent'

const Services = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <ServicesHero />
      <ServicesGrid />
    </motion.div>
  )
}

export default Services
