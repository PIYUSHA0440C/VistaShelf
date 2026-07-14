import React from 'react';
import { Badge } from '../ui/Badge';

/**
 * Clean currency and price block component.
 */
export function PriceBlock({ 
  price = 0, 
  originalPrice = 0, 
  discount = 0, 
  currency = '$' 
}) {
  const hasDiscount = discount > 0;

  return (
    <div 
      className="flex items-center gap-4 py-4 border-y border-obsidian-border/20"
      aria-label={`Price details. Current price is ${currency}${price}`}
    >
      {/* Current price */}
      <span className="font-display text-3xl font-bold text-slate-text tracking-tight">
        {currency}{price.toFixed(2)}
      </span>
      
      {/* Strikethrough pricing for discount deals */}
      {hasDiscount && (
        <div className="flex items-center gap-2.5">
          <span className="font-display text-sm text-slate-muted line-through opacity-60">
            {currency}{originalPrice.toFixed(2)}
          </span>
          
          <Badge variant="accent">
            Save {discount}%
          </Badge>
        </div>
      )}
    </div>
  );
}
