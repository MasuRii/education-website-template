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
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
    }).format(amount);
  } catch (error) {
    console.error('Error formatting currency:', error);
    return `${currency} ${amount}`;
  }
};

/**
 * Formats a duration in minutes into a human-readable string (e.g., "2h 30m" or "45m").
 *
 * @param minutes - The duration in minutes.
 * @returns The formatted duration string.
 */
export const formatDuration = (minutes: number): string => {
  try {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    if (hours === 0) {
      return `${remainingMinutes}m`;
    }

    if (remainingMinutes === 0) {
      return `${hours}h`;
    }

    return `${hours}h ${remainingMinutes}m`;
  } catch (error) {
    console.error('Error formatting duration:', error);
    return `${minutes}m`;
  }
};

/**
 * Formats a date string or Date object into a localized date string.
 *
 * @param date - The date to format (Date object or ISO string).
 * @param locale - The locale to use for formatting (default: 'en-US').
 * @returns The formatted date string.
 */
export const formatDate = (
  date: Date | string | null | undefined,
  locale: string = 'en-US'
): string => {
  try {
    if (!date) {
      return 'Invalid Date';
    }

    const dateObj = typeof date === 'string' ? new Date(date) : date;

    if (!(dateObj instanceof Date) || isNaN(dateObj.getTime())) {
      throw new Error('Invalid date');
    }

    return new Intl.DateTimeFormat(locale, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(dateObj);
  } catch (error) {
    console.error('Error formatting date:', error);
    return typeof date === 'string' ? date : 'Invalid Date';
  }
};

/**
 * Formats a large number into a compact string (e.g., 1200 -> "1.2k").
 *
 * @param num - The number to format.
 * @param locale - The locale to use for formatting (default: 'en-US').
 * @returns The formatted compact number string.
 */
export const formatNumber = (num: number, locale: string = 'en-US'): string => {
  try {
    return new Intl.NumberFormat(locale, {
      notation: 'compact',
      compactDisplay: 'short',
      maximumFractionDigits: 1,
    }).format(num);
  } catch (error) {
    console.error('Error formatting number:', error);
    return String(num);
  }
};

/**
 * Formats a rating number to a fixed decimal string (e.g., 4.805 -> "4.81").
 *
 * @param rating - The rating value.
 * @param decimals - The number of decimals to show (default: 2).
 * @returns The formatted rating string.
 */
export const formatRating = (
  rating: number | null | undefined,
  decimals: number = 2
): string => {
  if (rating === null || rating === undefined || isNaN(rating)) {
    return (0).toFixed(decimals);
  }
  return rating.toFixed(decimals);
};
