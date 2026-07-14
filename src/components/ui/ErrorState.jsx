import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

/**
 * A beautiful, premium error display panel featuring animated elements 
 * and a robust retry action button.
 */
export function ErrorState({ 
  message = "A connection error occurred while loading this product.", 
  onRetry 
}) {
  return (
    <div className="max-w-md mx-auto my-16 px-6 py-10 rounded-lg bg-obsidian-low border border-rose-500/20 text-center shadow-2xl relative overflow-hidden">
      
      {/* Decorative background aura */}
      <div className="absolute -top-12 -left-12 w-24 h-24 bg-rose-500/5 rounded-full blur-2xl" />
      <div className="absolute -bottom-12 -right-12 w-24 h-24 bg-copper/5 rounded-full blur-2xl" />

      <div className="flex flex-col items-center">
        <div className="p-4 bg-rose-500/10 rounded-full border border-rose-500/20 mb-6 text-rose-400 animate-pulse">
          <AlertCircle size={32} />
        </div>
        
        <h3 className="font-serif text-2xl font-medium tracking-wide text-slate-text mb-3">
          Connection Interrupted
        </h3>
        
        <p className="text-slate-muted text-sm font-sans mb-8 leading-relaxed max-w-xs">
          {message}
        </p>

        {onRetry && (
          <button
            onClick={onRetry}
            className="group relative inline-flex items-center gap-2 px-6 py-3 overflow-hidden rounded-md border border-copper bg-transparent text-xs font-semibold uppercase tracking-widest text-copper transition-all duration-300 hover:bg-copper hover:text-obsidian active:scale-95"
          >
            <RefreshCw 
              size={14} 
              className="transition-transform duration-500 group-hover:rotate-180" 
            />
            Retry Connection
          </button>
        )}
      </div>
    </div>
  );
}
