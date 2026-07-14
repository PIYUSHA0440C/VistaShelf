import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ThumbsUp } from 'lucide-react';
import { StarRating } from '../ui/StarRating';

/**
 * An individual customer review card layout.
 * Supports a responsive vertical/horizontal layout, verification badges,
 * and a micro-interactive Thumbs Up helpfulness counter with a scale bounce.
 */
export function ReviewCard({ review }) {
  const [helpfulCount, setHelpfulCount] = useState(review.helpfulCount || 0);
  const [hasVoted, setHasVoted] = useState(false);

  const handleHelpfulClick = () => {
    if (hasVoted) {
      setHelpfulCount(prev => prev - 1);
      setHasVoted(false);
    } else {
      setHelpfulCount(prev => prev + 1);
      setHasVoted(true);
    }
  };

  // Extract initials for the profile avatar placeholder
  const initials = review.user
    ? review.user
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'U';

  return (
    <article className="bg-obsidian-surface/40 border border-obsidian-border/30 p-6 rounded-lg space-y-4 shadow-sm hover:border-obsidian-border/70 hover:shadow-glow-copper transition-all duration-400 font-sans">

      {/* Review Card Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

        {/* User Identity Avatar Row */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-obsidian-low border border-copper/30 flex items-center justify-center text-xs font-display font-bold text-copper shadow-glow-copper">
            {initials}
          </div>
          <div>
            <h4 className="font-semibold text-sm text-slate-text">{review.user}</h4>
            <span className="text-[9px] text-emerald-400 font-display uppercase tracking-widest font-bold">
              Verified Collector
            </span>
          </div>
        </div>

        {/* Rating Value & Calendar Date */}
        <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-2 sm:gap-1">
          <StarRating rating={review.rating} size={11} />
          <span className="text-[10px] text-slate-muted font-display font-light">
            {review.date}
          </span>
        </div>

      </div>

      {/* Review Content Copy */}
      <div className="space-y-1.5">
        <h5 className="font-serif text-base font-medium text-slate-text leading-snug">
          {review.title}
        </h5>

        <p className="text-sm text-slate-muted leading-relaxed font-light">
          {review.comment}
        </p>
      </div>

      {/* Helpful voting line with micro-interaction */}
      <div className="pt-3 border-t border-obsidian-border/20 flex items-center">
        <motion.button
          onClick={handleHelpfulClick}
          whileTap={{ scale: 0.92 }}
          className={`group flex items-center gap-2 text-[9px] font-display font-bold uppercase tracking-wider transition-colors duration-300 ${
            hasVoted ? 'text-copper' : 'text-slate-muted hover:text-slate-text'
          }`}
          aria-label={`Mark review by ${review.user} as helpful`}
        >
          <motion.span
            animate={hasVoted ? { scale: [1, 1.3, 1], rotate: [0, -10, 0] } : {}}
            transition={{ duration: 0.35 }}
          >
            <ThumbsUp
              size={11}
              className={`transition-colors duration-200 ${
                hasVoted ? 'fill-copper/20 text-copper' : 'text-slate-muted'
              }`}
            />
          </motion.span>
          <span>Was this helpful? &bull; <span className="font-display font-medium">{helpfulCount}</span></span>
        </motion.button>
      </div>

    </article>
  );
}
