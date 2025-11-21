// Utility function to convert Gregorian date to Persian (Hijri Shamsi)
// Requires: npm install jalaali-js

type ToJalaaliFn = (
  gregorianYear: number,
  gregorianMonth: number,
  gregorianDay: number
) => { jy: number; jm: number; jd: number };

let toJalaali: ToJalaaliFn | null = null;

void import('jalaali-js')
  .then((module) => {
    const maybeFunction =
      (module as { toJalaali?: ToJalaaliFn }).toJalaali ??
      ((module as { default?: { toJalaali?: ToJalaaliFn } }).default?.toJalaali);

    if (maybeFunction) {
      toJalaali = maybeFunction;
    }
  })
  .catch(() => {
    // Library not installed yet
  });

export function formatPersianDate(dateString: string): string {
  try {
    const date = new Date(dateString);
    
    if (toJalaali) {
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
    } else {
      // Fallback: format in Persian locale if library not available
      const dateObj = new Date(dateString);
      const options: Intl.DateTimeFormatOptions = {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      };
      return dateObj.toLocaleDateString('fa-IR', options);
    }
  } catch {
    // Final fallback
    const date = new Date(dateString);
    return date.toLocaleDateString('fa-IR');
  }
}

