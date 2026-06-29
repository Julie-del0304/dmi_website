import { useState, useEffect } from 'react';

/**
 * useScroll
 * 
 * A simple hook that tracks whether the user has scrolled past a certain threshold.
 * Useful for changing header transparency or showing "back to top" buttons.
 * 
 * @param threshold The number of pixels to scroll before the state changes (default: 50)
 * @returns boolean True if the user has scrolled past the threshold
 */
export const useScroll = (threshold: number = 50): boolean => {
  const [hasScrolledPast, setHasScrolledPast] = useState<boolean>(false);

  useEffect(() => {
    /**
     * Handler to check scroll position.
     * We use a descriptive name and store the "scrolled" state clearly.
     */
    const handleScrollTracking = () => {
      const currentScrollPosition = window.scrollY;
      setHasScrolledPast(currentScrollPosition > threshold);
    };

    window.addEventListener('scroll', handleScrollTracking);
    
    // Check once on mount in case the page is already scrolled (refresh)
    handleScrollTracking();

    return () => {
      window.removeEventListener('scroll', handleScrollTracking);
    };
  }, [threshold]);

  return hasScrolledPast;
};
