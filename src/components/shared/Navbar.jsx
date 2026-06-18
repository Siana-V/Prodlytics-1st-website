import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { motion } from 'framer-motion'

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [isDark, setIsDark] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrollProgress = currentScrollY / scrollHeight
      
      // Minimum threshold to prevent jittering on small scrolls
      if (Math.abs(currentScrollY - lastScrollY) < 10) return
      
      // Hide on scroll down, show on scroll up
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false)
      } else {
        setIsVisible(true)
      }

      // Switch to light text (dark theme nav) when background is dark blue (approx 82% scroll)
      if (scrollProgress > 0.82) {
        setIsDark(true)
      } else {
        setIsDark(false)
      }
      
      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  const links = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' }
  ]

  return (
    <motion.nav 
      className={`navbar ${isDark ? 'navbar-dark' : ''}`}
      initial={{ y: 0 }}
      animate={{ y: isVisible ? 0 : -100 }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
    >
      <div className="nav-container">
        
        {/* LOGO */}
        <Link to="/" className="nav-logo" onClick={() => setMobileOpen(false)}>
          <div className="logo-box">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 22V6C4 4.89543 4.89543 4 6 4H10C11.1046 4 12 4.89543 12 6V22" fill="white" />
              <path d="M10 22V10C10 8.89543 10.8954 8 12 8H16C17.1046 8 18 8.89543 18 10V22" fill="white" fillOpacity="0.7" />
              <path d="M16 22V14C16 12.8954 16.8954 12 18 12H20C21.1046 12 22 12.8954 22 14V22" fill="white" fillOpacity="0.4" />
            </svg>
          </div>
          <span className="logo-text">Prodlytics</span>
        </Link>

        {/* DESKTOP LINKS */}
        <div className="nav-links">
          {links.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
            >
              {link.name}
              {location.pathname === link.path && <div className="nav-underline" />}
            </Link>
          ))}
        </div>

        {/* ACTIONS */}
        <div className="nav-actions">
          <Link to="/contact" className="btn-gold">Get Started</Link>
        </div>
      </div>

      {/* MOBILE OVERLAY */}
      {mobileOpen && (
        <div className="mobile-overlay">
          <div className="mobile-links">
            {links.map((link, i) => (
              <Link 
                key={link.name} 
                to={link.path} 
                className="mobile-link"
                onClick={() => setMobileOpen(false)}
                style={{ animationDelay: `${i * 60}ms` }}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/contact" className="btn-gold mt-6" onClick={() => setMobileOpen(false)}>
              Get Started
            </Link>
          </div>
        </div>
      )}
    </motion.nav>
  )
}

export default Navbar
