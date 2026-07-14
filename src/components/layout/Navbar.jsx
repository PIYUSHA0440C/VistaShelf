import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { MagneticButton } from '../ui/MagneticButton';

/**
 * Minimal, purposeful navigation header for the VistaShelf product detail experience.
 * Only shows the brand mark, a link back to the collection, and the cart indicator.
 *
 * Error simulation for the mock API is available via the browser console:
 *   localStorage.setItem('vistashelf_force_error', 'true')
 */
export function Navbar({ cartCount = 0 }) {
  return (
    <header className="sticky top-0 z-50 w-full bg-obsidian/85 backdrop-blur-md border-b border-obsidian-border/50">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">

        {/* Brand Logo — links to collection */}
        <Link
          to="/"
          className="flex items-center gap-3 group focus:outline-none"
        >
          <span className="font-serif text-xl sm:text-2xl font-bold tracking-widest text-slate-text group-hover:text-copper transition-colors duration-300" data-cursor-text="HOME">
            VISTA<span className="text-copper">SHELF</span>
          </span>
          <span className="hidden sm:inline-block h-4 w-px bg-obsidian-border/60" />
          <span className="hidden sm:inline-block text-[9px] font-display font-semibold uppercase tracking-[0.2em] text-slate-muted group-hover:text-copper/70 transition-colors duration-300">
            Product Experience
          </span>
        </Link>

        {/* Right side — Collection link + Cart */}
        <div className="flex items-center gap-6">
          <Link
            to="/"
            className="text-[11px] font-display font-semibold uppercase tracking-widest text-slate-muted hover:text-copper transition-colors duration-300"
          >
            Collection
          </Link>

          {/* Cart Button */}
          <MagneticButton maxPull={12}>
            <motion.button
              className="relative p-2.5 rounded-full border border-obsidian-border bg-obsidian-low text-slate-text hover:text-copper hover:border-copper/30 transition-all duration-300 focus:outline-none"
              aria-label={`Shopping bag${cartCount > 0 ? `, ${cartCount} items` : ', empty'}`}
              whileTap={{ scale: 0.9 }}
              data-cursor-text="CART"
            >
              <ShoppingBag size={16} />

              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0, opacity: 0, rotate: -180 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{
                      type: 'spring',
                      stiffness: 500,
                      damping: 20,
                    }}
                    className="absolute -top-1.5 -right-1.5 w-5 h-5 flex items-center justify-center rounded-full bg-copper text-obsidian text-[10px] font-display font-bold shadow-glow-copper"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </MagneticButton>
        </div>

      </div>
    </header>
  );
}

