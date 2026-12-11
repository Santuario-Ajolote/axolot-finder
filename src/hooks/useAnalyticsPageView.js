import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Hook that fires a GA4 page_view event on every route change.
 * Relies on the gtag script loaded in index.html.
 */
export default function useAnalyticsPageView() {
  const location = useLocation();

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;

    const pagePath = location.pathname + location.search;
    window.gtag('event', 'page_view', {
      page_path: pagePath,
      page_location: window.location.origin + pagePath,
      page_title: document.title,
    });
  }, [location.pathname, location.search]);
}