/**
 * Validates if a string is a valid email address.
 * 
 * @param email - The email address to validate.
 * @returns True if the email is valid, false otherwise.
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validates if a string meets minimum password requirements.
 * (Minimum 8 characters, at least one letter and one number)
 * 
 * @param password - The password to validate.
 * @returns True if the password is valid, false otherwise.
 */
export const isValidPassword = (password: string): boolean => {
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
  return passwordRegex.test(password);
};

/**
 * Validates if a value is not empty or null/undefined.
 * 
 * @param value - The value to check.
 * @returns True if the value is present, false otherwise.
 */
export const isRequired = (value: unknown): boolean => {
  if (value === null || value === undefined) return false;
  if (typeof value === 'string') return value.trim().length > 0;
  if (Array.isArray(value)) return value.length > 0;
  return true;
};

/**
 * Validates if a string is a valid URL.
 * 
 * @param url - The URL to validate.
 * @returns True if the URL is valid, false otherwise.
 */
export const isValidUrl = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

/**
 * Validates if a string has a minimum length.
 * 
 * @param value - The string to check.
 * @param length - The minimum length.
 * @returns True if the string meets the minimum length, false otherwise.
 */
export const minLength = (value: string, length: number): boolean => {
  return value.length >= length;
};
