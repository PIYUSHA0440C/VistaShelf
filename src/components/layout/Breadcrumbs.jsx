import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

/**
 * A minimalist Breadcrumbs component to guide navigation on product detail pages.
 */
export function Breadcrumbs({ productTitle }) {
  return (
    <nav 
      aria-label="Breadcrumb"
      className="flex items-center gap-2.5 text-[10px] font-display font-semibold uppercase tracking-wider text-slate-muted mb-8"
    >
      <Link 
        to="/" 
        className="hover:text-copper focus:text-copper transition-colors duration-300"
      >
        Launchpad
      </Link>
      
      <ChevronRight size={10} className="text-obsidian-border" />
      
      <span className="opacity-60 cursor-default">
        Bespoke Crafts
      </span>
      
      {productTitle && (
        <>
          <ChevronRight size={10} className="text-obsidian-border" />
          <span className="text-copper font-bold truncate max-w-[150px] sm:max-w-none">
            {productTitle}
          </span>
        </>
      )}
    </nav>
  );
}
