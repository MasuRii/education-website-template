/**
 * Patterns used to identify external links that should be intercepted in the demo.
 * These include social media platforms, external course providers, and other
 * common external domains.
 */
export const EXTERNAL_LINK_PATTERNS = [
  // Social Media
  'twitter.com',
  'x.com',
  'facebook.com',
  'linkedin.com',
  'instagram.com',
  'youtube.com',
  'threads.net',
  'tiktok.com',
  'pinterest.com',
  
  // Course Providers & Education
  'coursera.org',
  'udemy.com',
  'edx.org',
  'pluralsight.com',
  'skillshare.com',
  'khanacademy.org',
  
  // Developer Platforms
  'github.com',
  'gitlab.com',
  'bitbucket.org',
  'stackoverflow.com',
  
  // Other
  'medium.com',
  'dev.to',
  'behance.net',
  'dribbble.com'
];

/**
 * Configuration for link interception behavior.
 */
export const LINK_CONFIG = {
  // If true, any link with a protocol (http/https) that doesn't match the current origin
  // will be treated as external.
  interceptAllExternalOrigins: true,
  
  // Patterns that should always be treated as internal even if they match external patterns
  // (Empty by default, but useful for customization)
  internalExclusions: [] as string[]
};
