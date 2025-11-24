// Utility function to convert Gregorian date to Persian (Hijri Shamsi)
// Requires: npm install jalaali-js

import { toJalaali } from 'jalaali-js'; // Direct import

export function formatPersianDate(dateString: string): string {
  try {
    const date = new Date(dateString);

    const jalaali = toJalaali(
      date.getFullYear(),
      date.getMonth() + 1,
      date.getDate()
    );

    const monthNames = [
      'فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور',
      'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'
    ];

    const day = jalaali.jd;
    const month = monthNames[jalaali.jm - 1];
    const year = jalaali.jy;

    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');

    return `${day} ${month} ${year} - ${hours}:${minutes}`;

  } catch (_error) {
    // Fallback: format in Persian locale if an error occurs (e.g., invalid date string)
    const dateObj = new Date(dateString);
    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false, // Ensure 24-hour format for consistency
    };
    // Attempt to format with 'fa-IR' locale, if it fails, use default
    try {
      return dateObj.toLocaleDateString('fa-IR', options).replace('،', ' -'); // Replace comma with hyphen for consistency
    } catch {
      return dateObj.toLocaleDateString(undefined, options).replace('،', ' -');
    }
  }
}
