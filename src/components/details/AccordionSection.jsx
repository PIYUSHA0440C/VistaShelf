import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

/**
 * An accessible accordion panel featuring smooth Framer Motion height interpolation 
 * and chevron rotation animation.
 */
export function AccordionSection({ 
  title, 
  children, 
  isOpen, 
  onClick 
}) {
  return (
    <div className="border-b border-obsidian-border/40 py-4">
      
      {/* Accordion Toggle Trigger */}
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between text-left focus:outline-none group py-2"
        aria-expanded={isOpen}
      >
        <span className="font-serif text-lg tracking-wide text-slate-text group-hover:text-copper group-focus:text-copper transition-colors duration-300">
          {title}
        </span>
        
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="text-slate-muted group-hover:text-copper group-focus:text-copper transition-colors duration-300"
        >
          <ChevronDown size={18} />
        </motion.span>
      </button>

      {/* Panel Content (Height Animate) */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="pt-4 pb-2 text-sm text-slate-muted leading-relaxed font-sans font-light">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
    </div>
  );
}
