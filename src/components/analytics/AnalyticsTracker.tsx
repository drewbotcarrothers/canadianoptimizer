'use client';

import { useEffect } from 'react';
import {
  clipParam,
  isAffiliateAnchor,
  isStripeCheckoutUrl,
  trackAffiliateClick,
  trackBeginCheckout,
} from '@/lib/analytics';

function parseValue(raw: string | null): number | undefined {
  if (raw == null || raw === '') return undefined;
  const value = Number(raw);
  return Number.isFinite(value) ? value : undefined;
}

function handleTrackedClick(event: MouseEvent): void {
  const target = event.target;
  if (!(target instanceof Element)) return;

  const anchor = target.closest('a');
  if (!(anchor instanceof HTMLAnchorElement)) return;

  const href = anchor.href;
  const checkoutCta = anchor.hasAttribute('data-ga-begin-checkout');
  if (isStripeCheckoutUrl(href) || checkoutCta) {
    trackBeginCheckout({
      item_name: anchor.getAttribute('data-item-name') ?? undefined,
      item_id: anchor.getAttribute('data-ebook') ?? anchor.getAttribute('data-item-id') ?? undefined,
      value: parseValue(anchor.getAttribute('data-value')),
      currency: 'CAD',
    });
    return;
  }

  if (!isAffiliateAnchor(anchor)) return;

  let domain = '';
  try {
    domain = new URL(href).hostname;
  } catch {
    domain = '';
  }

  trackAffiliateClick({
    link_url: href,
    link_domain: domain,
    link_text: clipParam(anchor.textContent ?? ''),
  });
}

/**
 * Site-wide click delegate for checkout and affiliate conversions.
 * Mounted once in the root layout so blog HTML does not need per-post handlers.
 */
export default function AnalyticsTracker() {
  useEffect(() => {
    document.addEventListener('click', handleTrackedClick, true);
    document.addEventListener('auxclick', handleTrackedClick, true);
    return () => {
      document.removeEventListener('click', handleTrackedClick, true);
      document.removeEventListener('auxclick', handleTrackedClick, true);
    };
  }, []);

  return null;
}
