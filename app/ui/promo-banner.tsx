// Promotional banner — merged with header in a single sticky container in layout.tsx.
// Beautiful UI/UX with Persian geometric pattern background, animated blobs, and shimmer.
// Whole banner links to /entekhab-reshte.
// Server Component — no framer-motion needed (CSS animations only).

import Link from 'next/link';

export default function PromoBanner() {
  return (
    <Link
      href="/entekhab-reshte"
      className="block w-full no-underline focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2"
      aria-label="انتخاب رشته تخصصی با دکتر حسینی — کلیک کنید"
    >
      <div
        className="relative w-full overflow-hidden bg-gradient-to-l from-emerald-800 via-emerald-700 to-amber-700 transition-all duration-500 hover:brightness-110 group"
      >
        {/* === LAYER 1: Persian geometric SVG pattern === */}
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60' viewBox='0 0 60 60'%3E%3Cg fill='none' stroke='%23ffffff' stroke-width='1.2' fill-opacity='0.5'%3E%3Cpath d='M30 0 L60 30 L30 60 L0 30 Z'/%3E%3Cpath d='M30 12 L48 30 L30 48 L12 30 Z'/%3E%3Ccircle cx='30' cy='30' r='2.5' fill='%23ffffff' fill-opacity='0.8'/%3E%3Cpath d='M0 0 L12 12 M60 0 L48 12 M0 60 L12 48 M60 60 L48 48'/%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '30px 30px',
          }}
        />

        {/* === LAYER 2: Animated decorative blobs === */}
        <div className="absolute -top-16 -left-16 size-40 rounded-full bg-amber-400/30 blur-3xl animate-pulse" />
        <div
          className="absolute -bottom-16 -right-16 size-40 rounded-full bg-emerald-300/30 blur-3xl animate-pulse"
          style={{ animationDelay: '1.5s' }}
        />
        <div
          className="absolute top-1/2 left-1/3 size-24 rounded-full bg-amber-200/20 blur-2xl animate-pulse"
          style={{ animationDelay: '0.8s' }}
        />

        {/* === LAYER 3: Shimmer sweep === */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(110deg, transparent 30%, rgba(255,255,255,0.18) 50%, transparent 70%)',
            backgroundSize: '200% 100%',
            animation: 'shimmer 4s linear infinite',
          }}
        />

        {/* === LAYER 4: Content ===
            Mobile: ~16vh (1/6 of screen), PC: ~7vh (much shorter) */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 py-2 md:py-1.5 h-full min-h-[16vh] md:min-h-[7vh] gap-0.5 md:gap-1">
          {/* Headline */}
          <div className="flex items-center gap-2 md:gap-3">
            <span className="text-amber-200 text-base md:text-base drop-shadow-md">✦</span>
            <p className="text-white font-extrabold text-sm md:text-base leading-tight drop-shadow-lg">
              انتخاب رشته تخصصی با دکتر حسینی، بهترین مشاور کنکور
            </p>
            <span className="text-amber-200 text-base md:text-base drop-shadow-md">✦</span>
          </div>

          {/* Subtext */}
          <p className="text-emerald-50 text-xs md:text-xs font-medium leading-relaxed">
            یکبار فرصت انتخاب رشته داری، فرصت طلاییت رو از دست نده!
          </p>

          {/* CTA pill */}
          <div className="mt-0.5 md:mt-0 inline-flex items-center gap-1.5 md:gap-2 bg-white/15 backdrop-blur-md px-3 md:px-3.5 py-1 md:py-0.5 rounded-full border border-white/30 shadow-lg group-hover:bg-white/25 transition-all duration-300">
            <span className="text-white text-[10px] md:text-xs font-bold">
              مشاهده و انتخاب رشته
            </span>
            <svg
              className="size-3 md:size-3 text-white group-hover:-translate-x-1 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M11 17l-5-5m0 0l5-5m-5 5h12"
              />
            </svg>
          </div>
        </div>

        {/* === LAYER 5: Bottom accent strip === */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-l from-amber-400 via-emerald-400 to-amber-400" />
      </div>
    </Link>
  );
}
