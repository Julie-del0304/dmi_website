import { useEffect } from 'react';

/**
 * useWebSecurity
 * 
 * A custom hook to implement standard front-end protection measures.
 * Includes:
 * - Preventing accidental or intentional zooming (Ctrl + wheel, keyboard)
 * - Restricting access to DevTools (F12, common shortcuts)
 * - Customizing the context menu behavior
 */
export const useWebSecurity = () => {
  useEffect(() => {
    /**
     * Keydown handler to block specific system-level shortcuts.
     * We block zoom keys and DevTools triggers to maintain a consistent UI
     * and protect intellectual property from simple scraping.
     */
    const handleKeydownEvents = (event: KeyboardEvent) => {
      // 1. Block Zoom shortcuts: Ctrl + '+', '-', '0'
      const isZoomKey = (event.ctrlKey || event.metaKey) && (
        event.key === '=' || 
        event.key === '-' || 
        event.key === '0' || 
        event.key === '+'
      );

      // 2. Block DevTools & Source view shortcuts:
      // F12, Ctrl+Shift+I (Inspect), Ctrl+Shift+J (Console), Ctrl+Shift+C (Inspect Element), Ctrl+U (View Source)
      const isDevToolsKey = 
        event.key === 'F12' ||
        (event.ctrlKey && event.shiftKey && (event.key === 'I' || event.key === 'J' || event.key === 'C')) ||
        (event.ctrlKey && event.key.toLowerCase() === 'u');

      if (isZoomKey || isDevToolsKey) {
        event.preventDefault();
      }
    };

    /**
     * Context Menu handler.
     * Disabling the right-click menu is a simple way to discourage
     * casual image theft and focus users on the application interface.
     */
    const handleContextMenuEvent = (event: MouseEvent) => {
      event.preventDefault();
    };

    /**
     * Mouse Wheel handler.
     * Prevents Ctrl + Scroll zoom, which is often accidental and can
     * break precisely designed layouts.
     */
    const handleWheelEvent = (event: WheelEvent) => {
      // Passive: false is required to allow preventDefault() on wheel events in most browsers
      if (event.ctrlKey) {
        event.preventDefault();
      }
    };

    // Attach listeners
    window.addEventListener('keydown', handleKeydownEvents);
    window.addEventListener('contextmenu', handleContextMenuEvent);
    window.addEventListener('wheel', handleWheelEvent, { passive: false });

    // Proper cleanup on unmount
    return () => {
      window.removeEventListener('keydown', handleKeydownEvents);
      window.removeEventListener('contextmenu', handleContextMenuEvent);
      window.removeEventListener('wheel', handleWheelEvent);
    };
  }, []);
};
