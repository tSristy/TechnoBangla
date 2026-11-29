import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

/**
 * Scrolls to the top of the page whenever the route changes
 * (covers both link clicks and browser back/forward).
 */
export function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

/**
 * Internal link built on react-router's <Link>.
 * Clicking a link to the page you're already on smoothly scrolls to the top.
 */
export function AppLink({ to, className = '', children, onClick, ariaLabel }) {
  const { pathname } = useLocation();

  return (
    <Link
      to={to}
      aria-label={ariaLabel}
      className={className}
      onClick={(e) => {
        onClick?.();
        if (to === pathname && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }}
    >
      {children}
    </Link>
  );
}
