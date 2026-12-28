/**
 * Safe GA4 helpers. Every call no-ops during SSR and when gtag is missing
 * (ad blockers, failed script load). Never pass emails or other PII.
 */

type GtagPrimitive = string | number | boolean;
export type GtagEventParams = Record<string, GtagPrimitive | undefined>;

type WindowWithGtag = Window & {
  gtag?: (...args: unknown[]) => void;
};

function getGtag(): ((...args: unknown[]) => void) | null {
  if (typeof window === 'undefined') return null;
  const gtag = (window as WindowWithGtag).gtag;
  return typeof gtag === 'function' ? gtag : null;
}

export function currentPagePath(): string {
  if (typeof window === 'undefined') return '';
  return window.location.pathname;
}

/** Fire a GA4 event when `window.gtag` is available. Never throws. */
export function trackEvent(name: string, params: GtagEventParams = {}): void {
  const gtag = getGtag();
  if (!gtag) return;

  const cleaned: Record<string, GtagPrimitive> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) cleaned[key] = value;
  }

  try {
    gtag('event', name, cleaned);
  } catch {
    // A blocked or partial analytics stub must not break the page.
  }
}

export function trackGenerateLead(params: {
  form_location: string;
  page_path?: string;
}): void {
  trackEvent('generate_lead', {
    form_location: params.form_location,
    page_path: params.page_path ?? currentPagePath(),
  });
}

export function trackBeginCheckout(params: {
  item_name?: string;
  item_id?: string;
  value?: number;
  currency?: string;
  page_path?: string;
}): void {
  trackEvent('begin_checkout', {
    currency: params.currency ?? 'CAD',
    page_path: params.page_path ?? currentPagePath(),
    item_name: params.item_name,
    item_id: params.item_id,
    value: params.value,
  });
}

export function trackAffiliateClick(params: {
  link_url: string;
  link_domain: string;
  link_text: string;
  page_path?: string;
}): void {
  trackEvent('affiliate_click', {
    link_url: params.link_url,
    link_domain: params.link_domain,
    link_text: params.link_text,
    page_path: params.page_path ?? currentPagePath(),
  });
}

export function isStripeCheckoutUrl(href: string): boolean {
  try {
    const base = typeof window !== 'undefined' ? window.location.href : 'https://canadianoptimizer.com';
    return new URL(href, base).hostname === 'buy.stripe.com';
  } catch {
    return false;
  }
}

/** Affiliate / partner links are marked `rel="sponsored …"` or live inside an offer box. */
export function isAffiliateAnchor(anchor: HTMLAnchorElement): boolean {
  const rel = anchor.getAttribute('rel') ?? '';
  if (/\bsponsored\b/i.test(rel)) return true;
  return Boolean(anchor.closest('[data-offer-live], [data-affiliate]'));
}

export function clipParam(text: string, max = 100): string {
  const trimmed = text.replace(/\s+/g, ' ').trim();
  return trimmed.length > max ? trimmed.slice(0, max) : trimmed;
}
