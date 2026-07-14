import React from 'react';

/**
 * A highly customizable badge component for product categorization, status indicators, and tags.
 */
export function Badge({ children, variant = 'default', className = '' }) {
  const baseStyle = "inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase font-display border transition-all duration-300";
  
  const variants = {
    default: "bg-obsidian-low text-slate-muted border-obsidian-border",
    accent: "bg-copper/10 text-copper border-copper/20 shadow-glow-copper/10",
    success: "bg-emerald-950/30 text-emerald-400 border-emerald-500/20",
    warning: "bg-copper-amber/10 text-copper-amber border-copper-amber/20",
    error: "bg-rose-950/30 text-rose-400 border-rose-500/20"
  };

  return (
    <span className={`${baseStyle} ${variants[variant] || variants.default} ${className}`}>
      {children}
    </span>
  );
}
