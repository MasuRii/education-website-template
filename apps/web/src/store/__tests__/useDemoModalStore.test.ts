import { beforeEach, describe, expect, it } from 'vitest';

import { useDemoModalStore } from '../useDemoModalStore';

describe('useDemoModalStore', () => {
  beforeEach(() => {
    // Reset store state before each test
    useDemoModalStore.setState({
      isOpen: false,
      title: '',
      message: '',
      linkUrl: undefined,
    });
  });

  it('should initialize with default state', () => {
    const state = useDemoModalStore.getState();
    expect(state.isOpen).toBe(false);
    expect(state.title).toBe('');
    expect(state.message).toBe('');
    expect(state.linkUrl).toBeUndefined();
  });

  it('should open modal with data', () => {
    const testData = {
      title: 'External Link',
      message: 'You are about to leave the site.',
      linkUrl: 'https://twitter.com',
    };

    useDemoModalStore.getState().openModal(testData);

    const state = useDemoModalStore.getState();
    expect(state.isOpen).toBe(true);
    expect(state.title).toBe(testData.title);
    expect(state.message).toBe(testData.message);
    expect(state.linkUrl).toBe(testData.linkUrl);
  });

  it('should close modal and clear data', () => {
    // Arrange: Set open state
    useDemoModalStore.setState({
      isOpen: true,
      title: 'Test Title',
      message: 'Test Message',
      linkUrl: 'https://example.com',
    });

    // Act: Close modal
    useDemoModalStore.getState().closeModal();

    // Assert: Verify state is reset
    const state = useDemoModalStore.getState();
    expect(state.isOpen).toBe(false);
    expect(state.title).toBe('');
    expect(state.message).toBe('');
    expect(state.linkUrl).toBeUndefined();
  });

  it('should handle missing optional linkUrl when opening', () => {
    const testData = {
      title: 'Action Required',
      message: 'Please confirm this action.',
    };

    useDemoModalStore.getState().openModal(testData);

    const state = useDemoModalStore.getState();
    expect(state.isOpen).toBe(true);
    expect(state.title).toBe(testData.title);
    expect(state.message).toBe(testData.message);
    expect(state.linkUrl).toBeUndefined();
  });
});
