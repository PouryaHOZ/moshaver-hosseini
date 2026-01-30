import { UserCircleIcon } from '@heroicons/react/24/outline';
import { ForwardRefExoticComponent, RefAttributes, SVGProps } from 'react';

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

export default function Tops({ id }: { id: string }) {
  return (
    <div id={id} className="flex flex-col pb-12 md:pb-16 items-center gap-12 md:gap-16 bg-gradient-to-tr from-white to-blue-50 py-16 md:py-20 shadow-2xl border-b-4 border-emerald-200">
      <div className="text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4">
          نتایج درخشان کلاس‌های فیزیک و شیمی دکتر حسینی
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-amber-500 mx-auto rounded-full"></div>
        <p className="text-gray-600 text-base sm:text-lg md:text-xl mt-4">
          برخی از دانش‌آموزان موفق که با شرکت در کلاس‌های تدریس فیزیک و شیمی به اهداف خود رسیدند
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-6 md:gap-8 justify-center max-w-6xl mx-auto px-4">
        {topsList.map((student) => (
          <TopElement key={`tops-element-${student.name}`} data={student} />
        ))}
      </div>
    </div>
  );
}

type AvatarType = ForwardRefExoticComponent<
  Omit<SVGProps<SVGSVGElement>, 'ref'> & { title?: string; titleId?: string }
> & RefAttributes<SVGSVGElement>;

function TopElement({ data }: {
  data: {
    name: string;
    avatar: AvatarType;
    acceptance: string;
  };
}) {
  return (
    <div className="card-modern flex w-full md:w-80 justify-between items-center p-6 group hover:scale-105 transition-transform duration-300 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-amber-50 opacity-0 group-hover:opacity-100 active:opacity-100 transition-opacity duration-300"></div>
      <div className="flex flex-col flex-1 relative z-10">
        <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-center text-gray-800 group-hover:text-blue-600 active:text-blue-600 transition-colors">{data.name}</h3>
        <h4 className="text-sm sm:text-base md:text-lg text-gray-600 mt-1 font-medium">{data.acceptance}</h4>
      </div>
      <div className="relative z-10">
        <div className="size-16 md:size-20 bg-gradient-to-br from-blue-400 to-amber-200 rounded-full p-1 group-hover:scale-110 active:scale-110 transition-transform duration-300">
          <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
            <data.avatar className="size-12 md:size-16 text-gray-400" />
          </div>
        </div>
      </div>
    </div>
  );
}
