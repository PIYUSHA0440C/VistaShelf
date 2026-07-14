import { useState, useEffect } from 'react';

/**
 * A custom hook that returns true if the media query matches the viewport.
 * Useful for responsive features in JavaScript (e.g., checking if device is mobile).
 * 
 * @param {string} query - The CSS media query to evaluate (e.g., '(min-width: 1024px)')
 * @returns {boolean} matches - True if the viewport matches the query
 */
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    
    // Set initial state
    setMatches(media.matches);

    // Event listener handler
    const listener = (event) => {
      setMatches(event.matches);
    };

    // Listen for window changes
    media.addEventListener('change', listener);
    
    return () => {
      media.removeEventListener('change', listener);
    };
  }, [query]);

  return matches;
}
