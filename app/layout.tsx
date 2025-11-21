import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next"
import { GoogleAnalytics } from "@next/third-parties/google";
import CanonicalUrl from "./ui/canonical-url";
import Schema from "./ui/schema";
import {Header, Footer } from "./ui/header-footer";
import CTAFloat from "./ui/cta";
import { Analytics } from "@vercel/analytics/react";

export const metadata: Metadata = {
  title: {
    default: 'بهترین مشاور کنکور در قم | دکتر حسینی | تدریس فیزیک و شیمی',
    template: '%s | مشاور حسینی'
  },
  description: 'دکتر محمدمهدی حسینی - بهترین مشاور کنکور در قم | مشاوره کنکور تجربی و ریاضی | تدریس فیزیک و شیمی | دانشجوی پزشکی قم | دبیر رسمی آموزش و پرورش | مدرس تیزهوشان تهران و قم | بیش از 6 سال تجربه | قبولی خود را با ما تضمین کنید!',
  keywords: [
    'مشاور کنکور قم',
    'بهترین مشاور کنکور قم',
    'مشاور کنکور',
    'مشاوره کنکور قم',
    'تدریس فیزیک و شیمی قم',
    'مدرس فیزیک و شیمی قم',
    'تدریس فیزیک قم',
    'تدریس شیمی قم',
    'مشاور کنکور تجربی قم',
    'مشاور کنکور ریاضی قم',
    'مشاوره کنکور پزشکی قم',
    'دکتر حسینی',
    'دکتر محمدمهدی حسینی',
    'مشاور کنکور در قم',
    'آموزشگاه کنکور قم',
    'مشاوره تحصیلی قم',
    'برنامه ریزی کنکور قم',
    'تدریس خصوصی فیزیک قم',
    'تدریس خصوصی شیمی قم',
    'مشاور تیزهوشان قم',
    'مدرس تیزهوشان قم',
    'مشاور کنکور دانشجوی پزشکی',
    'قبولی کنکور پزشکی قم',
    'آموزش فیزیک و شیمی کنکور',
    'تدریس فیزیک و شیمی دبیرستان',
    'مشاوره کنکور تجربی',
    'مشاوره کنکور ریاضی',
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
    title: 'بهترین مشاور کنکور در قم | دکتر حسینی | تدریس فیزیک و شیمی',
    description: 'دکتر محمدمهدی حسینی - بهترین مشاور کنکور در قم | مشاوره کنکور تجربی و ریاضی | تدریس فیزیک و شیمی | دانشجوی پزشکی قم | دبیر رسمی آموزش و پرورش',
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
    title: 'بهترین مشاور کنکور در قم | دکتر حسینی',
    description: 'مشاور کنکور تجربی و ریاضی در قم | تدریس فیزیک و شیمی | دانشجوی پزشکی قم',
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
}
const iranSans = localFont({
  src: "./fonts/IRANSansXV.woff",
  variable: "--font-iransans"
})
const Morvarid = localFont({
  src: "./fonts/far-morvarid.woff",
  variable: "--font-morvarid"
})
const Elham = localFont({
  src: "./fonts/far-elham.woff",
  variable: "--font-elham"
})
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <meta name="google-site-verification" content="kwIp4Q-9Q6eXoZODnPlCbRND7mfVAkTQ6yiVUMqNAI0" />
        <meta name="apple-mobile-web-app-title" content="مشاوره حسینی" />
        <GoogleAnalytics gaId="G-LL8NF2QGS5"/>
        <CanonicalUrl/>
        <Schema/>
      </head>
      <body className={`${iranSans.variable} ${Morvarid.variable} ${Elham.variable} font-elham antialiased min-h-screen`}>
        <Header/>
        <CTAFloat/>
        {children}
        <Footer/>
        <Analytics />
        <SpeedInsights/>
      </body>
    </html>
  )
}
