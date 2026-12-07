'use client';

import { useEffect } from 'react';
import { trackGaEvent } from '@/lib/analytics';

/**
 * Global delegated conversion listener for outbound WhatsApp and direct phone clicks.
 */
export default function GaConversionListener() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a') as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute('href') || '';
      const pagePath = window.location.pathname;
      const label = (anchor.innerText || anchor.getAttribute('aria-label') || '').trim().slice(0, 80);

      if (href.includes('wa.me') || href.includes('api.whatsapp.com')) {
        trackGaEvent('whatsapp_click', {
          link_url: href,
          link_text: label || 'WhatsApp Chat',
          page_path: pagePath,
        });
      } else if (href.startsWith('tel:')) {
        trackGaEvent('phone_click', {
          link_url: href,
          link_text: label || href.replace('tel:', ''),
          page_path: pagePath,
        });
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  return null;
}
