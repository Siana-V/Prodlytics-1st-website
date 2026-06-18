import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { Link } from 'react-router-dom';
import SplitReveal from '../shared/SplitReveal';

export default function HeroSection() {
  const canvasRef = useRef(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let animationFrameId;
    let time = 0;

    const setupCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.scale(dpr, dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
    };
    
    window.addEventListener('resize', setupCanvas);
    setupCanvas();

    const draw = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      
      const linesCount = 6;
      const centerY = window.innerHeight * 0.65;
      
      const strokeGradient = ctx.createLinearGradient(0, 0, window.innerWidth, 0);
      strokeGradient.addColorStop(0, '#1E3A8A');
      strokeGradient.addColorStop(0.5, '#3B82F6');
      strokeGradient.addColorStop(1, '#172554');

      for (let i = 0; i < linesCount; i++) {
        const amplitude = 120 + i * 25; 
        const freq1 = 0.0025 + i * 0.0004;
        const freq2 = 0.0015 - i * 0.0002;
        
        ctx.beginPath();
        ctx.strokeStyle = strokeGradient;
        ctx.globalAlpha = 0.3 + (i * 0.1); 
        ctx.lineWidth = 1.8;
        
        for (let x = 0; x <= window.innerWidth; x += 5) {
          const y = centerY + 
                    Math.sin(x * freq1 + time * (0.8 + i * 0.2)) * amplitude + 
                    Math.cos(x * freq2 - time * 0.5) * (amplitude * 0.6);
          if (x === 0) {
             ctx.moveTo(x, y);
          } else {
             ctx.lineTo(x, y);
          }
        }
        ctx.stroke();

        const dotX = ((time * 60) + i * (window.innerWidth / linesCount)) % window.innerWidth;
        const dotY = centerY + 
                     Math.sin(dotX * freq1 + time * (0.8 + i * 0.2)) * amplitude + 
                     Math.cos(dotX * freq2 - time * 0.5) * (amplitude * 0.6);

        ctx.beginPath();
        ctx.arc(dotX, dotY, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#2563EB';
        ctx.shadowColor = 'rgba(37, 99, 235, 0.6)';
        ctx.shadowBlur = 15;
        ctx.globalAlpha = 1;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      
      time += 0.015;
      animationFrameId = requestAnimationFrame(draw);
    };
    
    draw();
    
    return () => {
      window.removeEventListener('resize', setupCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative w-full h-screen bg-transparent overflow-hidden flex flex-col justify-center items-center">
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 z-0 pointer-events-none"
      />
      
      <div className="relative z-10 container mx-auto px-6 flex flex-col items-center top-[6%]">
        <motion.div 
           initial={{ y: 20, opacity: 0 }}
           animate={{ y: 0, opacity: 1 }}
           transition={{ delay: 0.1, duration: 0.6 }}
           className="text-[#1E3A8A] uppercase tracking-[0.35em] text-xs font-bold mb-6 flex items-center justify-center gap-3 text-center"
        >
          DATA CONSULTANCY & BUSINESS INTELLIGENCE
        </motion.div>

        <h1 className="text-black font-heading font-bold text-5xl md:text-[4.5rem] lg:text-[5.5rem] text-center leading-[1.05] max-w-5xl tracking-tight overflow-hidden">
           <SplitReveal text="Build Smarter" delay={0.2} className="justify-center" />
           <motion.span 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8, type: 'spring' }}
              className="inline-block mt-3 bg-gradient-to-r from-[#1E3A8A] via-[#1D4ED8] to-[#172554] bg-clip-text text-transparent"
           >
              Business Decisions
           </motion.span>
        </h1>
        
        <motion.p 
           initial="hidden"
           animate="visible"
           variants={{
             visible: { transition: { staggerChildren: 0.003, delayChildren: 1.0 } },
             hidden: {}
           }}
           className="text-gray-700 mt-8 mb-10 max-w-2xl text-center text-base md:text-lg leading-relaxed font-medium"
        >
          {"Prodlytics transforms raw, scattered data into clear, confident decisions. Whether you are starting from zero or scaling up — we bring the intelligence your business needs to grow.".split("").map((char, index) => (
            <motion.span
              key={index}
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1 }
              }}
            >
              {char}
            </motion.span>
          ))}
        </motion.p>
        
        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 1.5, duration: 0.5 }}
           className="flex flex-col sm:flex-row gap-8 justify-center"
        >
           <Link to="/contact">
             <button className="group relative px-10 py-4 border border-black text-black font-semibold text-base rounded-full overflow-hidden transition-all duration-300 bg-transparent w-full sm:w-auto text-center">
               <span className="relative z-10 group-hover:text-white transition-colors duration-300">Get Started</span>
               <div className="absolute inset-0 bg-black transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out z-0"></div>
             </button>
           </Link>
           <Link to="/services">
             <button className="group relative px-10 py-4 border border-black text-black font-semibold text-base rounded-full overflow-hidden transition-all duration-300 bg-transparent w-full sm:w-auto text-center">
               <span className="relative z-10 group-hover:text-white transition-colors duration-300">View Our Services</span>
               <div className="absolute inset-0 bg-black transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out z-0"></div>
             </button>
           </Link>
        </motion.div>
      </div>
    </div>
  );
}
