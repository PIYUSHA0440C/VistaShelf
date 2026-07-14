import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Thumbnail } from './Thumbnail';
import { ZoomViewer } from './ZoomViewer';
import { useMediaQuery } from '../../hooks/useMediaQuery';

/**
 * Responsive image gallery.
 * - Desktop: Sticky layout, hover magnifying lens zoom, thumbnails list.
 * - Mobile: Swipe-friendly slideshow (via touch listeners), arrows, pagination dots.
 * - Animations: AnimatePresence crossfades, sliding thumbnail borders.
 * - Keyboard: Left/Right arrow key navigation when gallery is focused.
 */
export function ImageGallery({ images = [], layoutId = "" }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  // Reset index to 0 when the color variant/images array changes
  useEffect(() => {
    setActiveIndex(0);
  }, [images]);

  // Touch Swipe Handling for Mobile
  const [touchStartX, setTouchStartX] = useState(0);
  const minSwipeDistance = 50;

  const handleTouchStart = (e) => {
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  const handleTouchEnd = (e) => {
    const touchEndX = e.changedTouches[0].clientX;
    const diffX = touchStartX - touchEndX;

    if (diffX > minSwipeDistance) {
      handleNext();
    } else if (diffX < -minSwipeDistance) {
      handlePrev();
    }
  };

  // Keyboard navigation for accessibility
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    }
  };

  if (!images.length) return null;

  return (
    <div className="space-y-4">

      {/* Main Image Slider Frame */}
      <div
        className="relative w-full aspect-[4/3] rounded-lg bg-obsidian-low border border-obsidian-border/30 overflow-hidden select-none focus:outline-none"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Product image gallery"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={`${images[activeIndex]}-${activeIndex}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full"
          >
            {isDesktop ? (
              <ZoomViewer
                src={images[activeIndex]}
                alt={`Product detail view ${activeIndex + 1} of ${images.length}`}
                className="w-full h-full"
              />
            ) : (
              <motion.img
                layoutId={activeIndex === 0 ? layoutId : undefined}
                src={images[activeIndex]}
                alt={`Product detail view ${activeIndex + 1} of ${images.length}`}
                className="w-full h-full object-cover pointer-events-none"
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Mobile Navigation Arrows */}
        {images.length > 1 && !isDesktop && (
          <>
            <button
              onClick={handlePrev}
              type="button"
              className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-obsidian/70 border border-obsidian-border/40 text-slate-text hover:text-copper transition-colors duration-300 backdrop-blur-sm"
              aria-label="Previous image"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={handleNext}
              type="button"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-obsidian/70 border border-obsidian-border/40 text-slate-text hover:text-copper transition-colors duration-300 backdrop-blur-sm"
              aria-label="Next image"
            >
              <ChevronRight size={16} />
            </button>
          </>
        )}

        {/* Mobile Pagination indicator bar */}
        {images.length > 1 && !isDesktop && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10" role="tablist" aria-label="Image pagination">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                role="tab"
                aria-selected={i === activeIndex}
                aria-label={`View image ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === activeIndex ? 'w-5 bg-copper' : 'w-1.5 bg-slate-muted/40 hover:bg-slate-muted/70'
                }`}
              />
            ))}
          </div>
        )}

        {/* Image counter badge (desktop only) */}
        {isDesktop && images.length > 1 && (
          <div className="absolute bottom-3 right-3 text-[10px] font-display font-bold text-slate-muted bg-obsidian/70 border border-obsidian-border/40 rounded px-2.5 py-1 backdrop-blur-sm">
            {activeIndex + 1} / {images.length}
          </div>
        )}
      </div>

      {/* Thumbnails Strip */}
      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2" role="tablist" aria-label="Image thumbnails">
          {images.map((img, idx) => (
            <Thumbnail
              key={idx}
              image={img}
              isActive={idx === activeIndex}
              onClick={() => setActiveIndex(idx)}
              alt={`Product thumbnail ${idx + 1}`}
            />
          ))}
        </div>
      )}

    </div>
  );
}
