import React from 'react';
import { motion } from 'framer-motion';

/**
 * Thumbnail selector with an active sliding border using Framer Motion shared layout.
 */
export function Thumbnail({ 
  image, 
  isActive, 
  onClick, 
  alt = "Product thumbnail angle" 
}) {
  return (
    <button
      onClick={onClick}
      type="button"
      className="relative w-20 h-20 rounded-md overflow-hidden bg-obsidian-low border border-obsidian-border/40 focus:outline-none flex-shrink-0 group transition-all duration-300 hover:border-obsidian-border"
      aria-label={`View product image angle`}
      aria-current={isActive ? 'true' : 'false'}
    >
      {/* Small Preview Image */}
      <img 
        src={image} 
        alt={alt} 
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 select-none" 
      />
      
      {/* Sliding Gold Active Border (Framer Motion layoutId) */}
      {isActive && (
        <motion.div
          layoutId="active-thumbnail-outline"
          className="absolute inset-0 border-2 border-copper pointer-events-none rounded-md"
          transition={{ type: 'spring', stiffness: 350, damping: 28 }}
        />
      )}
    </button>
  );
}
