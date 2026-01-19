/**
 * Delays execution for a specified number of milliseconds.
 * Useful for simulating network latency or creating artificial pauses.
 *
 * @param ms - The number of milliseconds to sleep.
 * @returns A promise that resolves after the specified delay.
 */
export const sleep = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

/**
 * Truncates a string to a specified length and adds an ellipsis.
 *
 * @param str - The string to truncate.
 * @param length - The maximum length of the string.
 * @returns The truncated string.
 */
export const truncate = (str: string, length: number): string => {
  if (str.length <= length) return str;
  return `${str.slice(0, length)}...`;
};

/**
 * Generates a simple random ID string.
 * Note: Not suitable for cryptographic purposes.
 *
 * @param length - The length of the ID to generate.
 * @returns A random alphanumeric string.
 */
export const generateId = (length: number = 8): string => {
  let result = '';
  while (result.length < length) {
    result += Math.random().toString(36).substring(2);
  }
  return result.substring(0, length);
};

/**
 * Filters an array to include only unique elements based on a specific key.
 *
 * @param arr - The array to filter.
 * @param key - The key to use for uniqueness check.
 * @returns A new array with unique elements.
 */
export const uniqueBy = <T>(arr: T[], key: keyof T): T[] => {
  const seen = new Set();
  return arr.filter((item) => {
    const value = item[key];
    if (seen.has(value)) return false;
    seen.add(value);
    return true;
  });
};

/**
 * Groups an array of objects by a specific key.
 *
 * @param arr - The array to group.
 * @param key - The key to group by.
 * @returns An object where keys are the unique values and values are arrays of objects.
 */
export const groupBy = <T>(arr: T[], key: keyof T): Record<string, T[]> => {
  return arr.reduce(
    (acc, item) => {
      const value = String(item[key]);
      if (!acc[value]) {
        acc[value] = [];
      }
      acc[value].push(item);
      return acc;
    },
    {} as Record<string, T[]>
  );
};
