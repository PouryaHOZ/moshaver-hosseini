'use client';
import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import eitaaIcon from '@/public/icons/eitaa-colorful.svg';

// Promotional popup for entekhab-reshte.
// Uses React portal to render at document.body level (not inside layout flow).
// Fixed position center overlay, no scroll issues.
export default function PopupEitaa() {
  const [show, setShow] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (typeof window !== 'undefined' && window.location.pathname === '/entekhab-reshte') return;

    const alreadyShown = sessionStorage.getItem('entekhab-popup-shown');
    if (alreadyShown) return;

    const timer = setTimeout(() => {
      setShow(true);
      sessionStorage.setItem('entekhab-popup-shown', '1');
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  // Prevent body scroll when popup is open
  useEffect(() => {
    if (show && typeof document !== 'undefined') {
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = ''; };
    }
  }, [show]);

  if (!mounted || !show) return null;

  const popup = (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(7, 16, 32, 0.6)',
        backdropFilter: 'none',
        padding: '1rem',
        overflow: 'hidden',
      }}
      onClick={() => setShow(false)}
    >
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 10 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          onClick={(e) => e.stopPropagation()}
          style={{
            position: 'relative',
            width: 'min(440px, 90vw)',
            maxWidth: '90vw',
            maxHeight: '85vh',
            overflowY: 'auto', overflowX: 'hidden',
            background: 'linear-gradient(135deg, #fffde7 0%, #ffffff 40%, #ecfdf5 100%)',
            border: '2px solid rgba(16, 185, 129, 0.25)',
            borderRadius: '24px',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
            padding: '2rem 1.5rem 1.5rem',
            textAlign: 'center',
            direction: 'rtl',
          }}
        >
          {/* Shimmer background */}
          <div style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '24px',
            overflow: 'hidden',
            pointerEvents: 'none',
            zIndex: 0,
          }}>
            <motion.div
              animate={{ x: ['-50%', '150%'] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '50%',
                height: '100%',
                background: 'linear-gradient(90deg, transparent, rgba(16, 185, 129, 0.06), transparent)',
              }}
            />
          </div>

          {/* Close button */}
          <button
            onClick={() => setShow(false)}
            aria-label="بستن"
            style={{
              position: 'absolute',
              top: '0.75rem',
              left: '0.75rem',
              width: '32px',
              height: '32px',
              border: 'none',
              background: 'rgba(0, 0, 0, 0.04)',
              borderRadius: '50%',
              fontSize: '0.9rem',
              cursor: 'pointer',
              color: '#6b7280',
              zIndex: 10,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >✕</button>

          {/* Floating icon */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ position: 'relative', zIndex: 1, marginBottom: '0.5rem' }}
          >
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #10b981, #f59e0b)',
              boxShadow: '0 8px 24px rgba(16, 185, 129, 0.3)',
            }}>
              <span style={{ fontSize: '2rem' }}>🎓</span>
            </div>
          </motion.div>

          {/* Title with star sparkles */}
          <div style={{ position: 'relative', zIndex: 1 }}>
            {/* Star sparkles row */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '0.5rem' }} aria-hidden="true">
              <span style={{ color: '#f59e0b', fontSize: '0.9rem' }}>✦</span>
              <span style={{ color: '#f59e0b', fontSize: '0.7rem', opacity: 0.6 }}>✧</span>
              <span style={{ color: '#f59e0b', fontSize: '0.9rem' }}>✦</span>
            </div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#1f2937', margin: '0 0 0.15rem' }}>
              انتخاب رشته تخصصی کنکور
            </h2>
            <p style={{ fontSize: '1.1rem', fontWeight: 600, color: '#10b981', margin: '0 0 0.6rem' }}>
              با دکتر حسینی!
            </p>
            {/* Cohesive subtext from banner */}
            <p style={{ fontSize: '0.85rem', color: '#6b7280', fontWeight: 500, margin: '0 0 0.8rem', fontStyle: 'italic' }}>
              یکبار فرصت انتخاب رشته داری؛ با بهترین‌ها انجام بده!
            </p>
          </div>

          {/* Trust badge — rating + review count (matches banner) */}
          <div style={{
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            margin: '0 0 1rem',
            padding: '0.4rem 0.75rem',
            background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.08), rgba(245, 158, 11, 0.08))',
            borderRadius: '999px',
            border: '1px solid rgba(16, 185, 129, 0.2)',
          }}>
            <span style={{ color: '#f59e0b', fontSize: '0.8rem', letterSpacing: '1px' }}>★★★★★</span>
            <span style={{ fontSize: '0.9rem', fontWeight: 800, color: '#10b981' }}>۴.۹</span>
            <span style={{ fontSize: '0.75rem', color: '#6b7280' }}>(۲۵ نظر دانش‌آموز)</span>
          </div>

          {/* Marketing copy */}
          <p style={{
            position: 'relative',
            zIndex: 1,
            fontSize: '0.88rem',
            color: '#4b5563',
            lineHeight: 1.7,
            margin: '0 0 1rem',
            maxWidth: '320px',
            marginLeft: 'auto',
            marginRight: 'auto',
          }}>
            آینده تو با یک انتخاب درست رقم می‌خورد. بیش از ۸ سال تجربه و ۵۰۰+ قبولی
            در پزشکی و مهندسی. با یک جلسه متوجه تفاوت می شوید!
          </p>

          {/* Stats bar */}
          <div style={{
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.75rem',
            margin: '0 0 1.25rem',
            padding: '0.5rem 0.75rem',
            background: 'rgba(16, 185, 129, 0.05)',
            borderRadius: '12px',
          }}>
            {[
              { num: '۸+', label: 'سال تجربه' },
              { num: '۵۰۰+', label: 'قبولی' },
              { num: '۴۰+', label: 'دانشگاه' },
            ].map((s, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#10b981' }}>{s.num}</span>
                <span style={{ fontSize: '0.65rem', color: '#6b7280', marginTop: '2px' }}>{s.label}</span>
                {i < 2 && <span style={{ width: '1px', height: '24px', background: 'rgba(0,0,0,0.1)', position: 'absolute', right: `calc(${(i+1)*33}% - 8px)` }} />}
              </div>
            ))}
          </div>

          {/* CTA button */}
          <div style={{ position: 'relative', zIndex: 1 }}>
            <Link
              href="/entekhab-reshte"
              onClick={() => setShow(false)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '100%',
                padding: '0.875rem 1rem',
                background: 'linear-gradient(135deg, #10b981, #059669)',
                color: 'white',
                fontWeight: 700,
                fontSize: '1.05rem',
                borderRadius: '14px',
                textDecoration: 'none',
                marginBottom: '0.5rem',
                boxShadow: '0 6px 20px rgba(16, 185, 129, 0.35)',
              }}
            >
              <motion.span
                animate={{ scale: [1, 1.03, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                مشاوره انتخاب رشته تخصصی
              </motion.span>
            </Link>
            <a
              href="tel:09931434970"
              style={{
                display: 'block',
                width: '100%',
                padding: '0.7rem 1rem',
                background: 'white',
                color: '#374151',
                fontWeight: 600,
                fontSize: '0.95rem',
                border: '2px solid #e5e7eb',
                borderRadius: '14px',
                textDecoration: 'none',
                marginBottom: '0.75rem',
                direction: 'rtl',
              }}
            >
              <span>تماس مستقیم: </span>
              <bdi dir="ltr" style={{ unicodeBidi: 'isolate' }}>0993 143 4970</bdi>
            </a>
          </div>

          {/* Eitaa link */}
          <div style={{
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.4rem',
          }}>
            <Image src={eitaaIcon} alt="ایتا" width={16} height={16} />
            <a
              href="https://eitaa.com/rah_sefid"
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontSize: '0.75rem', color: '#6b7280', textDecoration: 'none' }}
            >
              کانال ایتا: @rah_sefid
            </a>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );

  // Use portal to render outside layout flow
  if (typeof document !== 'undefined') {
    return createPortal(popup, document.body);
  }
  return null;
}
