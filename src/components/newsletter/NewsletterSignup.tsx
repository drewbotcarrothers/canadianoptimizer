'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { trackGenerateLead } from '@/lib/analytics';

export const REACH_FORM_ID = 'e1c5935a-e523-4e95-a290-d4b348852408';
export const REACH_EMBED_SCRIPT_SRC = 'https://cdn-reach.hostinger.com/js/embed.js';
export const REACH_HOSTED_FORM_URL = `https://reach-forms.hostingerusercontent.com/form/${REACH_FORM_ID}`;
export const CHECKLIST_PDF_HREF = '/downloads/2027-canadian-tax-tfsa-checklist.pdf';

declare global {
  interface Window {
    __reachEmbed?: {
      init?: () => void;
      destroyAll?: () => void;
    };
  }
}

type NewsletterSignupProps = {
  variant?: 'card' | 'compact';
  eyebrow?: string;
  heading?: string;
  description?: string;
  hidePreviewLink?: boolean;
  className?: string;
};

const HIGHLIGHTS = [
  '2027 TFSA ($7,500), RRSP ($35,390), FHSA & RESP caps in one sheet',
  'CRA T4127 2027 federal brackets + CPP, CPP2, QPP & EI maximums',
  'Step-by-step calendar from Jan 1 reset through March 1 & April 30 deadlines',
];

export default function NewsletterSignup({
  variant = 'card',
  eyebrow = 'Free 2027 Canadian Tax Checklist + Newsletter',
  heading = 'Get the 2027 Canadian Tax & TFSA/RRSP Optimization Checklist',
  description = 'Join Andrew’s free Canadian Optimizer email list for CRA tax-rule alerts, 2027 registered-account strategies, and new calculators—plus instant access to our printable 2-page 2027 PDF checklist.',
  hidePreviewLink = false,
  className = '',
}: NewsletterSignupProps) {
  const slotRef = useRef<HTMLDivElement | null>(null);
  const leadTrackedRef = useRef(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const slot = slotRef.current;
    const onSubmitted = () => {
      setSubmitted(true);
      if (leadTrackedRef.current) return;
      leadTrackedRef.current = true;
      const pagePath = window.location.pathname;
      trackGenerateLead({
        form_location: `${pagePath}#newsletter-${variant}`,
        page_path: pagePath,
      });
    };
    slot?.addEventListener('reach:form-submitted', onSubmitted);

    if (typeof window !== 'undefined') {
      const existing = document.querySelector<HTMLScriptElement>(
        `script[src="${REACH_EMBED_SCRIPT_SRC}"]`
      );
      if (existing) {
        window.__reachEmbed?.init?.();
      } else {
        const script = document.createElement('script');
        script.src = REACH_EMBED_SCRIPT_SRC;
        script.async = true;
        script.onload = () => {
          window.__reachEmbed?.init?.();
        };
        document.body.appendChild(script);
      }
    }

    return () => {
      slot?.removeEventListener('reach:form-submitted', onSubmitted);
    };
  }, [variant]);

  const isCompact = variant === 'compact';

  return (
    <section
      aria-label="Newsletter signup and free 2027 Canadian tax checklist"
      className={`print:hidden rounded-2xl border border-gray-200 bg-light-slate shadow-sm overflow-hidden ${className}`}
    >
      <div
        className={
          isCompact
            ? 'p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start'
            : 'p-7 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center'
        }
      >
        <div className={isCompact ? 'lg:col-span-6' : 'lg:col-span-7'}>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-canadian-red bg-red-50 border border-red-100 px-3 py-1 rounded-full mb-3">
            {eyebrow}
          </span>
          <h2
            className={
              isCompact
                ? 'text-xl md:text-2xl font-bold text-charcoal mb-2.5 leading-snug'
                : 'text-2xl md:text-3xl font-bold text-charcoal mb-3 leading-tight'
            }
          >
            {heading}
          </h2>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-4">
            {description}
          </p>

          <ul className="space-y-2 text-sm text-gray-700 mb-5">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="text-canadian-red font-bold shrink-0" aria-hidden="true">
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-gray-500">
            <span>100% free &middot; No spam &middot; Unsubscribe anytime</span>
            {!hidePreviewLink && (
              <Link
                href="/2027-tax-checklist/"
                className="text-canadian-red font-semibold hover:underline"
              >
                Preview the interactive checklist &rarr;
              </Link>
            )}
          </div>
        </div>

        <div className={isCompact ? 'lg:col-span-6' : 'lg:col-span-5'}>
          <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-xs">
            <div
              ref={slotRef}
              data-reach-form={REACH_FORM_ID}
              className="min-h-[290px]"
            />
            <noscript>
              <div className="text-sm text-gray-700 space-y-3">
                <p>
                  JavaScript is turned off. Use our hosted signup form to join Canadian Optimizer and get the 2027 checklist:
                </p>
                <a
                  href={REACH_HOSTED_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-canadian-red text-white font-semibold px-5 py-2.5 rounded-lg hover:bg-canadian-red-hover"
                >
                  Open Signup Form &rarr;
                </a>
              </div>
            </noscript>

            {submitted && (
              <div
                role="status"
                className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950"
              >
                <p className="font-semibold mb-2">
                  Your 2027 Canadian Tax Checklist is ready:
                </p>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={CHECKLIST_PDF_HREF}
                    download
                    className="inline-flex items-center px-3.5 py-2 rounded-md bg-canadian-red text-white font-semibold hover:bg-canadian-red-hover"
                  >
                    Download PDF (2 pages)
                  </a>
                  {!hidePreviewLink && (
                    <Link
                      href="/2027-tax-checklist/"
                      className="inline-flex items-center px-3.5 py-2 rounded-md bg-white border border-gray-300 text-charcoal font-semibold hover:border-canadian-red"
                    >
                      Open Interactive Checklist
                    </Link>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
