import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, ArrowUpRight } from 'lucide-react';
import { Badge } from '../ui/Badge';

/**
 * A premium grid card representing an individual product.
 * Features Framer Motion's layoutId for shared route transitions,
 * a metallic shine-effect on hover, and a reveal "Explore" hint.
 */
export function ProductCard({ product, index = 0 }) {
  const defaultColor = product.variants.colors[0];
  const defaultImage = defaultColor.images[0];
  const hasDiscount = product.discount > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.65,
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1]
      }}
      whileHover={{ y: -4 }}
      className="group relative bg-obsidian-surface/65 border border-obsidian-border/40 rounded-lg overflow-hidden glass-panel-hover shine-effect flex flex-col justify-between"
    >
      <Link
        to={`/product/${product.id}`}
        className="block focus:outline-none h-full flex flex-col justify-between"
        aria-label={`View ${product.title} by ${product.brand} — ${product.currency}${product.price.toFixed(2)}`}
      >

        {/* Visual Frame */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-obsidian-low border-b border-obsidian-border/20">

          {/* Badges Container */}
          <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 pointer-events-none">
            {hasDiscount && (
              <Badge variant="accent">
                {product.discount}% OFF
              </Badge>
            )}
            {!product.variants.sizes.some(s => s.isAvailable) && (
              <Badge variant="default">
                Archive Run
              </Badge>
            )}
          </div>

          {/* Dynamic Image with Route Transition capability and Clip-Path Reveal */}
          <motion.div
            className="w-full h-full"
            initial={{ clipPath: 'inset(100% 0 0 0)' }}
            whileInView={{ clipPath: 'inset(0% 0 0 0)' }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration: 0.8,
              delay: index * 0.1,
              ease: [0.77, 0, 0.175, 1], // Expo ease out
            }}
          >
            <motion.img
              layoutId={`product-image-${product.id}`}
              src={defaultImage}
              alt={product.title}
              className="w-full h-full object-cover transition-transform duration-[850ms] ease-luxury group-hover:scale-105"
              loading="lazy"
            />
          </motion.div>

          {/* Tactile Ambient Shadow Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

          {/* Explore CTA hint on hover */}
          <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
            <span className="flex items-center gap-1 text-[9px] font-display font-bold uppercase tracking-widest text-copper bg-obsidian/80 backdrop-blur-sm border border-copper/20 rounded px-2.5 py-1.5">
              Explore
              <ArrowUpRight size={10} />
            </span>
          </div>
        </div>

        {/* Content Details */}
        <div className="p-5 flex-1 flex flex-col justify-between gap-3">
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-[10px] font-display font-bold uppercase tracking-widest text-slate-muted">
              <span>{product.brand}</span>
              <div className="flex items-center gap-1 text-copper">
                <Star size={10} className="fill-copper text-copper" />
                <span className="font-display font-medium text-slate-text">{product.rating}</span>
              </div>
            </div>

            <h3 className="font-serif text-lg text-slate-text group-hover:text-copper transition-colors duration-300 line-clamp-1">
              {product.title}
            </h3>

            {/* Tagline preview */}
            {product.tagline && (
              <p className="text-[11px] text-slate-muted/70 font-serif italic line-clamp-1">
                {product.tagline}
              </p>
            )}
          </div>

          {/* Price Tag Block */}
          <div className="flex items-baseline gap-2 pt-2 border-t border-obsidian-border/20">
            <span className="font-display font-bold text-slate-text text-sm">
              {product.currency}{product.price.toFixed(2)}
            </span>
            {hasDiscount && (
              <span className="font-display text-[10px] text-slate-muted line-through opacity-70">
                {product.currency}{product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>

      </Link>
    </motion.div>
  );
}
