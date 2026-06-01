'use client'
import { usePathname } from "next/navigation";

export default function BreadcrumbSchema() {
  const pathname = usePathname();
  const pathSegments = pathname.split('/').filter(segment => segment !== '');
  const itemListElement = [
    {
      '@type': 'ListItem',
      'position': 1,
      'name': 'صفحه اصلی',
      'item': 'https://moshaverhosseini.ir/'
    }
  ];

  let currentPath = 'https://moshaverhosseini.ir';
  const segmentNames: { [key: string]: string } = {
    'qom': 'مشاور کنکور قم',
    'online': 'مشاور کنکور تجربی و ریاضی',
    'teaching': 'تدریس فیزیک و شیمی قم',
    'blog': 'وبلاگ',
    'contactus': 'تماس با ما'
  };

  pathSegments.forEach((segment, index) => {
    currentPath += `/${segment}`;
    itemListElement.push({
      '@type': 'ListItem',
      'position': index + 2,
      'name': segmentNames[segment] || decodeURIComponent(segment),
      'item': currentPath
    });
  });

  const res = `{
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": ${JSON.stringify(itemListElement)}
  }`;
  return (<script type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: res }}
  />)

};