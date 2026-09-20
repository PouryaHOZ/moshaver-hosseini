import type { MetadataRoute } from 'next';

// FIX AUD-021 (P1): Next.js App Router convention for the PWA manifest.
// Served at /manifest.webmanifest (auto-negotiated content-type).
// Linked from root layout via metadata.manifest: '/manifest.webmanifest'.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'مشاوره دکتر حسینی',
    short_name: 'مشاوره حسینی',
    description: 'مشاور کنکور دکتر محمدمهدی حسینی - مشاوره تخصصی کنکور تجربی و ریاضی در قم و سراسر کشور',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#f59e0b',
    // FIX AUD-050 (P2): add purpose=any alongside maskable for non-maskable contexts.
    icons: [
      {
        src: '/web-app-manifest-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/web-app-manifest-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/web-app-manifest-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/web-app-manifest-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
    // Note: apple-touch-icon (180x180) should be declared in layout.tsx
    // metadata.icons.apple and the file placed at /public/apple-touch-icon.png.
  };
}
