import React from 'react';
import { motion } from 'framer-motion';

/**
 * A highly-tactile swatch and configuration selector.
 * - Colors: Circular swatches with an outer ring that slides using layoutId,
 *   accompanied by an interactive shadow glow matching the color accent.
 * - Sizes: Border buttons showing selected and disabled (archive) states.
 */
export function VariantSelector({
  colors = [],
  sizes = [],
  activeColor = null,
  activeSize = "",
  onColorChange,
  onSizeChange
}) {
  return (
    <div className="space-y-6 font-sans">

      {/* Colors Swatches Panel */}
      {colors.length > 0 && (
        <div className="space-y-3">
          <div className="flex justify-between items-baseline text-xs">
            <span className="font-display font-bold uppercase tracking-widest text-slate-muted text-[10px]">
              Selected Finish
            </span>
            <span className="font-display font-bold text-copper text-[11px] tracking-wide">
              {activeColor?.name}
            </span>
          </div>

          <div className="flex items-center gap-4">
            {colors.map((color) => {
              const isSelected = activeColor?.name === color.name;

              return (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => onColorChange(color)}
                  className="relative w-10 h-10 flex items-center justify-center focus:outline-none"
                  aria-label={`Switch finish to ${color.name}`}
                  aria-current={isSelected ? 'true' : 'false'}
                >
                  {/* Smooth Sliding Ring Outline */}
                  {isSelected && (
                    <motion.div
                      layoutId="active-swatch-glow-ring"
                      className="absolute inset-0 rounded-full border border-copper"
                      transition={{ type: 'spring', stiffness: 350, damping: 26 }}
                    />
                  )}

                  {/* Swatch Bubble — using w-[30px] h-[30px] instead of invalid w-7.5 */}
                  <motion.div
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-[30px] h-[30px] rounded-full border border-obsidian-border/50 relative overflow-hidden"
                    style={{
                      backgroundColor: color.hex,
                      boxShadow: isSelected
                        ? `0 0 14px ${color.accent}66`
                        : `0 0 0px transparent`,
                      transition: 'box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  >
                    {/* Interior accent stripe */}
                    <div
                      className="absolute bottom-0 inset-x-0 h-1"
                      style={{ backgroundColor: color.accent }}
                    />
                  </motion.div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Sizes Configs */}
      {sizes.length > 0 && (
        <div className="space-y-3">
          <div className="flex justify-between items-baseline text-xs">
            <span className="font-display font-bold uppercase tracking-widest text-slate-muted text-[10px]">
              Specification Option
            </span>
            {activeSize && (
              <span className="font-display font-bold text-slate-text text-[11px]">
                {activeSize}
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-3">
            {sizes.map((size) => {
              const isSelected = activeSize === size.name;
              const isAvailable = size.isAvailable;

              return (
                <motion.button
                  key={size.name}
                  type="button"
                  disabled={!isAvailable}
                  onClick={() => onSizeChange(size.name)}
                  whileHover={isAvailable ? { scale: 1.03 } : {}}
                  whileTap={isAvailable ? { scale: 0.97 } : {}}
                  className={`px-4 py-3 rounded text-[10px] font-display font-bold uppercase tracking-widest border transition-all duration-300 ${
                    !isAvailable
                      ? 'border-obsidian-border/20 text-slate-muted/30 cursor-not-allowed bg-obsidian-low/10 line-through'
                      : isSelected
                      ? 'border-copper bg-copper text-obsidian shadow-glow-copper font-bold'
                      : 'border-obsidian-border hover:border-copper/40 text-slate-text bg-obsidian-low hover:bg-obsidian-hover'
                  }`}
                  aria-label={`Select option ${size.name} ${!isAvailable ? '(Unavailable)' : ''}`}
                >
                  {size.name}
                </motion.button>
              );
            })}
          </div>
        </div>
      )}

    </div>
  );
}
