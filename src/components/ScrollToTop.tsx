import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'NOCTRA — Sculptural Lighting & Living Space Architecture',
  '/collection': 'Collection Index — NOCTRA Sculptural Luminaires',
  '/404': 'Void of Illumination (404) — NOCTRA',
};

export function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // Dynamic page title update based on current route
    if (pathname.startsWith('/product/')) {
      // For product pages, extract the product name or default to Product Edition
      const slug = pathname.replace('/product/', '');
      const formatted = slug
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
      document.title = `${formatted} — NOCTRA Sculptural Lighting`;
    } else if (ROUTE_TITLES[pathname]) {
      document.title = ROUTE_TITLES[pathname];
    } else {
      document.title = 'NOCTRA — Sculptural Lighting for Quiet Spaces';
    }

    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}
