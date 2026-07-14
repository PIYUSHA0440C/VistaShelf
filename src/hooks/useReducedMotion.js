import { useState, useEffect } from 'react';

/**
 * Returns true when the user has enabled "prefers-reduced-motion: reduce"
 * in their OS accessibility settings. Components should use this to swap
 * movement-heavy animations for simple fades or instant transitions.
 */
export function useReducedMotion() {
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(mql.matches);

    const handler = (event) => setPrefersReduced(event.matches);
    mql.addEventListener('change', handler);

    return () => mql.removeEventListener('change', handler);
  }, []);

  return prefersReduced;
}
