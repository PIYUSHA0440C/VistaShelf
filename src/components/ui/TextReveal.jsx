import React from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Awwwards-style text reveal animation.
 * Each word slides up from behind a mask with staggered timing.
 * Falls back to a simple fade for users who prefer reduced motion.
 *
 * @param {string} text - The text to animate
 * @param {string} as - The HTML element to render (h1, h2, p, span)
 * @param {string} className - Tailwind classes for the container
 * @param {number} delay - Base delay in seconds before animation starts
 * @param {boolean} once - Whether to only animate once (whileInView)
 */
export function TextReveal({
  text = '',
  as: Tag = 'h1',
  className = '',
  delay = 0,
  once = true,
  children,
}) {
  const prefersReduced = useReducedMotion();
  const content = text || (typeof children === 'string' ? children : '');

  if (!content) {
    // If children is JSX, just wrap it with a fade
    return (
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once }}
        transition={{ duration: 0.6, delay }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  const words = content.split(' ');

  if (prefersReduced) {
    return (
      <Tag className={className}>
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once }}
          transition={{ duration: 0.5, delay }}
        >
          {content}
        </motion.span>
      </Tag>
    );
  }

  return (
    <Tag className={className}>
      {words.map((word, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden align-bottom"
        >
          <motion.span
            className="inline-block"
            initial={{ y: '110%', rotateX: 30 }}
            whileInView={{ y: '0%', rotateX: 0 }}
            viewport={{ once }}
            transition={{
              duration: 0.7,
              delay: delay + i * 0.04,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 && <span>&nbsp;</span>}
        </span>
      ))}
    </Tag>
  );
}
