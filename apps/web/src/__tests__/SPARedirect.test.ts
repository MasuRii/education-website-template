import { describe, expect, it } from 'vitest';

/**
 * Tests the logic used for SPA routing on GitHub Pages.
 *
 * The logic is split between 404.html (redirecting to index.html with query params)
 * and index.html (restoring the URL from query params).
 */
describe('SPA Redirect Logic', () => {
  const pathSegmentsToKeep = 1;
  const repoName = 'education-website-template';

  it('converts a deep link into a redirected URL (404.html logic)', () => {
    const originalUrl = {
      protocol: 'https:',
      hostname: 'masurii.github.io',
      port: '',
      pathname: `/${repoName}/courses/react-101`,
      search: '?id=123',
      hash: '#curriculum',
    };

    // Simulation of 404.html logic
    const pathnameParts = originalUrl.pathname.split('/');
    const prefix = pathnameParts.slice(0, 1 + pathSegmentsToKeep).join('/');
    const redirectPath = originalUrl.pathname
      .slice(1)
      .split('/')
      .slice(pathSegmentsToKeep)
      .join('/')
      .replace(/&/g, '~and~');
    const redirectSearch = originalUrl.search
      ? '&' + originalUrl.search.slice(1).replace(/&/g, '~and~')
      : '';

    const redirectedUrl =
      originalUrl.protocol +
      '//' +
      originalUrl.hostname +
      (originalUrl.port ? ':' + originalUrl.port : '') +
      prefix +
      '/?/' +
      redirectPath +
      redirectSearch +
      originalUrl.hash;

    expect(redirectedUrl).toBe(
      `https://masurii.github.io/${repoName}/?/courses/react-101&id=123#curriculum`
    );
  });

  it('restores the original URL from a redirected URL (index.html logic)', () => {
    const redirectedLocation = {
      pathname: `/${repoName}/`,
      search: '?/courses/react-101&id=123',
      hash: '#curriculum',
    };

    // Simulation of index.html logic
    let restoredUrl = '';
    if (redirectedLocation.search[1] === '/') {
      const decoded = redirectedLocation.search
        .slice(1)
        .split('&')
        .map((s) => s.replace(/~and~/g, '&'))
        .join('?');
      restoredUrl =
        redirectedLocation.pathname.slice(0, -1) +
        decoded +
        redirectedLocation.hash;
    }

    expect(restoredUrl).toBe(
      `/${repoName}/courses/react-101?id=123#curriculum`
    );
  });

  it('handles multiple query parameters correctly', () => {
    const originalUrl = {
      protocol: 'http:',
      hostname: 'localhost',
      port: '5173',
      pathname: `/${repoName}/search`,
      search: '?q=react&category=web',
      hash: '',
    };

    // Step 1: 404.html
    const pathnameParts = originalUrl.pathname.split('/');
    const prefix = pathnameParts.slice(0, 1 + pathSegmentsToKeep).join('/');
    const redirectPath = originalUrl.pathname
      .slice(1)
      .split('/')
      .slice(pathSegmentsToKeep)
      .join('/')
      .replace(/&/g, '~and~');
    const redirectSearch = originalUrl.search
      ? '&' + originalUrl.search.slice(1).replace(/&/g, '~and~')
      : '';

    const redirectedUrlString =
      originalUrl.protocol +
      '//' +
      originalUrl.hostname +
      (originalUrl.port ? ':' + originalUrl.port : '') +
      prefix +
      '/?/' +
      redirectPath +
      redirectSearch +
      originalUrl.hash;

    // Step 2: Parse back (index.html logic)
    const url = new URL(redirectedUrlString);
    const redirectedLocation = {
      pathname: url.pathname,
      search: url.search,
      hash: url.hash,
    };

    let restoredUrl = '';
    if (redirectedLocation.search[1] === '/') {
      const decoded = redirectedLocation.search
        .slice(1)
        .split('&')
        .map((s) => s.replace(/~and~/g, '&'))
        .join('?');
      restoredUrl =
        redirectedLocation.pathname.slice(0, -1) +
        decoded +
        redirectedLocation.hash;
    }

    expect(restoredUrl).toBe(`/${repoName}/search?q=react&category=web`);
    // The first '&' in the redirected URL search string (which separated path from search)
    // is turned back into a '?' by the join('?') logic.
    // The original '&' between query params was escaped to '~and~' and then restored to '&'.
  });
});
