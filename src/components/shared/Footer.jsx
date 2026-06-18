import React from 'react'
import { Link } from 'react-router-dom'
import { Mail } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        
        {/* COL 1: Brand & Social */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <div className="logo-box">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 22V6C4 4.89543 4.89543 4 6 4H10C11.1046 4 12 4.89543 12 6V22" fill="white" />
                <path d="M10 22V10C10 8.89543 10.8954 8 12 8H16C17.1046 8 18 8.89543 18 10V22" fill="white" fillOpacity="0.7" />
                <path d="M16 22V14C16 12.8954 16.8954 12 18 12H20C21.1046 12 22 12.8954 22 14V22" fill="white" fillOpacity="0.4" />
              </svg>
            </div>
            <span className="logo-text">Prodlytics</span>
          </Link>
          <p className="footer-desc !text-white">
            We help organisations turn data into decisions — from first data point to full-scale intelligence.
          </p>
          <div className="social-row">
            <a href="#" className="social-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
            <a href="#" className="social-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
            </a>
            <a href="mailto:hello@prodlytics.com" className="social-icon"><Mail size={18} /></a>
          </div>
        </div>

        {/* COL 2: Company */}
        <div className="footer-links-col">
          <h4 className="footer-title !text-white text-[16px]">COMPANY</h4>
          <div className="footer-links">
            <Link to="/about" className="footer-link">About Us</Link>
            <Link to="/services" className="footer-link">Services</Link>
            <Link to="/" className="footer-link">Our Process</Link>
            <Link to="/contact" className="footer-link">Contact</Link>
          </div>
        </div>

        {/* COL 4: Contact */}
        <div className="footer-contact-col">
          <h4 className="footer-title !text-white text-[16px]">CONTACT US</h4>
          <div className="footer-contact-details">
            <a href="mailto:hello@prodlytics.com">hello@prodlytics.com</a>
            <a href="tel:+919113278132">+91 91 132 781 32</a>
            <address>
              Christ Incubation Center,<br/>
              R&D Block, 7th Floor,<br/>
              Christ University Central Campus
            </address>
          </div>
        </div>

      </div>

      <div className="container">
        <div className="footer-bottom font-bold text-[15px]">
          <p>© 2026 Prodlytics. All rights reserved.</p>
          <div className="footer-legal">
            <Link to="/">Privacy Policy</Link>
            <span>·</span>
            <Link to="/">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
