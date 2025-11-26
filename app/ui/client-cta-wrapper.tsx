'use client';

import dynamic from 'next/dynamic';

const CTAFloat = dynamic(() => import('./cta'), { ssr: false });

export default function ClientCtaWrapper() {
  return <CTAFloat />;
}
