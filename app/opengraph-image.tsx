// FIX AUD-022 (P1): dynamic Open Graph image for the root layout.
// Uses next/og ImageResponse to render a 1200x630 PNG at /opengraph-image
// (Next.js App Router convention auto-discovers this file).
//
// For per-route OG images, place opengraph-image.tsx inside the route folder.
// E.g. app/blog/[slug]/opengraph-image.tsx for blog post OG images.

import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'دکتر محمدمهدی حسینی - مشاور کنکور تجربی و ریاضی';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
          height: '100%',
          background: 'linear-gradient(135deg, #fffde7 0%, #ffffff 45%, #e8f5e9 100%)',
          color: '#1a1a1a',
          fontFamily: 'serif',
          direction: 'rtl',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '32px',
          }}
        >
          <div
            style={{
              display: 'flex',
              width: '120px',
              height: '120px',
              borderRadius: '9999px',
              background: 'linear-gradient(135deg, #f59e0b, #10b981)',
              boxShadow: '0 12px 32px rgba(245, 158, 11, 0.35)',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '60px',
              color: '#ffffff',
            }}
          >
            د.ح
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: '72px',
            fontWeight: 900,
            color: '#1f2937',
            marginBottom: '20px',
            letterSpacing: '-1px',
          }}
        >
          دکتر حسینی
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: '32px',
            fontWeight: 500,
            color: '#374151',
            textAlign: 'center',
            padding: '0 60px',
          }}
        >
          بهترین مشاور کنکور تجربی و ریاضی در قم و سراسر کشور
        </div>
        <div
          style={{
            display: 'flex',
            marginTop: '24px',
            padding: '8px 24px',
            borderRadius: '9999px',
            background: 'linear-gradient(135deg, #f59e0b, #10b981)',
            color: '#ffffff',
            fontSize: '20px',
            fontWeight: 600,
          }}
        >
          moshaverhosseini.ir
        </div>
      </div>
    ),
    { ...size }
  );
}
