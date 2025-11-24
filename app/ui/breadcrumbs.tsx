import Link from 'next/link';
import { ChevronLeftIcon } from '@heroicons/react/24/outline';

interface BreadcrumbItem {
  label: string
  href?: string
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[]
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex items-center gap-2 text-sm text-gray-600" itemScope itemType="https://schema.org/BreadcrumbList">
        {items.map((item, index) => (
          <li key={index} itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            {index > 0 && <ChevronLeftIcon className="size-4 text-gray-400" />}
            {item.href ? (
              <Link
                href={item.href}
                itemProp="item"
                className="hover:text-amber-600 transition-colors"
              >
                <span itemProp="name">{item.label}</span>
              </Link>
            ) : (
              <span itemProp="name" className="text-gray-800 font-semibold">{item.label}</span>
            )}
            <meta itemProp="position" content={String(index + 1)} />
          </li>
        ))}
      </ol>
    </nav>
  );
}
