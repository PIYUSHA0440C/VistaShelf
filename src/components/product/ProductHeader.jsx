import React from 'react';
import { motion } from 'framer-motion';
import { StarRating } from '../ui/StarRating';
import { Badge } from '../ui/Badge';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Product header identity — brand, title, editorial tagline, rating, and stock status.
 * Implements staggered entrance animation for a premium reveal sequence.
 */
export function ProductHeader({ product, activeSize }) {
  const { title, tagline, brand, rating, reviewCount, variants } = product;
  const prefersReduced = useReducedMotion();

  // Determine stock text dynamically based on sizes availability
  const isAvailable = variants.sizes.some((s) => s.isAvailable);
  const selectedSizeInfo = variants.sizes.find((s) => s.name === activeSize);
  const sizeAvailable = selectedSizeInfo ? selectedSizeInfo.isAvailable : isAvailable;

  // Stagger config for child elements
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: prefersReduced ? 0 : 0.1 },
    },
  };

  const itemVariants = prefersReduced
    ? { hidden: { opacity: 0 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 16 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
        },
      };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-4"
    >
      {/* Brand & Stock Status Badge */}
      <motion.div variants={itemVariants} className="flex items-center justify-between">
        <span className="text-xs font-display font-bold uppercase tracking-widest text-copper">
          {brand}
        </span>

        {sizeAvailable ? (
          <Badge variant="success">
            In Stock
          </Badge>
        ) : isAvailable ? (
          <Badge variant="warning">
            Size Select Required
          </Badge>
        ) : (
          <Badge variant="error">
            Out of Stock
          </Badge>
        )}
      </motion.div>

      {/* Main Title Heading */}
      <motion.h1
        variants={itemVariants}
        className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-wide text-slate-text leading-tight"
      >
        {title}
      </motion.h1>

      {/* Editorial Tagline */}
      {tagline && (
        <motion.p
          variants={itemVariants}
          className="font-serif italic text-base sm:text-lg text-copper-light/80 leading-relaxed"
        >
          {tagline}
        </motion.p>
      )}

      {/* Trust Rating Signals */}
      {reviewCount > 0 && (
        <motion.div variants={itemVariants} className="flex items-center gap-3">
          <StarRating rating={rating} size={14} />

          <a
            href="#reviews-section"
            className="text-xs text-slate-muted hover:text-copper transition-colors duration-300 font-sans font-light"
          >
            {reviewCount} Verified Reviews
          </a>

          <span className="text-obsidian-border text-xs">|</span>

          <span className="text-[10px] text-slate-muted font-display uppercase tracking-wider font-semibold">
            Series numbered run
          </span>
        </motion.div>
      )}
    </motion.div>
  );
}
