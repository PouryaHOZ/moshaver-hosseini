'use client';

import { XMarkIcon } from '@heroicons/react/24/solid';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function RamadanOffer() {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    // Check if user already dismissed this session
    const dismissed = sessionStorage.getItem('ramadan-offer-dismissed');
    if (!dismissed) {
      // Small delay for smooth entrance
      const timer = setTimeout(() => setIsVisible(true), 500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    setIsDismissed(true);
    sessionStorage.setItem('ramadan-offer-dismissed', 'true');
  };

  // Don't render if dismissed
  if (isDismissed) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed top-0 left-0 right-0 z-50"
        >
          <div className="relative overflow-hidden">
            {/* Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-amber-500 via-amber-400 to-emerald-500" />
            
            {/* Decorative Pattern Overlay */}
            <div 
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }}
            />

            {/* Animated Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />

            {/* Content */}
            <div className="relative px-4 py-3 md:py-4">
              <div className="max-w-7xl mx-auto flex items-center justify-center gap-3 flex-wrap">
                {/* Crescent Moon Icon */}
                <div className="hidden sm:flex items-center justify-center">
                  <motion.div
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    className="text-amber-100"
                  >
                    <svg className="w-6 h-6 md:w-8 md:h-8" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 3a9 9 0 109 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 01-4.4 2.26 5.403 5.403 0 01-3.14-9.8c-.44-.06-.9-.1-1.36-.1z" />
                    </svg>
                  </motion.div>
                </div>

                {/* Text Content */}
                <div className="flex items-center flex-wrap justify-center gap-x-2 gap-y-1 text-white">
                  <span className="text-sm md:text-base font-medium">از شروع</span>
                  <span className="font-bold text-white drop-shadow-sm">ماه مبارک رمضان</span>
                  <span className="text-sm md:text-base font-medium">تا</span>
                  <span className="font-bold text-white drop-shadow-sm">عید نوروز</span>
                  <span className="text-sm md:text-base font-medium">ثبت‌نام‌ها با</span>
                  
                  {/* Animated Discount Text */}
                  <motion.span
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="inline-flex items-center gap-1 font-extrabold text-lg md:text-xl px-3 py-0.5 bg-white/20 backdrop-blur-sm rounded-full border border-white/30"
                  >
                    <span className="text-amber-100">✨</span>
                    <span className="bg-gradient-to-r from-yellow-200 via-white to-yellow-200 bg-clip-text text-transparent">
                      تخفیف ویژه
                    </span>
                    <span className="text-amber-100">✨</span>
                  </motion.span>
                  
                  <span className="text-sm md:text-base font-medium">همراه می‌باشد</span>
                </div>

                {/* Close Button */}
                <button
                  onClick={handleDismiss}
                  className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors group"
                  aria-label="بستن"
                >
                  <XMarkIcon className="w-4 h-4 md:w-5 md:h-5 text-white/80 group-hover:text-white transition-colors" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
