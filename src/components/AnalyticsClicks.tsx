'use client';

import { useEffect } from 'react';

export function AnalyticsClicks() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a');
      if (!anchor) return;

      const rawHref = anchor.getAttribute('href') || '';
      const fullHref = anchor.href || rawHref;
      if (!rawHref && !fullHref) return;

      if (fullHref.includes('wa.me') || fullHref.includes('api.whatsapp.com')) {
        const sectionId =
          anchor.closest('section[id]')?.getAttribute('id') ||
          (anchor.closest('header') ? 'header' : null) ||
          (anchor.closest('[role="dialog"]') ? 'modal' : null) ||
          'page';
        const label =
          anchor.textContent?.trim() ||
          anchor.getAttribute('aria-label') ||
          anchor.getAttribute('title') ||
          '';
        const linkLocation = label ? `${sectionId}: ${label}` : sectionId;

        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: 'click_whatsapp',
          link_url: fullHref,
          link_location: linkLocation,
        });
        return;
      }

      if (rawHref.startsWith('tel:')) {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: 'click_call',
          link_url: rawHref,
        });
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  return null;
}
