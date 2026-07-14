import React from 'react';
import { motion } from 'framer-motion';
import { useProducts } from '../../hooks/useProduct';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { ProductCard } from './ProductCard';
import { Skeleton } from '../ui/Skeleton';

/**
 * Related products section at the bottom of the PDP.
 * Features whileInView scroll-reveal with staggered card animations.
 * Filters out the currently active product and limits recommendations to 4 items.
 */
export function RelatedProducts({ currentProductId }) {
  const { data: products, isLoading, error } = useProducts();
  const prefersReduced = useReducedMotion();

  if (error) return null; // Fail silently for secondary content

  const relatedList = products
    .filter((p) => p.id !== currentProductId)
    .slice(0, 4);

  if (!isLoading && relatedList.length === 0) return null;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: prefersReduced ? 0 : 0.1 },
    },
  };

  const itemVariants = prefersReduced
    ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 30 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
        },
      };

  return (
    <motion.section
      className="space-y-8 mt-24 border-t border-obsidian-border/20 pt-16"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={containerVariants}
    >
      {/* Editorial Title */}
      <motion.div variants={itemVariants} className="space-y-1">
        <span className="text-[10px] font-display font-bold uppercase tracking-widest text-copper">
          Curated Companion Pieces
        </span>
        <h2 className="font-serif text-3xl font-medium tracking-wide text-slate-text">
          You May Also Appreciate
        </h2>
      </motion.div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="space-y-4">
              <Skeleton className="aspect-[4/3] w-full rounded-lg" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-1/2 rounded" />
                <Skeleton className="h-3 w-1/3 rounded" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedList.map((product, index) => (
            <motion.div key={product.id} variants={itemVariants}>
              <ProductCard product={product} index={index} />
            </motion.div>
          ))}
        </div>
      )}
    </motion.section>
  );
}
