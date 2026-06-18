import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const CTASection = () => {
  return (
    <section 
      className="section-padding text-center relative overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: `url('/cta-galaxy-bg.png')`, backgroundColor: '#050A14' }}
    >
      <div className="absolute inset-0 bg-black/65 z-0"></div>
      <div className="container max-w-3xl relative z-10 flex flex-col items-center">
        <motion.div 
          className="eyebrow !text-[#B5D4F4] !before:bg-[#B5D4F4]"
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          LET’S TALK
        </motion.div>
        
        <motion.h2 
          className="font-heading font-extrabold text-[52px] leading-[1.1] mb-4 text-white"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Start Your Data Journey Today
        </motion.h2>
        
        <motion.p 
          className="text-[18px] text-white/80 font-body mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Book a free discovery call or send us a message. We typically respond within one business day.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3, type: "spring" }}
        >
          <Link to="/contact" className="btn-gold group border-none shadow-[0_0_30px_rgba(24,95,165,0.3)] hover:shadow-[0_0_40px_rgba(24,95,165,0.5)] transition-all">
            Schedule a Free Call
            <ArrowRight size={18} className="ml-2 transform transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default CTASection
