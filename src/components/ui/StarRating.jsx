import React, { useState } from 'react';

/**
 * A pixel-perfect rating indicator that supports fractional stars using SVG gradients, 
 * as well as interactive rating capabilities.
 */
export function StarRating({ 
  rating = 0, 
  size = 16, 
  interactive = false, 
  onRatingChange, 
  className = '' 
}) {
  const [hoverRating, setHoverRating] = useState(null);
  const activeRating = hoverRating !== null ? hoverRating : rating;

  const handleStarClick = (starValue) => {
    if (interactive && onRatingChange) {
      onRatingChange(starValue);
    }
  };

  return (
    <div 
      className={`flex items-center gap-1 ${className}`}
      onMouseLeave={() => interactive && setHoverRating(null)}
    >
      {[1, 2, 3, 4, 5].map((index) => {
        // Calculate fill percentage for this specific star
        let fillPercent = 0;
        if (activeRating >= index) {
          fillPercent = 100;
        } else if (activeRating > index - 1) {
          fillPercent = (activeRating - (index - 1)) * 100;
        }

        const gradientId = `star-grad-${index}-${fillPercent}`;

        return (
          <button
            key={index}
            type="button"
            disabled={!interactive}
            onClick={() => handleStarClick(index)}
            onMouseEnter={() => interactive && setHoverRating(index)}
            className={`relative transition-transform duration-200 ${
              interactive ? 'cursor-pointer hover:scale-125 focus:scale-125' : 'cursor-default'
            }`}
            style={{ width: size, height: size }}
            aria-label={interactive ? `Rate ${index} out of 5 stars` : `Rating: ${rating} stars`}
          >
            <svg
              viewBox="0 0 24 24"
              className="w-full h-full"
              style={{
                stroke: '#2A2E3D', // obsidian-border
                strokeWidth: 1.5,
              }}
            >
              <defs>
                <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset={`${fillPercent}%`} stopColor="#C5A059" /> {/* copper */}
                  <stop offset={`${fillPercent}%`} stopColor="transparent" />
                </linearGradient>
              </defs>
              <path
                d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
                fill={`url(#${gradientId})`}
              />
            </svg>
          </button>
        );
      })}
    </div>
  );
}
