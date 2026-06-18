import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const CustomCursor = () => {
  const [isHovering, setIsHovering] = useState(false);
  
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  // Lerp factor 0.1 means stiffness roughly around 100-200 and damping around 20-30 in spring terms, 
  // but framer motion spring config provides a natural lag.
  const springConfig = { damping: 25, stiffness: 150 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;

    const updatePosition = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (
        target.tagName.toLowerCase() === 'a' ||
        target.tagName.toLowerCase() === 'button' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('clickable')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', updatePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updatePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [cursorX, cursorY]);

  return (
    <motion.div
      className="fixed z-[9999] pointer-events-none rounded-full flex justify-center items-center mix-blend-difference"
      style={{
        x: cursorXSpring,
        y: cursorYSpring,
        width: 12,
        height: 12,
        backgroundColor: 'white',
        transform: 'translate(-50%, -50%)'
      }}
      animate={{
        scale: isHovering ? 3 : 1,
        opacity: isHovering ? 0.3 : 1
      }}
      transition={{ duration: 0.2 }}
    />
  );
};

export default CustomCursor;
