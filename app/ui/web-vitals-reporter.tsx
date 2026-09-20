// FIX AUD-065 (P3): web-vitals RUM collection.
// useReportWebVitals is Next.js's built-in hook for capturing Core Web
// Vitals from real users in production. It fires on every metric (LCP,
// INP, CLS, FCP, TTFB) with the actual field value, attribution data,
// and the page route. Send this data to your analytics endpoint, BigQuery,
// or SpeedCurve.
//
// Currently logs to GA4 (gtag) events. Replace with your own
// RUM endpoint when ready.

'use client';

import { useReportWebVitals } from 'next/web-vitals';

// Minimal gtag type to avoid `any` lint error.
declare global {
  interface Window {
    gtag?: (
      command: string,
      action: string,
      params: Record<string, string | number | undefined>
    ) => void;
  }
}

export function WebVitalsReporter() {
  useReportWebVitals((metric) => {
    // Send to GA4 via gtag (if loaded). Each metric becomes an event
    // with name "web_vitals" and custom parameters.
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'web_vitals', {
        metric_name: metric.name,
        metric_value: Math.round(metric.value * 1000) / 1000,
        metric_rating: metric.rating, // 'good' | 'needs-improvement' | 'poor'
        metric_id: metric.id,
        metric_delta: metric.delta,
        page_path: window.location.pathname,
      });
    }

    // TODO: when you have a dedicated RUM endpoint, POST the metric there:
    //   if (metric.rating !== 'good') {
    //     fetch('/api/rum', { method: 'POST', body: JSON.stringify(metric) });
    //   }
  });

  return null;
}

export default WebVitalsReporter;
