import React from 'react';
import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';

/**
 * Custom 404 error page.
 */
export default function NotFoundPage() {
  return (
    <main className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <div className="p-5 bg-obsidian-low border border-obsidian-border rounded-full text-copper mb-6 animate-bounce">
        <Compass size={48} />
      </div>
      
      <h1 className="font-serif text-4xl md:text-5xl font-medium tracking-wide text-slate-text mb-4">
        Archive Not Found
      </h1>
      
      <p className="text-slate-muted text-sm max-w-md mb-8 leading-relaxed">
        The product specification or visual gallery you are looking for does not exist in our studio catalog.
      </p>
      
      <Link
        to="/"
        className="bg-copper hover:bg-copper-light text-obsidian px-8 py-3.5 rounded text-xs font-semibold uppercase tracking-widest transition-all duration-300 active:scale-95 shadow-glow-copper/20"
      >
        Return to Launchpad
      </Link>
    </main>
  );
}
