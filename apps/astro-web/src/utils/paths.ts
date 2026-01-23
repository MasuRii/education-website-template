/**
 * Utility to handle base path for URLs in the application.
 * Makes it easier to deploy to subpaths like GitHub Pages.
 */
export const withBase = (path: string, overrideBase?: string): string => {
  const base = (overrideBase ?? import.meta.env?.BASE_URL ?? '').replace(/\/$/, '');
  
  if (!path) return '';
  
  // Return unchanged if it's a full URL
  if (path.startsWith('http') || path.startsWith('//')) return path;
  
  // Return unchanged if it already starts with the base path
  // We check for base + '/' to ensure we don't match partial paths
  // e.g., if base is /edu and path is /education-something
  if (base && (path === base || path.startsWith(`${base}/`))) {
    return path;
  }
  
  // Prepend base path
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalizedPath}`;
};
