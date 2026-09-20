// FIX V-19 (P1): Unified JSON-LD helper for server-rendered schema injection.
// Use this in any Server Component to emit structured data.
// The data object is serialized via JSON.stringify — safe for all JSON-LD.

import type { ReactNode } from 'react';

interface JsonLdProps {
  data: Record<string, unknown> | Record<string, unknown>[];
  id?: string;
}

export function JsonLd({ data, id }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      id={id}
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default JsonLd;
