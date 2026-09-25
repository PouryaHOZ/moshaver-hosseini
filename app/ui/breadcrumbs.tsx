import Link from 'next/link';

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
//
// Style unified with the contactus page: "/" text separators, gray links,
// semibold current page, and a soft gradient background (amber→emerald→blue)
// matching the page-section background of /contactus.
export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  // Don't render anything when there are no items (e.g. homepage) — avoids
  // an empty <nav> creating a visible gap between header and content.
  if (items.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb" className="relative z-20">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-gray-700 max-w-7xl mx-auto px-4 md:px-8 py-2.5">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={index} className="flex items-center gap-2">
              {index > 0 && <span className="text-gray-400 select-none">/</span>}
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="hover:text-amber-700 transition-colors"
                >
                  <span>{item.label}</span>
                </Link>
              ) : (
                <span className="text-gray-900 font-semibold">{item.label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
