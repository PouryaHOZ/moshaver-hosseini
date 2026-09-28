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
            Heading-sized text matching the first section's H1 scale.
            Mobile: bigger text (text-2xl), less side padding (px-2) so it fills the width.
            PC: slightly taller to fit the larger heading. */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-2 md:px-4 py-2 md:py-2 h-full min-h-[18vh] md:min-h-[10vh] gap-1 md:gap-1.5">
          {/* Headline — heading-sized, fills mobile width */}
          <h2 className="text-white font-extrabold text-2xl sm:text-3xl md:text-3xl lg:text-4xl leading-tight drop-shadow-lg tracking-tight">
            انتخاب رشته تخصصی کنکور با دکتر حسینی!
          </h2>

          {/* Subtext — one cohesive line */}
          <p className="text-emerald-50 text-sm sm:text-base md:text-base font-medium leading-relaxed">
            یکبار فرصت انتخاب رشته داری؛ با بهترین‌ها انجام بده!
          </p>
        </div>

        {/* === LAYER 5: Bottom accent strip === */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-l from-amber-400 via-emerald-400 to-amber-400" />
      </div>
    </Link>
  );
}
