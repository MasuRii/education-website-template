/**
 * Formats a number as a currency string.
 * 
 * @param amount - The amount to format.
 * @param currency - The currency code (default: 'USD').
 * @param locale - The locale to use for formatting (default: 'en-US').
 * @returns The formatted currency string.
 */
export const formatCurrency = (
  amount: number,
  currency: string = 'USD',
  locale: string = 'en-US'
): string => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(amount);
};

/**
 * Formats a duration in minutes into a human-readable string (e.g., "2h 30m" or "45m").
 * 
 * @param minutes - The duration in minutes.
 * @returns The formatted duration string.
 */
export const formatDuration = (minutes: number): string => {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (hours === 0) {
    return `${remainingMinutes}m`;
  }

  if (remainingMinutes === 0) {
    return `${hours}h`;
  }

  return `${hours}h ${remainingMinutes}m`;
};

/**
 * Formats a date string or Date object into a localized date string.
 * 
 * @param date - The date to format (Date object or ISO string).
 * @param locale - The locale to use for formatting (default: 'en-US').
 * @returns The formatted date string.
 */
export const formatDate = (
  date: Date | string,
  locale: string = 'en-US'
): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(dateObj);
};

/**
 * Formats a large number into a compact string (e.g., 1200 -> "1.2k").
 * 
 * @param num - The number to format.
 * @param locale - The locale to use for formatting (default: 'en-US').
 * @returns The formatted compact number string.
 */
export const formatNumber = (
  num: number,
  locale: string = 'en-US'
): string => {
  return new Intl.NumberFormat(locale, {
    notation: 'compact',
    compactDisplay: 'short',
    maximumFractionDigits: 1,
  }).format(num);
};
