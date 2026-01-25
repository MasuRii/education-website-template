import { expect, test, describe, mock, beforeAll, afterEach } from 'bun:test';
import { render, cleanup, fireEvent } from '@testing-library/react';
import * as React from 'react';
import { ExternalLinkHandler } from '../external-link-handler';
import { Window } from 'happy-dom';

// Setup happy-dom
beforeAll(() => {
  const window = new Window();
  // @ts-ignore
  globalThis.window = window;
  // @ts-ignore
  globalThis.document = window.document;
  // @ts-ignore
  globalThis.navigator = window.navigator;
  // @ts-ignore
  globalThis.Node = window.Node;
  // @ts-ignore
  globalThis.Element = window.Element;
  // @ts-ignore
  globalThis.HTMLElement = window.HTMLElement;
  // @ts-ignore
  globalThis.HTMLAnchorElement = window.HTMLAnchorElement;
  // @ts-ignore
  globalThis.sessionStorage = {
    getItem: mock(() => null),
    setItem: mock(() => {}),
    removeItem: mock(() => {}),
    clear: mock(() => {}),
    length: 0,
    key: mock(() => null),
  };
});

afterEach(() => {
  cleanup();
  mockShowModal.mockClear();
});

const mockShowModal = mock(() => {});

mock.module('@/context/ModalContext', () => ({
  useModal: () => ({
    showModal: mockShowModal,
  }),
}));

mock.module('@/lib/link-utils', () => ({
  isExternalLink: (url: string) => url.startsWith('https://'),
}));

const EXTERNAL_URL = 'https://example.com';

describe('ExternalLinkHandler', () => {
  test('intercepts external links and shows modal', () => {
    render(<ExternalLinkHandler />);

    const anchor = document.createElement('a');
    anchor.href = EXTERNAL_URL;
    anchor.textContent = 'External Link';
    document.body.appendChild(anchor);

    fireEvent.click(anchor);

    expect(mockShowModal).toHaveBeenCalledWith({
      triggerType: 'external',
      url: EXTERNAL_URL,
    });

    document.body.removeChild(anchor);
  });

  test('does not intercept internal links', () => {
    render(<ExternalLinkHandler />);

    const anchor = document.createElement('a');
    anchor.href = '/internal-page';
    anchor.textContent = 'Internal Link';
    document.body.appendChild(anchor);

    fireEvent.click(anchor);

    expect(mockShowModal).not.toHaveBeenCalled();

    document.body.removeChild(anchor);
  });

  test('skips modal if user preference is set', () => {
    // @ts-ignore
    globalThis.sessionStorage.getItem = mock(() => 'true');

    render(<ExternalLinkHandler />);

    const anchor = document.createElement('a');
    anchor.href = EXTERNAL_URL;
    document.body.appendChild(anchor);

    fireEvent.click(anchor);

    expect(mockShowModal).not.toHaveBeenCalled();

    document.body.removeChild(anchor);
  });
});
