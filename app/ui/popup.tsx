'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import styles from './PopupEitaa.module.css';
import eitaaIcon from '@/public/icons/eitaa-colorful.svg';

export default function PopupEitaa() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 6000); // بعد ۶ ثانیه
    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <AnimatePresence>
      {show && (
        <>
          <motion.div
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            exit={{ opacity: 0 }}
            onClick={() => setShow(false)}
          />

          <motion.div
            className={styles.popup}
            initial={{ opacity: 0, y: 30, scale: 0.9, transform: "revert-layer" }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <div className={styles.headerBar}>
              <span className={styles.badgeFree}>مشاوره رایگان</span>
              <button
                className={styles.closeBtn}
                onClick={() => setShow(false)}
                aria-label="بستن"
              >
                ✕
              </button>
            </div>

            <div className={styles.body}>
              <div className={styles.topRow}>
                <div className={styles.textSide}>
                  <p className={styles.subTitle}>ویژه داوطلبان کنکور</p>
                  <h2 className={styles.title}>
                    🎓 کنکور نزدیکه،
                    <span> نگران نباش!</span>
                  </h2>
                  <p className={styles.desc}>
                    برای دریافت <strong>مشاوره رایگان مستقیم از دکتر حسینی</strong> و
                    دیدن <strong>آخرین اخبار، تحلیل‌ها و نکات رتبه‌برترها</strong>،
                    همین حالا به کانال{' '}
                    <strong>ایتا "راه سفید"</strong> بپیوند.
                  </p>

                  <ul className={styles.benefits}>
                    <li>✅ برنامه‌ریزی و نکات تست‌زنی مخصوص هر رشته</li>
                    <li>✅ تحلیل اخبار کنکور و تغییرات دفترچه، قبل از بقیه</li>
                    <li>✅ انگیزه و همراهی تا روز کنکور</li>
                  </ul>
                </div>

                <div className={styles.sideCard}>
                  <p className={styles.sideTitle}>چقدر تا کنکور مونده؟</p>
                  <p className={styles.sideText}>
                    هر روزی که می‌گذره می‌تونه به نفع تو باشه؛
                    اگر <strong>در مسیر درست</strong> باشی.
                  </p>
                  <div className={styles.progressWrap}>
                    <div className={styles.progressBar}>
                      <span className={styles.progressFill} />
                    </div>
                    <span className={styles.progressLabel}>یک قدم جلوتر از رقیبات باش</span>
                  </div>
                </div>
              </div>

              <a
                href="https://web.eitaa.com/#@rah_sefid"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.eitaaBtn}
              >
                <div className={styles.eitaaLeft}>
                  <Image
                    src={eitaaIcon}
                    alt="Eitaa"
                    width={26}
                    height={26}
                  />
                </div>
                <div className={styles.eitaaRight}>
                  <span className={styles.btnLabel}>همین حالا وارد شو</span>
                  <span className={styles.btnSub}>ورود به کانال کنکوری "راه سفید"</span>
                </div>
              </a>

              <p className={styles.note}>
                ⏳ فرصت کم هست. فقط داوطلبان جدی و سخت کوش هستند که از آن استفاده می کنند.
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
