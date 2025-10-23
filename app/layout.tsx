import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next"
import { GoogleAnalytics } from "@next/third-parties/google";
import CanonicalUrl from "./ui/canonical-url";
import Schema from "./ui/schema";
import {Header, Footer } from "./ui/header-footer";

export const metadata: Metadata = {
  title: 'بهترین مشاور کنکور در قم | دکتر حسینی',
  description: 'دکتر محمدمهدی حسینی هستم، مشاور کنکور تجربی و ریاضی در قم | دانشجوی پزشکی قم | دبیر رسمی آموزش پرورش | مدرس فیزیک و شیمی تیزهوشان تهران و قم | قبولی خود را با ما تضمین کنید!',
  openGraph:{
    siteName:"مشاور حسینی",

  },
  keywords: [
    'دکتر محمد مهدی حسینی',
    'دکتر حسینی',
    'مشاور کنکور قم',
    'مشاوره کنکور پزشکی',
    'آموزشگاه کنکور قم',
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
  ]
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
        {children}
        <Footer/>
        <SpeedInsights/>
      </body>
    </html>
  )
}
