import Image from 'next/image';
import profile from '@/public/img/profile.webp';
import eitaaIcon from '@/public/icons/eitaa.svg';
import divarIcon from '@/public/icons/divar.svg';
import { PhoneIcon } from '@heroicons/react/24/solid';
import pouryaHOZ from '@/public/img/pourya-hoz-48.webp';
import Link from 'next/link';
export function Header() {
    return (<header className="flex flex-wrap z-50 px-3 md:px-8 shadow-md justify-between items-center fixed bg-white w-full border-b border-amber-100">
        <div className="flex justify-center md:gap-6 flex-1 items-center py-2">
            <p className="text-lg sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-amber-600 to-emerald-600 bg-clip-text text-transparent whitespace-nowrap">مشاور حسینی</p>
            <div className="relative">
                <Image src={profile} alt="عکس مشاور حسینی" className="size-12 md:size-16 rounded-full border-4 border-amber-200 shadow-lg hover:shadow-xl transition-shadow duration-300" width={64} height={64} sizes="(max-width: 768px) 48px, 64px" placeholder="blur"/>
            </div>
        </div>
        <nav className="flex justify-end flex-1 gap-2 md:gap-4 items-center whitespace-nowrap">
            <Link className="header-btn hover:bg-emerald-50 hover:border-emerald-400 hover:text-emerald-600 transition-all duration-300 font-semibold text-sm md:text-base" href="/entekhab-reshte">انتخاب رشته</Link>
            <Link className="header-btn hover:bg-amber-50 hover:border-amber-400 hover:text-amber-600 transition-all duration-300 font-semibold text-sm md:text-base" href="/contactus">تماس با ما</Link>
        </nav>
    </header>);
}

export function Footer() {
    return (
        <footer className="bg-gradient-to-b from-gray-100 to-gray-200 border-t-4 border-amber-300">
            <div className="flex pt-8 md:pt-12 pb-8 flex-col md:flex-row md:flex-wrap justify-evenly gap-8 md:gap-12 px-4 md:px-8 max-w-7xl mx-auto">
                {/* Site Navigation */}
                <div className="flex flex-col gap-4">
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-2">راهنمای سایت</h2>
                    <div className="flex flex-col gap-3 text-base sm:text-lg md:text-xl">
                        <Link href="/" className="text-gray-600 hover:text-amber-600 transition-colors font-medium w-fit">صفحه اصلی</Link>
                        <Link href="/entekhab-reshte" className="text-emerald-600 hover:text-emerald-800 transition-colors font-bold w-fit">انتخاب رشته کنکور</Link>
                        <Link href="/qom" className="text-gray-600 hover:text-amber-600 transition-colors font-medium w-fit">مشاوره در قم</Link>
                        <Link href="/qom/teaching" className="text-blue-600 hover:text-blue-800 transition-colors font-bold w-fit">تدریس فیزیک و شیمی (قم)</Link>
                        <Link href="/blog" className="text-gray-600 hover:text-amber-600 transition-colors font-medium w-fit">وبلاگ</Link>
                        <Link href="/contactus" className="text-gray-600 hover:text-amber-600 transition-colors font-medium w-fit">تماس با ما</Link>
                        {/* AUD-071 + AUD-072 (P3): trust pages linked from footer. */}
                        <Link href="/about" className="text-gray-600 hover:text-amber-600 transition-colors font-medium w-fit">درباره ما</Link>
                        <Link href="/privacy-policy" className="text-gray-600 hover:text-amber-600 transition-colors font-medium w-fit">حریم خصوصی</Link>
                        <Link href="/terms" className="text-gray-600 hover:text-amber-600 transition-colors font-medium w-fit">شرایط و قوانین</Link>
                    </div>
                </div>

                {/* Contact Information */}
                <div className="flex flex-col gap-4">
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-2">راه های ارتباطی</h2>
                    <div className="flex flex-col gap-4">
                        <Link
                            title="تلفن"
                            className="flex w-fit gap-3 text-xl md:text-2xl text-gray-700 items-center hover:text-amber-600 transition-colors group"
                            href="tel:09931434970"
                        >
                            <div className="p-2 bg-white rounded-full shadow-md group-hover:shadow-lg group-hover:scale-110 transition-all">
                                <PhoneIcon className="size-6 md:size-8 text-amber-600"/>
                            </div>
                            <span className="font-semibold text-base sm:text-lg md:text-xl lg:text-2xl">09931434970</span>
                        </Link>
                        <div className="flex gap-4">
                            <Link
                                rel="noopener"
                                title="لینک ایتا"
                                target="_blank"
                                href="https://eitaa.com/rah_sefid"
                                className="p-3 bg-white rounded-full shadow-md hover:shadow-lg hover:scale-110 transition-all"
                            >
                                <Image src={eitaaIcon} alt="ایتا دکتر حسینی" className="size-6 md:size-8" width={32} height={32} sizes="(max-width: 768px) 24px, 32px"/>
                            </Link>
                            <Link
                                rel="noopener"
                                title="لینک دیوار"
                                target="_blank"
                                href="https://divar.ir/v/%D9%85%D8%B4%D8%A7%D9%88%D8%B1%D9%87-%DA%A9%D9%86%DA%A9%D9%88%D8%B1-%D8%AA%D8%AF%D8%B1%DB%8C%D8%B3-%D8%AE%D8%B5%D9%88%D8%B5%DB%8C-%D9%81%DB%8C%D8%B2%DB%8C%DA%A9-%D8%B4%DB%8C%D9%85%DB%8C-%D8%AF%D8%A7%D9%86%D8%B4%D8%AC%D9%88%DB%8C-%D9%BE%D8%B2%D8%B4%DA%A9%DB%8C/AayFbVEb"
                                className="p-3 bg-white rounded-full shadow-md hover:shadow-lg hover:scale-110 transition-all"
                            >
                                <Image src={divarIcon} alt="دیوار دکتر حسینی" className="size-6 md:size-8" width={32} height={32} sizes="(max-width: 768px) 24px, 32px"/>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* About Section */}
                <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-4 mb-2">
                        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">مشاور حسینی</h2>
                        <div className="relative">
                            <Image
                                src={profile}
                                alt="عکس مشاور حسینی"
                                className="size-16 md:size-20 rounded-full border-4 border-amber-300 shadow-lg"
                                width={80} height={80}
                                sizes="(max-width: 768px) 64px, 80px"
                                placeholder="blur"/>
                        </div>
                    </div>
                    <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed max-w-xs">
                        مشاور کنکور و مدرس فیزیک و شیمی در قم<br/>
                        دانشجوی پزشکی قم<br/>
                        مشاور و مدرس تعدادی از دانشجویان پزشکی و مهندسی
                    </p>
                </div>
            </div>

            {/* Copyright Section - Enhanced for readability */}
            <div className="text-slate-800 text-sm md:text-base text-center border-t-2 border-amber-400 bg-gradient-to-r from-amber-200 to-amber-300 py-6 md:py-8 relative space-y-4">
                {/* Enhanced background for better contrast */}
                <div className="absolute inset-0 bg-gradient-to-b from-amber-200/95 to-amber-300/95"></div>

                    {/* Copyright Card - More prominent */}
                    <div className="py-3 px-6 bg-white rounded-2xl w-fit mx-auto border-2 border-amber-500/50 shadow-xl">
                        <p className="text-gray-800 font-semibold">
                            حقوق این سایت برای <span className="font-bold text-amber-700 text-base md:text-lg">دکتر محمدمهدی حسینی</span> محفوظ است
                        </p>
                    </div>

                    {/* Developer Credit - Enhanced design with Link */}
                    <Link
                        href="https://www.linkedin.com/in/pourya-hoz/"
                        target="_blank"
                        // FIX AUD-055 (P2): developer credit link - rel=nofollow sponsored
                        // since this is a paid developer attribution, not an organic citation.
                        rel="nofollow sponsored noopener noreferrer"
                        className="flex flex-col md:flex-row gap-3 md:gap-4 w-full justify-center items-center px-4 hover:scale-105 transition-transform duration-300 group z-20"
                    >
                        <div className="flex items-center gap-3 bg-white/95 rounded-full px-4 py-2 shadow-lg border border-amber-300/50 group-hover:border-amber-500 transition-colors">
                            <p className="text-gray-800 font-medium">
                                طراحی و توسعه و بهینه‌سازی
                            </p>
                            <span className="font-bold text-amber-700 text-base md:text-lg">پوریا حبیب اله زاده</span>
                        </div>
                        <div className='relative'>
                            <Image
                                quality={75}
                                src={pouryaHOZ}
                                className="size-12 md:size-14 rounded-full border-3 border-white shadow-xl object-cover group-hover:border-amber-400 transition-colors"
                                alt="پوریا حبیب اله زاده"
                                width={56} height={56} sizes="(max-width: 768px) 48px, 56px"
                            />
                        </div>
                    </Link>
            </div>

        </footer>
    );
}
