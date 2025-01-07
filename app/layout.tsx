import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next"

export const metadata: Metadata = {
  title: 'مشاوره کنکور و مدرس فیزیک و شیمی مدارس برتر | دکتر حسینی',
  description: 'دکتر محمد مهدی حسینی، دانشجوی پزشکی قم و دبیر رسمی آموزش و پرورش با 5 سال تجربه تدریس فیزیک و شیمی در تیزهوشان تهران. مشاوره کنکور تجربی و ریاضی، قبولی در پزشکی و رشته‌های برتر.',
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
const Khodkar = localFont({
  src: "./fonts/far-khodkar.woff",
  variable: "--font-khodkar"
})
const BZiba = localFont({
  src: "./fonts/b-ziba.woff",
  variable: "--font-bziba"
})
const Morvarid = localFont({
  src: "./fonts/far-morvarid.woff",
  variable: "--font-morvarid"
})
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fa" dir="rtl">
      <body className={`${iranSans.variable} ${Khodkar.variable} ${BZiba.variable} ${Morvarid.variable} font-iransans antialiased min-h-screen`}>
        {children}
        <SpeedInsights/>
      </body>
    </html>
  )
}
