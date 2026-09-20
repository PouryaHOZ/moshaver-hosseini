import Link from 'next/link';
import { ChevronLeftIcon } from '@heroicons/react/24/outline';

interface BreadcrumbItem {
  label: string
  href?: string
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[]
}

// FIX AUD-007 (P0): removed all microdata (itemscope/itemprop/itemtype).
// The JSON-LD BreadcrumbSchema component (app/ui/breadcrumb-schema.tsx)
// is the canonical source for BreadcrumbList schema; having both formats
// produced duplicate schema signals.
export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex items-center gap-2 text-sm text-gray-600">
        {items.map((item, index) => (
          <li key={index}>
            {index > 0 && <ChevronLeftIcon className="size-4 text-gray-500" />}
            {item.href ? (
              <Link
                href={item.href}
                className="hover:text-amber-600 transition-colors"
              >
                <span>{item.label}</span>
              </Link>
            ) : (
              <span className="text-gray-800 font-semibold">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
