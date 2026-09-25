import type { Metadata } from 'next';
import localFont from 'next/font/local';
import Script from 'next/script';
import './globals.css';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import Schema from './ui/schema';
import SpeculationRules from './ui/speculation-rules';
import WebVitalsReporter from './ui/web-vitals-reporter';
import { Header, Footer } from './ui/header-footer';
import ClientCtaWrapper from './ui/client-cta-wrapper';
import PopupEitaa from './ui/popup';
import PromoBanner from './ui/promo-banner';
import ScrollToTop from './ui/scroll-to-top';

export const metadata: Metadata = {
  title: {
    default: 'بهترین مشاور کنکور تجربی و ریاضی در سراسر کشور | دکتر حسینی',
    template: '%s | دکتر حسینی'
  },
  description: 'دکتر محمدمهدی حسینی، مشاور برتر کنکور و مدرس تخصصی فیزیک و شیمی. ارائه خدمات برنامه‌ریزی شخصی، مشاوره انتخاب رشته و تدریس مفهومی-تستی. مشاوره حضوری در قم و آنلاین در سراسر کشور. دانشجوی پزشکی و دبیر رسمی آموزش و پرورش.',
  keywords: [
    'دکتر حسینی مشاور کنکور',
    'بهترین مشاور کنکور قم',
    'تدریس فیزیک و شیمی کنکور قم',
    'مشاوره تحصیلی تلفنی',
    'برنامه ریزی کنکور تجربی',
    'تدریس خصوصی فیزیک قم',
    'تدریس خصوصی شیمی قم',
    'دکتر محمدمهدی حسینی',
    'مشاور کنکور دانشجوی پزشکی',
    'مدرس فیزیک و شیمی تیزهوشان',
    'مشاوره کنکور حضوری قم',
    'بهترین دبیر فیزیک قم',
    'بهترین دبیر شیمی قم',
    'برنامه ریزی کنکور ریاضی',
    'مشاوره انتخاب رشته قم',
    'آموزشگاه کنکور قم',
  ],
  authors: [{ name: 'دکتر محمدمهدی حسینی' }],
  creator: 'دکتر محمدمهدی حسینی',
  publisher: 'مشاور حسینی',
  // FIX AUD-021 (P1): link the PWA manifest via metadata API.
  manifest: '/manifest.webmanifest',
  // FIX P-08 (P1): preconnect to Clarity + Google Analytics for faster 3rd-party loading.
  // FIX P-06 (P1): image optimization — next/image handles AVIF/WebP + responsive sizes.
  other: {
    // Preconnect hints rendered as <link> tags in <head>
    link: [
      '<link rel="preconnect" href="https://www.clarity.ms" />',
      '<link rel="preconnect" href="https://scripts.clarity.ms" />',
      '<link rel="dns-prefetch" href="https://www.clarity.ms" />',
      '<link rel="dns-prefetch" href="https://www.googletagmanager.com" />',
    ],
  },
  // FIX AUD-083 (P2): removed manual icons config — Next.js App Router
  // auto-discovers app/icon.svg, app/icon.png, app/apple-icon.png,
  // app/favicon.ico and emits the correct <link> tags server-side.
  // The previous manual config declared apple-touch-icon as /icon.svg
  // (SVG), but iOS Safari requires PNG; the auto-generated /apple-icon.png
  // is the correct format.
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://moshaverhosseini.ir'),
  // FIX AUD-005 (P0): root-level canonical via metadata API (server-rendered).
  // FIX AUD-051 (P2): RSS feed autodiscovery via alternates.types.
  alternates: {
    canonical: '/',
    types: {
      'application/rss+xml': `${process.env.NEXT_PUBLIC_BASE_URL || 'https://moshaverhosseini.ir'}/feed.xml`,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'fa_IR',
    url: 'https://moshaverhosseini.ir',
    siteName: 'مشاور کنکور دکتر حسینی',
    title: 'دکتر حسینی - بهترین مشاور کنکور در قم (تجربی، ریاضی) | برنامه ریزی درسی و تدریس خصوصی فیزیک و شیمی',
    description: 'دکتر محمدمهدی حسینی، مشاور برتر کنکور در قم با تخصص در رشته‌های تجربی و ریاضی. ارائه خدمات جامع مشاوره تحصیلی، برنامه ریزی درسی، انتخاب رشته و تدریس خصوصی فیزیک و شیمی. مشاوره حضوری و آنلاین برای موفقیت تضمینی در کنکور. با بیش از 8 سال تجربه و سابقه درخشان در تیزهوشان تهران و قم.',
    // FIX AUD-089 (P2): removed images array — let /opengraph-image.tsx
    // auto-discover. The static URL was overriding the dynamic OG image
    // route that generates a per-route PNG via next/og ImageResponse.
  },
  twitter: {
    card: 'summary_large_image',
    title: 'دکتر حسینی - بهترین مشاور کنکور در قم (تجربی، ریاضی) | برنامه ریزی درسی و تدریس خصوصی فیزیک و شیمی',
    description: 'دکتر محمدمهدی حسینی، مشاور برتر کنکور در قم با تخصص در رشته‌های تجربی و ریاضی. ارائه خدمات جامع مشاوره تحصیلی, برنامه ریزی درسی, انتخاب رشته و تدریس خصوصی فیزیک و شیمی. مشاوره حضوری و آنلاین برای موفقیت تضمینی در کنکور. با بیش از 8 سال تجربه و سابقه درخشان در تیزهوشان تهران و قم.',
    // FIX AUD-089 (P2): removed images array — let /twitter-image.tsx
    // auto-discover if/when added. For now, /opengraph-image.tsx serves
    // both OG and Twitter card images via Next.js convention.
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'kwIp4Q-9Q6eXoZODnPlCbRND7mfVAkTQ6yiVUMqNAI0',
  },
};
const iranSans = localFont({
  src: './fonts/IRANSansXV.woff',
  variable: '--font-iransans',
  display: 'swap', // Ensure font-display is swap
});
const Morvarid = localFont({
  src: './fonts/far-morvarid.woff',
  variable: '--font-morvarid',
  display: 'swap', // Ensure font-display is swap
});
const Elham = localFont({
  src: './fonts/far-elham.woff',
  variable: '--font-elham',
  preload: true,
  display: 'swap'
});
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fa" dir="rtl" className="no-js">
      <head>
        {/* FIX AUD-048 (P2): remove .no-js class so CSS animations can take over.
            Inline script runs before hydration so there's no flash of static content. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.remove('no-js');" }} />
        <meta name="google-site-verification" content="kwIp4Q-9Q6eXoZODnPlCbRND7mfVAkTQ6yiVUMqNAI0" />
        <meta name="apple-mobile-web-app-title" content="مشاوره حسینی" />
        {/* FIX P-01 (P1): Google Analytics deferred to lazyOnload. */}
        {/* Loads gtag.js AFTER page is fully loaded — reduces initial JS payload by ~179KB. */}
        {/* Trade-off: first pageview tracked slightly later. Acceptable for this site. */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-LL8NF2QGS5"
          strategy="lazyOnload"
        />
        <Script id="ga-init" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            const hostname = window.location.hostname;
            const isDebugMode = hostname === 'localhost' || hostname === '127.0.0.1' || hostname.endsWith('.vercel.app') || hostname.endsWith('.netlify.com');
            gtag('config', 'G-LL8NF2QGS5', { debug_mode: isDebugMode });
          `}
        </Script>
      </head>
      <body className={`${iranSans.variable} ${Morvarid.variable} ${Elham.variable} font-elham antialiased min-h-screen`}>
        {/* FIX AUD-030 (P1): skip-to-content link for keyboard users; visible on focus. */}
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:bg-amber-500 focus:text-white focus:rounded-lg focus:shadow-lg">
          پرش به محتوای اصلی
        </a>
        <PopupEitaa />
        {/* ScrollToTop — scrolls to top on every route change (Next.js App Router preserves scroll otherwise) */}
        <ScrollToTop />
        {/* === Sticky merged header: PromoBanner + Header stay together when scrolling === */}
        <div className="sticky top-0 z-50 w-full shadow-md">
          <PromoBanner />
          <Header />
        </div>
        <ClientCtaWrapper />
        {/* FIX AUD-039 (P2): moved <Schema /> from <head> to top of <body>. */}
        <Schema />
        {/* FIX AUD-057 (P3): Speculation Rules for likely-next navigations. */}
        <SpeculationRules />
        <main id="main">
          {children}
        </main>
        <Footer />
        {/* FIX AUD-066 (P3): enable Vercel Analytics + SpeedInsights for field RUM. */}
        <Analytics />
        <SpeedInsights />
        {/* FIX AUD-065 (P3): useReportWebVitals for field CWV collection. */}
        <WebVitalsReporter />
        {/* FIX AUD-067 (P3): Microsoft Clarity session replay + heatmap analytics.
            strategy="afterInteractive" so it doesn't block first paint. */}
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "uxyf3b96z5");
          `}
        </Script>
      </body>
    </html>
  );
}
