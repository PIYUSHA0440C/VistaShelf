import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * Scroll progress indicator bar that fills from left to right as the user scrolls.
 * Appears at the very top of the viewport with a copper gradient.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] z-[100] origin-left bg-gradient-to-r from-copper-dark via-copper to-copper-light"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
