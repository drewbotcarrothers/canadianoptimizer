'use client';

import { useEffect, useRef, type ReactNode } from 'react';

interface ClientBlogContentProps {
  children: ReactNode;
}

/**
 * Lightweight client enhancer for server-rendered blog HTML.
 * Accepting `children` rather than a raw HTML string avoids serializing
 * the full article body a second time in the Next.js RSC Flight payload.
 */
export default function ClientBlogContent({ children }: ClientBlogContentProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleInternalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const collapsible = target.closest('.collapsible');

      if (collapsible && container.contains(collapsible)) {
        e.preventDefault();
        collapsible.classList.toggle('active');
        const contentArea = collapsible.nextElementSibling as HTMLElement | null;
        if (contentArea && contentArea.classList.contains('content')) {
          contentArea.classList.toggle('show');
        }
      }
    };

    container.addEventListener('click', handleInternalClick, true);
    return () => {
      container.removeEventListener('click', handleInternalClick, true);
    };
  }, []);

  return <div ref={containerRef}>{children}</div>;
}
