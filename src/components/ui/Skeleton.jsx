import React from 'react';

/**
 * A pulse animating placeholder skeleton component for loading state visualization.
 */
export function Skeleton({ className = '' }) {
  return (
    <div 
      className={`animate-pulse bg-[#1B1D25] border border-obsidian-border/40 rounded ${className}`}
      style={{ animationDuration: '1.5s' }}
    />
  );
}

/**
 * Pre-configured detailed skeleton matching the PDP layout.
 */
export function ProductSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 animate-pulse">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        
        {/* Gallery Left Skeleton (lg:col-span-7) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Breadcrumb Skeleton */}
          <Skeleton className="h-4 w-48" />
          
          {/* Main Visual Skeleton */}
          <Skeleton className="w-full aspect-[4/3] rounded-lg" />
          
          {/* Thumbnails Row */}
          <div className="flex gap-4">
            <Skeleton className="w-20 h-20 rounded-md" />
            <Skeleton className="w-20 h-20 rounded-md" />
            <Skeleton className="w-20 h-20 rounded-md" />
          </div>
        </div>

        {/* Product Info Right Skeleton (lg:col-span-5) */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-3">
            {/* Brand / Rating Row */}
            <div className="flex justify-between items-center">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-4 w-32" />
            </div>
            
            {/* Title */}
            <Skeleton className="h-12 w-4/5 rounded" />
          </div>

          {/* Price Block */}
          <div className="flex items-center gap-4 py-2 border-y border-obsidian-border/30">
            <Skeleton className="h-8 w-28" />
            <Skeleton className="h-5 w-20" />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>

          {/* Variant Selection */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Skeleton className="h-4 w-16" />
              <div className="flex gap-3">
                <Skeleton className="w-8 h-8 rounded-full" />
                <Skeleton className="w-8 h-8 rounded-full" />
                <Skeleton className="w-8 h-8 rounded-full" />
              </div>
            </div>
            
            <div className="space-y-2">
              <Skeleton className="h-4 w-12" />
              <div className="flex gap-3">
                <Skeleton className="w-28 h-10 rounded" />
                <Skeleton className="w-28 h-10 rounded" />
              </div>
            </div>
          </div>

          {/* Purchase Actions */}
          <div className="flex gap-4 pt-4">
            <Skeleton className="h-14 w-28 rounded-md" />
            <Skeleton className="h-14 flex-1 rounded-md" />
          </div>

          {/* Accordions Skeleton */}
          <div className="space-y-2 pt-6">
            <Skeleton className="h-12 w-full rounded" />
            <Skeleton className="h-12 w-full rounded" />
          </div>
        </div>
        
      </div>
    </div>
  );
}
