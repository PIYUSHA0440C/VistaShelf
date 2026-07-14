import React from 'react';
import { Link } from 'react-router-dom';

/**
 * A clean, purposeful footer for the VistaShelf product detail experience.
 */
export function Footer() {
  return (
    <footer className="bg-obsidian border-t border-obsidian-border/50 py-16 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

          {/* Brand Description */}
          <div className="md:col-span-2 space-y-6">
            <Link to="/" className="inline-block">
              <span className="font-serif text-2xl font-bold tracking-widest text-slate-text hover:text-copper transition-colors duration-300">
                VISTA<span className="text-copper">SHELF</span>
              </span>
            </Link>
            <p className="text-slate-muted text-sm leading-relaxed max-w-sm">
              A modern product detail experience — designed to help you explore,
              compare, and shop with confidence through rich imagery, interactive
              tools, and transparent product information.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-[11px] font-display font-semibold uppercase tracking-widest text-slate-text">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-slate-muted">
              <li>
                <Link to="/" className="hover:text-copper transition-colors duration-300">
                  All Products
                </Link>
              </li>
              <li>
                <span className="opacity-50 cursor-default">Shipping Info</span>
              </li>
              <li>
                <span className="opacity-50 cursor-default">Returns & Exchanges</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="text-[11px] font-display font-semibold uppercase tracking-widest text-slate-text">
              Stay Updated
            </h4>
            <p className="text-xs text-slate-muted leading-relaxed">
              Get notified about new arrivals and exclusive offers.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="flex items-center gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="w-full bg-obsidian-surface text-xs px-3 py-2.5 rounded border border-obsidian-border focus:border-copper/40 focus:outline-none transition-colors duration-300 text-slate-text placeholder:text-slate-muted/50"
                aria-label="Email for newsletter"
              />
              <button
                type="submit"
                className="bg-copper hover:bg-copper-light text-obsidian px-4 py-2.5 rounded text-xs font-semibold uppercase tracking-widest transition-colors duration-300 flex-shrink-0"
              >
                Join
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Credits */}
        <div className="pt-8 border-t border-obsidian-border/30 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-muted">
          <span>&copy; {new Date().getFullYear()} VistaShelf. All rights reserved.</span>
          <div className="flex gap-6">
            <span className="opacity-50 cursor-default">Terms &amp; Conditions</span>
            <span className="opacity-50 cursor-default">Privacy Policy</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
