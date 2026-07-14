import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';

/**
 * A highly tactile quantity input counter with limits and animated number transitions.
 */
export function QuantitySelector({
  quantity = 1,
  onChange,
  min = 1,
  max = 5,
  disabled = false
}) {
  const handleDecrement = () => {
    if (quantity > min && !disabled) {
      onChange(quantity - 1);
    }
  };

  const handleIncrement = () => {
    if (quantity < max && !disabled) {
      onChange(quantity + 1);
    }
  };

  return (
    <div className="space-y-3 font-sans">
      <span className="text-[10px] font-display font-bold uppercase tracking-widest text-slate-muted block">
        Quantity
      </span>

      <div
        className="flex items-center w-28 h-12 rounded border border-obsidian-border/50 bg-obsidian-low overflow-hidden"
        role="group"
        aria-label="Quantity Selector"
      >
        {/* Decrement Button */}
        <motion.button
          type="button"
          disabled={quantity <= min || disabled}
          onClick={handleDecrement}
          whileTap={{ scale: 0.85 }}
          className="flex-1 h-full flex items-center justify-center text-slate-muted hover:text-copper hover:bg-obsidian-hover disabled:text-obsidian-border/30 disabled:hover:text-obsidian-border/30 disabled:hover:bg-transparent transition-colors duration-300 focus:outline-none"
          aria-label="Decrease quantity by 1"
        >
          <Minus size={12} />
        </motion.button>

        {/* Counter Number with slide transition */}
        <div className="flex-1 text-center font-display font-bold text-sm text-slate-text select-none overflow-hidden h-full flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.span
              key={quantity}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              {quantity}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* Increment Button */}
        <motion.button
          type="button"
          disabled={quantity >= max || disabled}
          onClick={handleIncrement}
          whileTap={{ scale: 0.85 }}
          className="flex-1 h-full flex items-center justify-center text-slate-muted hover:text-copper hover:bg-obsidian-hover disabled:text-obsidian-border/30 disabled:hover:text-obsidian-border/30 disabled:hover:bg-transparent transition-colors duration-300 focus:outline-none"
          aria-label="Increase quantity by 1"
        >
          <Plus size={12} />
        </motion.button>
      </div>
    </div>
  );
}
