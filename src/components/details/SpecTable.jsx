import React from 'react';

/**
 * A highly legible table component to present technical specifications 
 * and material properties of a product.
 */
export function SpecTable({ specs = [] }) {
  if (!specs.length) return null;

  return (
    <table className="w-full text-left text-xs font-sans border-collapse">
      <tbody>
        {specs.map((spec, i) => (
          <tr 
            key={i} 
            className="border-b border-obsidian-border/20 last:border-none hover:bg-obsidian-low/30 transition-colors duration-150"
          >
            <td className="py-3 pr-4 font-display font-bold uppercase tracking-wider text-slate-text w-1/3 max-w-[140px]">
              {spec.label}
            </td>
            <td className="py-3 pl-4 text-slate-muted font-light">
              {spec.value}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
