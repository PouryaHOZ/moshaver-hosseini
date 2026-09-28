// Promotional banner — merged with header in a single sticky container in layout.tsx.
// Compact design: fits in ~1/5 (20vh) of screen height on both mobile and desktop.
// Desktop: horizontal layout (headline+subtext on right, CTA+badge on left in RTL).
// Mobile: vertical stack but tight (text sizes preserved).
// Corner sparkles + Persian geometric pattern + dual CTAs + trust badge.
// The ENTIRE banner is a single Link — clicking anywhere navigates to /entekhab-reshte.
// Server Component — no framer-motion needed (CSS animations only).

import Link from 'next/link';

export default function PromoBanner() {
  return (
    <Link
      href="/entekhab-reshte"
      className="block w-full no-underline focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2"
      aria-label="انتخاب رشته تخصصی کنکور با دکتر حسینی — کلیک کنید"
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

        {/* === LAYER 4: Corner star sparkles (decorative, no height impact) === */}
        <span className="absolute top-1.5 right-2 text-amber-200/70 text-sm md:text-base drop-shadow-md animate-pulse select-none" aria-hidden="true">✦</span>
        <span className="absolute top-1.5 left-2 text-amber-200/70 text-sm md:text-base drop-shadow-md animate-pulse select-none" style={{ animationDelay: '0.5s' }} aria-hidden="true">✦</span>
        <span className="absolute bottom-1.5 right-2 text-amber-200/70 text-xs md:text-sm drop-shadow-md animate-pulse select-none" style={{ animationDelay: '1s' }} aria-hidden="true">✧</span>
        <span className="absolute bottom-1.5 left-2 text-amber-200/70 text-xs md:text-sm drop-shadow-md animate-pulse select-none" style={{ animationDelay: '1.5s' }} aria-hidden="true">✧</span>

        {/* === LAYER 5: Content ===
            Mobile: vertical stack, centered, tight — content determines height (no min-h gap).
            Desktop: horizontal (headline+subtext right, CTA+badge left in RTL), ~12vh target. */}
        <div className="relative z-10 flex flex-col md:flex-row items-center md:items-center justify-center md:justify-between gap-1 md:gap-4 px-3 md:px-8 py-1.5 md:py-2.5 max-h-[20vh]">

          {/* === Right side (RTL start): headline + subtext === */}
          <div className="flex flex-col items-center md:items-start text-center md:text-right gap-0.5 md:gap-1 flex-1 min-w-0">
            {/* Headline — inline sparkles only on sm+, text-xl on mobile to fit one line */}
            <div className="flex items-center justify-center md:justify-start gap-1.5 md:gap-2">
              <span className="hidden sm:inline text-amber-200 text-xs md:text-sm drop-shadow-md" aria-hidden="true">✦</span>
              <h2 className="text-white font-extrabold text-xl sm:text-2xl md:text-2xl lg:text-3xl leading-tight drop-shadow-lg tracking-tight whitespace-nowrap cursor-pointer">
                انتخاب رشته تخصصی کنکور با دکتر حسینی!
              </h2>
              <span className="hidden sm:inline text-amber-200 text-xs md:text-sm drop-shadow-md" aria-hidden="true">✦</span>
            </div>
            <p className="text-emerald-50 text-sm sm:text-sm md:text-sm lg:text-base font-medium leading-relaxed">
              یکبار فرصت انتخاب رشته داری؛ با بهترین‌ها انجام بده!
            </p>
          </div>

          {/* === Left side (RTL end): CTA + trust badge — always in one row === */}
          <div className="flex flex-row items-center justify-center gap-1.5 md:gap-2 flex-shrink-0">
            {/* Primary CTA — white pill button (visual only; the whole banner is the link) */}
            <div
              className="inline-flex items-center gap-1 bg-white text-emerald-700 font-bold text-[11px] md:text-sm px-3 md:px-5 py-1.5 md:py-2 rounded-full shadow-xl group-hover:shadow-2xl group-hover:scale-105 transition-all duration-300 whitespace-nowrap cursor-pointer"
            >
              <span>شروع مشاوره</span>
              <svg
                className="size-3 md:size-4 text-emerald-700"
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

            {/* Trust badge — rating + review count */}
            <div className="flex items-center gap-1 bg-white/15 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/30 shadow-sm whitespace-nowrap">
              <span className="text-amber-300 text-xs">★★★★★</span>
              <span className="text-white text-xs md:text-sm font-bold">۴.۹</span>
              <span className="text-emerald-50 text-[10px] md:text-xs">(۲۵ نظر)</span>
            </div>
          </div>
        </div>

        {/* === LAYER 6: Bottom accent strip === */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 md:h-1 bg-gradient-to-l from-amber-400 via-emerald-400 to-amber-400" />
      </div>
    </Link>
  );
}
