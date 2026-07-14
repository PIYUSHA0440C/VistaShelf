import React from 'react';
import { motion } from 'framer-motion';
import { StarRating } from '../ui/StarRating';

/**
 * A beautiful review score indicator and visual distribution chart
 * showing rating density (5★ down to 1★) with animated bar fills.
 */
export function RatingBreakdown({
  rating = 0,
  reviewCount = 0,
  breakdown = { "5": 0, "4": 0, "3": 0, "2": 0, "1": 0 }
}) {
  const starsArray = [5, 4, 3, 2, 1];

  // Calculate total counts dynamically
  const totalReviewsInBreakdown = Object.values(breakdown).reduce((a, b) => a + b, 0);
  const total = totalReviewsInBreakdown || reviewCount || 1;

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-obsidian-surface/65 border border-obsidian-border/40 p-6 md:p-8 rounded-lg shadow-xl">

      {/* Left Score Summary */}
      <div className="md:col-span-4 flex flex-col items-center justify-center text-center space-y-2 border-b md:border-b-0 md:border-r border-obsidian-border/20 pb-6 md:pb-0 md:pr-8">
        <span className="font-display text-5xl sm:text-6xl font-bold text-slate-text tracking-tighter">
          {rating.toFixed(1)}
        </span>

        <StarRating rating={rating} size={18} />

        <span className="text-xs text-slate-muted font-sans font-light">
          Based on {reviewCount} verified collectors
        </span>
      </div>

      {/* Right Distribution Bar List — bars animate width on mount */}
      <div className="md:col-span-8 space-y-3 font-sans">
        {starsArray.map((stars, i) => {
          const count = breakdown[stars.toString()] || 0;
          const percentage = Math.round((count / total) * 100);

          return (
            <div key={stars} className="flex items-center gap-3 text-xs">
              <span className="font-display font-bold text-slate-muted w-3 text-center">
                {stars}
              </span>

              <span className="text-copper text-[10px]">&bull;</span>

              {/* Progress bar wrapper */}
              <div className="flex-1 h-2 bg-obsidian border border-obsidian-border/40 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-copper-dark to-copper rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${percentage}%` }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.9,
                    delay: i * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                />
              </div>

              <span className="font-display font-medium text-slate-muted w-8 text-right">
                {percentage}%
              </span>
            </div>
          );
        })}
      </div>

    </div>
  );
}
