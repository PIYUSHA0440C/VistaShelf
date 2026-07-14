import React from 'react';
import { useProducts } from '../hooks/useProduct';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { ProductCard } from '../components/related/ProductCard';
import { Skeleton } from '../components/ui/Skeleton';
import { ErrorState } from '../components/ui/ErrorState';
import { TextReveal } from '../components/ui/TextReveal';
import { motion } from 'framer-motion';

/**
 * A thin launchpad landing page representing the studio entry.
 * Displays a beautifully stylized editorial hero heading and a responsive grid
 * of product cards. Used to prove routing and image expansion animations.
 */
export default function ProductLaunchpad() {
  const { data: products, isLoading, error, retry } = useProducts();
  const prefersReduced = useReducedMotion();

  // Reduced-motion-safe animation variants
  const heroMotion = prefersReduced
    ? { hidden: { opacity: 0 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 },
      };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-16">

      {/* Hero Header */}
      <section className="text-center max-w-2xl mx-auto space-y-5">
        <motion.span
          initial="hidden"
          animate="show"
          variants={heroMotion}
          transition={{ duration: 0.5 }}
          className="text-xs font-display font-bold uppercase tracking-[0.25em] text-copper inline-block"
        >
          VistaShelf &bull; Product Collection
        </motion.span>

        <motion.h1
          initial="hidden"
          animate="show"
          variants={heroMotion}
          transition={{ duration: 0.8, delay: prefersReduced ? 0 : 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-tight text-slate-text"
        >
          Explore every{' '}
          <span className="italic text-copper text-glow-copper">detail</span>{' '}
          before you decide.
        </motion.h1>

        <TextReveal
          as="p"
          text="Click into any product below to experience rich imagery, detailed specifications, and interactive tools designed to help you shop with confidence."
          delay={0.2}
          className="text-slate-muted text-sm sm:text-base max-w-lg mx-auto leading-relaxed font-sans"
        />

        {/* Decorative divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: prefersReduced ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="w-16 h-px bg-gradient-to-r from-transparent via-copper to-transparent mx-auto"
        />
      </section>


      {/* API States: Loading / Error / Grid Success */}
      {isLoading ? (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 pt-8">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((index) => (
            <div key={index} className="space-y-4">
              <Skeleton className="aspect-[4/3] w-full rounded-lg" />
              <div className="flex justify-between items-center">
                <Skeleton className="h-3 w-16" />
                <Skeleton className="h-3 w-12" />
              </div>
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-4 w-1/3" />
            </div>
          ))}
        </section>
      ) : error ? (
        <section className="pt-8">
          <ErrorState message={error} onRetry={retry} />
        </section>
      ) : (
        <section className="pt-8">
          <motion.div
            initial="hidden"
            animate="show"
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: {
                  staggerChildren: prefersReduced ? 0 : 0.06
                }
              }
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
          >
            {products.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
              />
            ))}
          </motion.div>
        </section>
      )}

    </main>
  );
}
