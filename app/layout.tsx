import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { GoogleAnalytics } from '@next/third-parties/google';
import CanonicalUrl from './ui/canonical-url';
import Schema from './ui/schema';
import { Header, Footer } from './ui/header-footer';
import ClientCtaWrapper from './ui/client-cta-wrapper';
import { Analytics } from '@vercel/analytics/react';

export const metadata: Metadata = {
  title: {
    default: 'دکتر حسینی - بهترین مشاور کنکور در قم (تجربی، ریاضی) | برنامه ریزی درسی و تدریس خصوصی فیزیک و شیمی',
    template: '%s | مشاور حسینی'
  },
  description: 'دکتر محمدمهدی حسینی، مشاور برتر کنکور در قم با تخصص در رشته‌های تجربی و ریاضی. ارائه خدمات جامع مشاوره تحصیلی، برنامه ریزی درسی، انتخاب رشته و تدریس خصوصی فیزیک و شیمی. مشاوره حضوری و آنلاین برای موفقیت تضمینی در کنکور. با بیش از 6 سال تجربه و سابقه درخشان در تیزهوشان تهران و قم.',
  keywords: [
    'مشاور کنکور قم',
    'بهترین مشاور کنکور قم',
    'مشاور کنکور تجربی قم',
    'مشاور کنکور ریاضی قم',
    'برنامه ریزی کنکور قم',
    'مشاوره تحصیلی قم',
    'تدریس فیزیک و شیمی قم',
    'تدریس خصوصی فیزیک قم',
    'تدریس خصوصی شیمی قم',
    'مشاور کنکور',
    'مشاوره کنکور',
    'تدریس فیزیک و شیمی',
    'مدرس فیزیک و شیمی',
    'دکتر حسینی',
    'دکتر محمدمهدی حسینی',
    'مشاور کنکور در قم',
    'آموزشگاه کنکور قم',
    'مشاوره انتخاب رشته کنکور قم',
    'مشاوره انگیزشی کنکور قم',
    'کلاس‌های مشاوره کنکور در قم',
    'معرفی منابع کنکور قم',
    'مشاوره تلفنی کنکور قم',
    'مشاوره کنکور آنلاین قم',
    'تکنیک‌های تست زنی کنکور قم',
    'مدیریت استرس کنکور قم',
    'مشاور تیزهوشان قم',
    'مدرس تیزهوشان قم',
    'مشاور کنکور دانشجوی پزشکی',
    'قبولی کنکور پزشکی قم',
    'آموزش فیزیک و شیمی کنکور',
    'تدریس فیزیک و شیمی دبیرستان',
    'برنامه‌ریزی کنکور پزشکی',
    'قبولی در رشته پزشکی',
    'مشاوره تحصیلی برای کنکور',
    'تدریس تخصصی فیزیک',
    'تدریس شیمی برای کنکور',
    'آمادگی برای امتحانات نهایی',
    'مشاوره تحصیلی برای تیزهوشان',
    'آمادگی کنکور تجربی و ریاضی',
    'برنامه‌ریزی درسی برای کنکور',
    'آموزش صفرتاصد کنکور',
    'مشاوره و تدریس برای مدارس تیزهوشان',
    'آموزشگاه کنکور برای رشته پزشکی',
    'مشاوره کنکور قم برای رشته پزشکی',
    'مشاوره و تدریس کنکور قم',
    'آموزشگاه کنکور تجربی قم',
    'آموزشگاه کنکور ریاضی قم',
    'مشاوره کنکور برای دانش‌آموزان قم',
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
    siteName: 'مشاور حسینی - مشاور کنکور در قم',
    title: 'دکتر حسینی - بهترین مشاور کنکور در قم (تجربی، ریاضی) | برنامه ریزی درسی و تدریس خصوصی فیزیک و شیمی',
    description: 'دکتر محمدمهدی حسینی، مشاور برتر کنکور در قم با تخصص در رشته‌های تجربی و ریاضی. ارائه خدمات جامع مشاوره تحصیلی، برنامه ریزی درسی، انتخاب رشته و تدریس خصوصی فیزیک و شیمی. مشاوره حضوری و آنلاین برای موفقیت تضمینی در کنکور. با بیش از 6 سال تجربه و سابقه درخشان در تیزهوشان تهران و قم.',
    images: [
      {
        url: 'https://moshaverhosseini.ir/img/profile.jpg',
        width: 1200,
        height: 630,
        alt: 'دکتر محمدمهدی حسینی - مشاور کنکور در قم',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'دکتر حسینی - بهترین مشاور کنکور در قم (تجربی، ریاضی) | برنامه ریزی درسی و تدریس خصوصی فیزیک و شیمی',
    description: 'دکتر محمدمهدی حسینی، مشاور برتر کنکور در قم با تخصص در رشته‌های تجربی و ریاضی. ارائه خدمات جامع مشاوره تحصیلی, برنامه ریزی درسی, انتخاب رشته و تدریس خصوصی فیزیک و شیمی. مشاوره حضوری و آنلاین برای موفقیت تضمینی در کنکور. با بیش از 6 سال تجربه و سابقه درخشان در تیزهوشان تهران و قم.',
    images: ['https://moshaverhosseini.ir/img/profile.jpg'],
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
        <link rel="preconnect" href="https://www.transparenttextures.com"/>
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
        <GoogleAnalytics gaId="G-LL8NF2QGS5"/>
        <CanonicalUrl/>
        <Schema/>
      </head>
      <body className={`${iranSans.variable} ${Morvarid.variable} ${Elham.variable} font-elham antialiased min-h-screen`}>
        <Header/>
        <ClientCtaWrapper/>
        {children}
        <Footer/>
        {/* Vercel Analytics and Speed Insights are optimized by Vercel */}
        <Analytics />
        <SpeedInsights/>
      </body>
    </html>
  );
}
