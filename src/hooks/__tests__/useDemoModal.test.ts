import { expect, test, describe, mock, afterEach } from 'bun:test';
import { renderHook, cleanup, act } from '@testing-library/react';
import { useDemoModal } from '../useDemoModal';
import * as React from 'react';

// Mock ModalContext
let capturedArgs: any = null;
const mockShowModal = mock((args: any) => {
  capturedArgs = args;
});
mock.module('@/context/ModalContext', () => ({
  useModal: () => ({
    showModal: mockShowModal,
  }),
}));

afterEach(() => {
  cleanup();
  mockShowModal.mockClear();
  capturedArgs = null;
});

describe('useDemoModal', () => {
  test('interceptLink prevents default and calls showModal', () => {
    const { result } = renderHook(() => useDemoModal());

    const mockPreventDefault = mock(() => {});
    const mockEvent = {
      preventDefault: mockPreventDefault,
    } as unknown as React.MouseEvent;

    act(() => {
      result.current.interceptLink(mockEvent, 'social');
    });

    expect(mockPreventDefault).toHaveBeenCalled();
    expect(mockShowModal).toHaveBeenCalled();
    expect(capturedArgs.triggerType).toBe('social');
    expect(capturedArgs.title).toBeDefined();
    expect(capturedArgs.description).toBeDefined();
  });

  test('getDemoContent returns correct content for trigger types', () => {
    const { result } = renderHook(() => useDemoModal());

    const socialContent = result.current.getDemoContent('social');
    expect(socialContent.title).toContain('Social');

    const navContent = result.current.getDemoContent('navigation');
    expect(navContent.title).toContain('Navigation');

    const formContent = result.current.getDemoContent('form');
    expect(formContent.title).toContain('Form');

    const featureContent = result.current.getDemoContent('feature');
    expect(featureContent.title).toContain('Feature');
  });

  test('interceptLink defaults to feature trigger type', () => {
    const { result } = renderHook(() => useDemoModal());

    const mockEvent = {
      preventDefault: mock(() => {}),
    } as unknown as React.MouseEvent;

    act(() => {
      result.current.interceptLink(mockEvent);
    });

    expect(capturedArgs.triggerType).toBe('feature');
  });
});

describe('useDemoModal', () => {
  test('interceptLink prevents default and calls showModal', () => {
    const { result } = renderHook(() => useDemoModal());

    const mockPreventDefault = mock(() => {});
    const mockEvent = {
      preventDefault: mockPreventDefault,
    } as unknown as React.MouseEvent;

    act(() => {
      result.current.interceptLink(mockEvent, 'social');
    });

    expect(mockPreventDefault).toHaveBeenCalled();
    expect(mockShowModal).toHaveBeenCalled();
    const callArgs = mockShowModal.mock.calls[0][0] as any;
    expect(callArgs.triggerType).toBe('social');
    expect(callArgs.title).toBeDefined();
    expect(callArgs.description).toBeDefined();
  });

  test('getDemoContent returns correct content for trigger types', () => {
    const { result } = renderHook(() => useDemoModal());

    const socialContent = result.current.getDemoContent('social');
    expect(socialContent.title).toContain('Social');

    const navContent = result.current.getDemoContent('navigation');
    expect(navContent.title).toContain('Navigation');

    const formContent = result.current.getDemoContent('form');
    expect(formContent.title).toContain('Form');

    const featureContent = result.current.getDemoContent('feature');
    expect(featureContent.title).toContain('Feature');
  });

  test('interceptLink defaults to feature trigger type', () => {
    const { result } = renderHook(() => useDemoModal());

    const mockEvent = {
      preventDefault: mock(() => {}),
    } as unknown as React.MouseEvent;

    act(() => {
      result.current.interceptLink(mockEvent);
    });

    const callArgs = mockShowModal.mock.calls[0][0] as any;
    expect(callArgs.triggerType).toBe('feature');
  });
});
