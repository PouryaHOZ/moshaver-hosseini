import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
// import { SpeedInsights } from '@vercel/speed-insights/next';
import { GoogleAnalytics } from '@next/third-parties/google';
import CanonicalUrl from './ui/canonical-url';
import Schema from './ui/schema';
import { Header, Footer } from './ui/header-footer';
import ClientCtaWrapper from './ui/client-cta-wrapper';
// import { Analytics } from '@vercel/analytics/react';
// import Script from 'next/script';
import PopupEitaa from './ui/popup';
import SkipToContent from './ui/components/SkipToContent';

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
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://moshaverhosseini.ir'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'fa_IR',
    url: 'https://moshaverhosseini.ir',
    siteName: 'مشاور کنکور دکتر حسینی',
    title: 'دکتر حسینی - بهترین مشاور کنکور در قم (تجربی، ریاضی) | برنامه ریزی درسی و تدریس خصوصی فیزیک و شیمی',
    description: 'دکتر محمدمهدی حسینی، مشاور برتر کنکور در قم با تخصص در رشته‌های تجربی و ریاضی. ارائه خدمات جامع مشاوره تحصیلی، برنامه ریزی درسی، انتخاب رشته و تدریس خصوصی فیزیک و شیمی. مشاوره حضوری و آنلاین برای موفقیت تضمینی در کنکور. با بیش از 6 سال تجربه و سابقه درخشان در تیزهوشان تهران و قم.',
    images: [
      {
        url: 'https://moshaverhosseini.ir/img/profile.webp',
        width: 1200,
        height: 630,
        alt: 'دکتر محمدمهدی حسینی - مشاور کنکور تجربی و ریاضی',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'دکتر حسینی - بهترین مشاور کنکور در قم (تجربی، ریاضی) | برنامه ریزی درسی و تدریس خصوصی فیزیک و شیمی',
    description: 'دکتر محمدمهدی حسینی، مشاور برتر کنکور در قم با تخصص در رشته‌های تجربی و ریاضی. ارائه خدمات جامع مشاوره تحصیلی, برنامه ریزی درسی, انتخاب رشته و تدریس خصوصی فیزیک و شیمی. مشاوره حضوری و آنلاین برای موفقیت تضمینی در کنکور. با بیش از 6 سال تجربه و سابقه درخشان در تیزهوشان تهران و قم.',
    images: ['https://moshaverhosseini.ir/img/profile.webp'],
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
    <html lang="fa" dir="rtl">
      <head>
        {/* Phase 3: Mobile Browser Optimization - Theme Color */}
        <meta name="theme-color" content="#f59e0b" />
        <meta name="msapplication-TileColor" content="#f59e0b" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        {/* <link rel="preconnect" href="https://www.transparenttextures.com" /> */}
        {/* Phase 1 LCP Optimization: Preload hero image for Largest Contentful Paint */}
        <link
          rel="preload"
          href="/img/introduction-image.webp"
          as="image"
          type="image/webp"
        />
        <meta name="google-site-verification" content="kwIp4Q-9Q6eXoZODnPlCbRND7mfVAkTQ6yiVUMqNAI0" />
        <meta name="apple-mobile-web-app-title" content="مشاوره حسینی" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());

              const hostname = window.location.hostname;
              const isDebugMode = hostname === 'localhost' || hostname === '127.0.0.1' || hostname.endsWith('.vercel.app') || hostname.endsWith('.netlify.com');

              gtag('config', 'G-LL8NF2QGS5', {
                'debug_mode': isDebugMode
              });
            `,
          }}
        />
        {/* Google Analytics is automatically deferred by @next/third-parties/google */}
        <GoogleAnalytics gaId="G-LL8NF2QGS5" />
        <CanonicalUrl />
        <Schema />
      </head>
      <body className={`${iranSans.variable} ${Morvarid.variable} ${Elham.variable} font-elham antialiased min-h-screen`}>
        <SkipToContent />
        <PopupEitaa />
        <Header />
        <ClientCtaWrapper />
        <div id="main-content" className='pt-20'>
          {children}
        </div>
        <Footer />
        {/* Vercel Analytics and Speed Insights are optimized by Vercel */}
        {/* <Analytics /> */}
        {/* <SpeedInsights /> */}
        {/* <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "uxyf3b96z5");
          `}
        </Script> */}
      </body>
    </html>
  );
}
