import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next"

export const metadata: Metadata = {
  title: 'مشاور دکتر حسینی',
  description: 'دکتر محمد مهدی حسینی، دانشجوی پزشکی قم و دبیر رسمی آموزش و پرورش با 5 سال تجربه تدریس فیزیک و شیمی در تیزهوشان تهران. مشاوره کنکور تجربی و ریاضی، قبولی در پزشکی و رشته‌های برتر.',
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
    <html lang="en">
      <body className={`${iranSans.variable} ${Khodkar.variable} ${BZiba.variable} ${Morvarid.variable} font-iransans antialiased min-h-screen`}>
        {children}
        <SpeedInsights/>
      </body>
    </html>
  )
}
