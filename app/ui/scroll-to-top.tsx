'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Scrolls to the top of the page on every route change.
 *
 * Next.js App Router preserves scroll position by default for back/forward
 * navigation, but for in-app Link clicks it should reset to top. This hook
 * forces a scroll-to-top on pathname change, EXCEPT when the user is only
 * changing the hash fragment (anchor links like #faq).
 */
export default function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    // If the URL has a hash, let the browser handle the scroll to the anchor.
    if (typeof window !== 'undefined' && window.location.hash) {
      return;
    }
    // Otherwise, scroll to top instantly on route change.
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
