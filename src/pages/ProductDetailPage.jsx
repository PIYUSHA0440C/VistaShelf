import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { useProduct } from '../hooks/useProduct';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { ImageGallery } from '../components/gallery/ImageGallery';
import { ProductHeader } from '../components/product/ProductHeader';
import { PriceBlock } from '../components/product/PriceBlock';
import { VariantSelector } from '../components/product/VariantSelector';
import { QuantitySelector } from '../components/product/QuantitySelector';
import { AddToCartButton } from '../components/product/AddToCartButton';
import { AccordionSection } from '../components/details/AccordionSection';
import { SpecTable } from '../components/details/SpecTable';
import { RatingBreakdown } from '../components/reviews/RatingBreakdown';
import { ReviewCard } from '../components/reviews/ReviewCard';
import { RelatedProducts } from '../components/related/RelatedProducts';
import { ProductSkeleton } from '../components/ui/Skeleton';
import { ErrorState } from '../components/ui/ErrorState';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * The master Product Detail Page (PDP).
 * Implements staggered entrance, scroll reveals, responsive sticky gallery,
 * intersection-observed sticky CTA bar, and prefers-reduced-motion fallbacks.
 */
export default function ProductDetailPage({ onAddToCart }) {
  const { id } = useParams();
  const { data: product, isLoading, error, retry } = useProduct(id);
  const isMobileOrTablet = useMediaQuery('(max-width: 1023px)');
  const prefersReduced = useReducedMotion();

  // Local configurations
  const [activeColor, setActiveColor] = useState(null);
  const [activeSize, setActiveSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [openSections, setOpenSections] = useState({
    description: true,
    specs: false,
    shipping: false,
  });

  // Target ref for intersection tracking of the main purchase button
  const ctaContainerRef = useRef(null);
  const [showStickyBar, setShowStickyBar] = useState(false);

  // Synchronize variant defaults when product data resolves
  useEffect(() => {
    if (product) {
      setActiveColor(product.variants.colors[0]);
      const firstAvailableSize = product.variants.sizes.find(s => s.isAvailable);
      setActiveSize(firstAvailableSize ? firstAvailableSize.name : "");
      setQuantity(1);
    }
  }, [product]);

  // Observer to trigger sticky footer on mobile/tablet on scroll
  useEffect(() => {
    if (!product || !isMobileOrTablet) {
      setShowStickyBar(false);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setShowStickyBar(!entry.isIntersecting),
      { root: null, threshold: 0, rootMargin: "0px" }
    );

    const target = ctaContainerRef.current;
    if (target) observer.observe(target);

    return () => {
      if (target) observer.unobserve(target);
    };
  }, [product, isMobileOrTablet]);

  // --- Loading / Error states ---
  if (isLoading) return <ProductSkeleton />;
  if (error) return <main className="py-24"><ErrorState message={error} onRetry={retry} /></main>;
  if (!product) return null;

  const toggleSection = (sectionName) => {
    setOpenSections((prev) => ({
      ...prev,
      [sectionName]: !prev[sectionName],
    }));
  };

  const handleAddToCart = () => {
    if (onAddToCart) onAddToCart(quantity);
  };

  // Reduced-motion-aware entrance variants
  const fadeUp = prefersReduced
    ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
      };

  const stagger = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: prefersReduced ? 0 : 0.08 },
    },
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">

      {/* Dynamic Breadcrumbs with fade-in */}
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Breadcrumbs productTitle={product.title} />
      </motion.div>

      {/* Main PDP Grid: Gallery sticky left, details scroll right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

        {/* Left Column: Visual Gallery (lg:col-span-7) */}
        <motion.section
          className="lg:col-span-7 lg:sticky lg:top-24"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <ImageGallery
            images={activeColor ? activeColor.images : []}
            layoutId={`product-image-${product.id}`}
          />
        </motion.section>

        {/* Right Column: Configurations & Descriptions (lg:col-span-5) */}
        <section className="lg:col-span-5 space-y-8">

          {/* Header Metadata — animated internally */}
          <ProductHeader product={product} activeSize={activeSize} />

          {/* Pricing Tag with entrance */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: prefersReduced ? 0 : 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <PriceBlock
              price={product.price}
              originalPrice={product.originalPrice}
              discount={product.discount}
              currency={product.currency}
            />
          </motion.div>

          {/* Short teaser */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: prefersReduced ? 0 : 0.4 }}
            className="text-slate-muted text-sm leading-relaxed font-sans font-light"
          >
            Each specimen features subtle variance in pattern and texture due to the raw finish of its ingredients, making your allocation uniquely yours.
          </motion.p>

          {/* Variants Selectors */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: prefersReduced ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <VariantSelector
              colors={product.variants.colors}
              sizes={product.variants.sizes}
              activeColor={activeColor}
              activeSize={activeSize}
              onColorChange={setActiveColor}
              onSizeChange={setActiveSize}
            />
          </motion.div>

          {/* Quantities & Add to Cart Trigger */}
          <motion.div
            ref={ctaContainerRef}
            className="space-y-6 pt-4 border-t border-obsidian-border/20"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: prefersReduced ? 0 : 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-end gap-4">
              <div className="flex-shrink-0">
                <QuantitySelector
                  quantity={quantity}
                  onChange={setQuantity}
                  max={5}
                  disabled={!product.variants.sizes.some(s => s.isAvailable)}
                />
              </div>
              <div className="flex-1">
                <AddToCartButton
                  onClick={handleAddToCart}
                  disabled={!product.variants.sizes.some(s => s.isAvailable)}
                  className="w-full"
                />
              </div>
            </div>

            {/* Express processing secure notes */}
            <span className="text-[10px] text-slate-muted font-display uppercase tracking-widest text-center block">
              &bull; Secure packing &amp; insured courier tracking included &bull;
            </span>
          </motion.div>

          {/* Collapsible Details Accordions */}
          <motion.div
            className="pt-6 border-t border-obsidian-border/20 space-y-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: prefersReduced ? 0 : 0.6 }}
          >
            <AccordionSection
              title="Design Philosophy"
              isOpen={openSections.description}
              onClick={() => toggleSection('description')}
            >
              {product.description}
            </AccordionSection>

            <AccordionSection
              title="Technical Specifications"
              isOpen={openSections.specs}
              onClick={() => toggleSection('specs')}
            >
              <SpecTable specs={product.specs} />
            </AccordionSection>

            <AccordionSection
              title="Delivery &amp; Archival Storage"
              isOpen={openSections.shipping}
              onClick={() => toggleSection('shipping')}
            >
              {product.shipping}
            </AccordionSection>
          </motion.div>

        </section>
      </div>

      {/* Reviews Summary Section — scroll-reveal */}
      <motion.section
        id="reviews-section"
        className="mt-24 space-y-12"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={stagger}
      >
        <motion.div variants={fadeUp} className="space-y-1">
          <span className="text-[10px] font-display font-bold uppercase tracking-widest text-copper">
            Collector Verification
          </span>
          <h2 className="font-serif text-3xl font-medium tracking-wide text-slate-text">
            Studio Reviews
          </h2>
        </motion.div>

        <motion.div variants={fadeUp}>
          <RatingBreakdown
            rating={product.rating}
            reviewCount={product.reviewCount}
            breakdown={product.ratingBreakdown}
          />
        </motion.div>

        {product.reviews && product.reviews.length > 0 ? (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4"
            variants={stagger}
          >
            {product.reviews.map((review, i) => (
              <motion.div
                key={review.id}
                variants={fadeUp}
              >
                <ReviewCard review={review} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            variants={fadeUp}
            className="text-center py-10 bg-obsidian-surface/20 rounded border border-obsidian-border/20 text-slate-muted text-sm font-sans font-light"
          >
            No feedback entries logged for this specific series yet.
          </motion.div>
        )}
      </motion.section>

      {/* Related Products Carousel */}
      <RelatedProducts currentProductId={product.id} />

      {/* Sticky Mobile Add to Cart Bar */}
      <AnimatePresence>
        {showStickyBar && isMobileOrTablet && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: prefersReduced ? 0.1 : 0.35, ease: 'easeOut' }}
            className="fixed bottom-0 inset-x-0 z-40 glass-panel border-t border-obsidian-border p-4 shadow-2xl flex items-center justify-between gap-4"
          >
            {/* Visual preview */}
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={activeColor ? activeColor.images[0] : ""}
                alt={product.title}
                className="w-12 h-12 rounded object-cover border border-obsidian-border/40"
              />
              <div className="min-w-0">
                <h4 className="font-serif text-sm font-semibold text-slate-text truncate">
                  {product.title}
                </h4>
                <div className="flex items-center gap-2">
                  <span className="font-display font-bold text-xs text-copper">
                    {product.currency}{product.price.toFixed(2)}
                  </span>
                  {activeSize && (
                    <span className="text-[9px] font-display uppercase font-bold text-slate-muted">
                      ({activeSize.split(' ')[0]})
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Quick add trigger button */}
            <div className="flex-shrink-0 w-36">
              <AddToCartButton
                onClick={handleAddToCart}
                disabled={!product.variants.sizes.some(s => s.isAvailable)}
                className="w-full h-11"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}
