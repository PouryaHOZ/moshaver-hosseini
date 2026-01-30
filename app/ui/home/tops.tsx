import { UserCircleIcon } from '@heroicons/react/24/outline';
import React from 'react';
import TopElement from './top-element';
export default function Tops({ id }: { id: string }) {
    const topsList = [
        {
            name: 'ریحانه محمدی',
            avatar: UserCircleIcon,
            acceptance: 'دندانپزشکی شیراز'
        }, {
            name: 'سهیل سهیلی',
            avatar: UserCircleIcon,
            acceptance: 'دندانپزشکی سنندج'
        }, {
            name: 'فاطمه رضایی',
            avatar: UserCircleIcon,
            acceptance: 'دندانپزشکی اراک'
        }, {
            name: 'سید ارحام طباطبایی',
            avatar: UserCircleIcon,
            acceptance: 'دندانپزشکی رشت'
        }, {
            name: 'زهرا مرادی',
            avatar: UserCircleIcon,
            acceptance: 'داروسازی آزاد تهران'
        }, {
            name: 'محمدطاها رازقی',
            avatar: UserCircleIcon,
            acceptance: 'پزشکی بقیه الله تهران'
        }, {
            name: 'ماهان بیغال',
            avatar: UserCircleIcon,
            acceptance: 'پزشکی ساری'
        }, {
            name: 'علی نوروزی',
            avatar: UserCircleIcon,
            acceptance: 'پزشکی کرمان'
        }, {
            name: 'آرمان رفیعی',
            avatar: UserCircleIcon,
            acceptance: 'پزشکی اراک'
        }, {
            name: 'دینا شیرازی',
            avatar: UserCircleIcon,
            acceptance: 'هوشبری دانشگاه شهید بهشتی',
        }, {
            name: 'محمد جمشیدی',
            avatar: UserCircleIcon,
            acceptance: 'پزشکی دانشگاه اراک',
        }, {
            name: 'ساجده ملاحسینی',
            avatar: UserCircleIcon,
            acceptance: 'مهندسی شیمی دانشگاه قم',
        }, {
            name: 'محمدجواد بزرگیان',
            avatar: UserCircleIcon,
            acceptance: 'مهندسی برق دانشگاه تهران',
        }
    ];
    return (<div id={id} className="flex flex-col pb-12 md:pb-16 items-center gap-12 md:gap-16 bg-gradient-to-tr from-white to-emerald-50 py-16 md:py-20 shadow-2xl bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] border-b-4 border-blue-200">
        <div className="text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4">مشاور خصوصی کنکور: تعدادی از قبولی‌های سراسر کشور - 1404</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-emerald-500 mx-auto rounded-full"></div>
            <p className="text-gray-600 text-base sm:text-lg md:text-xl mt-4">دانشجویان ممتاز ما از سراسر کشور و قبولی‌های درخشان با بهترین مشاور کنکور</p>
        </div>
        <div className="flex flex-wrap items-center gap-6 md:gap-8 justify-center max-w-6xl mx-auto px-4">
            {topsList.map((student)=>(
                <TopElement key={`tops-element-${student.name}`} data={student}/>
            ))}
        </div>
    </div>);
}
