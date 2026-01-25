import { expect, test, describe, afterEach, mock } from 'bun:test';
import { render, cleanup, fireEvent, within } from '@testing-library/react';
import * as React from 'react';
import { ExternalLinkHandler } from '../external-link-handler';
import { DemoProvider } from '../demo-provider';

mock.module('@/lib/link-utils', () => ({
  isExternalLink: (url: string) => url.startsWith('https://'),
}));

const EXTERNAL_URL = 'https://example.com';

afterEach(() => {
  cleanup();
  sessionStorage.clear();
});

describe('ExternalLinkHandler', () => {
  test('intercepts external links and shows modal', async () => {
    render(
      <DemoProvider>
        <ExternalLinkHandler />
      </DemoProvider>
    );

    const screen = within(document.body);
    const anchor = document.createElement('a');
    anchor.href = EXTERNAL_URL;
    anchor.textContent = 'External Link';
    document.body.appendChild(anchor);

    fireEvent.click(anchor);

    // Check if modal appears
    expect(await screen.findByText(/External Link Intercepted/i)).toBeTruthy();

    document.body.removeChild(anchor);
  });

  test('does not intercept internal links', () => {
    render(
      <DemoProvider>
        <ExternalLinkHandler />
      </DemoProvider>
    );

    const screen = within(document.body);
    const anchor = document.createElement('a');
    anchor.href = '/internal-page';
    anchor.textContent = 'Internal Link';
    document.body.appendChild(anchor);

    fireEvent.click(anchor);

    // Modal should NOT appear
    expect(screen.queryByText(/External Link Intercepted/i)).toBeNull();

    document.body.removeChild(anchor);
  });

  test('skips modal if user preference is set', () => {
    sessionStorage.setItem('skip-external-modal', 'true');

    render(
      <DemoProvider>
        <ExternalLinkHandler />
      </DemoProvider>
    );

    const screen = within(document.body);
    const anchor = document.createElement('a');
    anchor.href = EXTERNAL_URL;
    document.body.appendChild(anchor);

    fireEvent.click(anchor);

    // Modal should NOT appear
    expect(screen.queryByText(/External Link Intercepted/i)).toBeNull();

    document.body.removeChild(anchor);
  });
});
