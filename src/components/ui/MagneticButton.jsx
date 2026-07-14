import React, { useRef, useState } from 'react';
import { motion, useSpring, useTransform, useMotionValue } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useMediaQuery } from '../../hooks/useMediaQuery';

/**
 * An Awwwards-style magnetic button wrapper.
 * The child element will be pulled towards the user's cursor when hovered.
 */
export function MagneticButton({ children, className = '', maxPull = 15 }) {
  const ref = useRef(null);
  const isMobile = useMediaQuery('(max-width: 1023px)');
  const prefersReduced = useReducedMotion();
  
  const [isHovered, setIsHovered] = useState(false);

  // Mouse position values
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth springs for fluid movement
  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
  const smoothX = useSpring(x, springConfig);
  const smoothY = useSpring(y, springConfig);

  const handleMouseMove = (e) => {
    if (prefersReduced || isMobile || !ref.current) return;
    
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    
    // Clamp the pull to maxPull
    const pullX = Math.max(-maxPull, Math.min(maxPull, middleX * 0.2));
    const pullY = Math.max(-maxPull, Math.min(maxPull, middleY * 0.2));

    x.set(pullX);
    y.set(pullY);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  if (isMobile || prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      style={{ x: smoothX, y: smoothY }}
      data-cursor="pointer" // Hooks into CustomCursor for scale effect
    >
      {children}
    </motion.div>
  );
}
