'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import {
  clipParam,
  isAffiliateAnchor,
  isStripeCheckoutUrl,
  trackAffiliateClick,
  trackBeginCheckout,
  trackHomeSectionClick,
  trackScrollMilestone,
} from '@/lib/analytics';

const SCROLL_MILESTONES: ReadonlyArray<25 | 50 | 75 | 90> = [25, 50, 75, 90];

function parseValue(raw: string | null): number | undefined {
  if (raw == null || raw === '') return undefined;
  const value = Number(raw);
  return Number.isFinite(value) ? value : undefined;
}

function normalizeTargetUrl(href: string): string {
  try {
    const parsed = new URL(href, window.location.origin);
    if (parsed.origin === window.location.origin) {
      return `${parsed.pathname}${parsed.hash}`;
    }
    return parsed.href;
  } catch {
    return href;
  }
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

  const sectionEl = anchor.closest<HTMLElement>('[data-ga-section]');
  if (sectionEl) {
    const section = sectionEl.getAttribute('data-ga-section') ?? '';
    if (section) {
      const label =
        anchor.getAttribute('data-ga-label') ??
        anchor.textContent ??
        anchor.getAttribute('aria-label') ??
        '';
      const province =
        anchor.getAttribute('data-ga-province') ??
        sectionEl.getAttribute('data-ga-province') ??
        undefined;
      trackHomeSectionClick({
        section,
        label,
        target_url: normalizeTargetUrl(href),
        province,
      });
    }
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
 * Site-wide click delegate for checkout, affiliate, and homepage section links,
 * plus 25/50/75/90% scroll depth milestones per pathname.
 * Mounted once in the root layout so blog HTML does not need per-post handlers.
 */
export default function AnalyticsTracker() {
  const pathname = usePathname();

  useEffect(() => {
    document.addEventListener('click', handleTrackedClick, true);
    document.addEventListener('auxclick', handleTrackedClick, true);
    return () => {
      document.removeEventListener('click', handleTrackedClick, true);
      document.removeEventListener('auxclick', handleTrackedClick, true);
    };
  }, []);

  useEffect(() => {
    const fired = new Set<number>();
    let rafId: number | null = null;

    const checkScroll = () => {
      rafId = null;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 100) return;
      const pct = Math.round((window.scrollY / docHeight) * 100);
      for (const milestone of SCROLL_MILESTONES) {
        if (pct >= milestone && !fired.has(milestone)) {
          fired.add(milestone);
          trackScrollMilestone({
            percent_scrolled: milestone,
            page_path: pathname || window.location.pathname,
          });
        }
      }
    };

    const onScroll = () => {
      if (rafId != null) return;
      rafId = window.requestAnimationFrame(checkScroll);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId != null) window.cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  return null;
}
