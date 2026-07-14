import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ShoppingBag, Loader2 } from 'lucide-react';
import { MagneticButton } from '../ui/MagneticButton';

/**
 * A highly interactive Add to Cart Button.
 * Animates through loading spinner, scale animations, 
 * color morphs, and checkmark confirmations on successfully clicking "Secure".
 * Wrapped in a MagneticButton for Awwwards-style cursor interaction.
 */
export function AddToCartButton({ 
  onClick, 
  disabled = false, 
  className = "" 
}) {
  const [buttonState, setButtonState] = useState('idle'); // 'idle' | 'loading' | 'success'

  const handleClick = async (e) => {
    e.preventDefault();
    if (disabled || buttonState !== 'idle') return;
    
    // 1. Move to Loading state
    setButtonState('loading');
    
    // 2. Simulate process processing delay
    await new Promise((resolve) => setTimeout(resolve, 900));
    
    // 3. Move to Success state
    setButtonState('success');
    
    // 4. Trigger parent success handler (increments navbar cart badge)
    if (onClick) {
      onClick();
    }
    
    // 5. Reset button back to idle state after 1.8 seconds
    await new Promise((resolve) => setTimeout(resolve, 1800));
    setButtonState('idle');
  };

  const buttonVariants = {
    idle: {
      backgroundColor: '#C5A059', // copper
      color: '#0B0C10',
      scale: 1,
    },
    loading: {
      backgroundColor: '#1B1D25', // obsidian-low
      color: '#C5A059', // copper
      scale: 0.98,
    },
    success: {
      backgroundColor: '#10B981', // emerald-500
      color: '#0B0C10',
      scale: 1,
    }
  };

  return (
    <MagneticButton className={className} maxPull={10}>
      <motion.button
        disabled={disabled}
        onClick={handleClick}
        animate={buttonState}
        variants={buttonVariants}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className={`relative w-full h-14 rounded-md font-display font-bold uppercase tracking-widest text-[10px] flex items-center justify-center overflow-hidden focus:outline-none select-none ${
          disabled 
            ? 'bg-obsidian-border/20 text-slate-muted/30 cursor-not-allowed border border-obsidian-border/20' 
            : 'cursor-pointer hover:shadow-glow-copper shadow-md'
        }`}
      >
        <AnimatePresence mode="wait">
          
          {buttonState === 'idle' && (
            <motion.div
              key="idle-container"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="flex items-center gap-2"
            >
              <ShoppingBag size={14} />
              <span>Secure Artifact</span>
            </motion.div>
          )}
          
          {buttonState === 'loading' && (
            <motion.div
              key="loading-container"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.25 }}
              className="flex items-center gap-2"
            >
              <Loader2 size={14} className="animate-spin text-copper" />
              <span>Calibrating Allocation...</span>
            </motion.div>
          )}
          
          {buttonState === 'success' && (
            <motion.div
              key="success-container"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="flex items-center gap-2 text-obsidian"
            >
              <Check size={14} className="stroke-[3]" />
              <span>Allocation Secured</span>
            </motion.div>
          )}
          
        </AnimatePresence>
      </motion.button>
    </MagneticButton>
  );
}
