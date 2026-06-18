import React from 'react'
import { motion } from 'framer-motion'
import { ContactHero, ContactContent } from '../components/contact/ContactContent'

const Contact = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <ContactHero />
      <ContactContent />
    </motion.div>
  )
}

export default Contact


