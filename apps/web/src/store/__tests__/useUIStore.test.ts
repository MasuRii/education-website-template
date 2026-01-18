import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useUIStore } from '../useUIStore';

describe('useUIStore', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    // Reset store state
    useUIStore.setState({
      sidebarOpen: false,
      modal: {
        isOpen: false,
        type: null,
        data: null,
      },
      theme: 'light',
      toasts: [],
    });
  });

  it('should initialize with default state', () => {
    const state = useUIStore.getState();
    expect(state.sidebarOpen).toBe(false);
    expect(state.modal).toEqual({
      isOpen: false,
      type: null,
      data: null,
    });
    expect(state.theme).toBe('light');
    expect(state.toasts).toEqual([]);
  });

  describe('toggleSidebar', () => {
    it('should toggle sidebar state when no value provided', () => {
      useUIStore.getState().toggleSidebar();
      expect(useUIStore.getState().sidebarOpen).toBe(true);
      
      useUIStore.getState().toggleSidebar();
      expect(useUIStore.getState().sidebarOpen).toBe(false);
    });

    it('should set sidebar state to explicit value', () => {
      useUIStore.getState().toggleSidebar(true);
      expect(useUIStore.getState().sidebarOpen).toBe(true);
      
      useUIStore.getState().toggleSidebar(true);
      expect(useUIStore.getState().sidebarOpen).toBe(true);

      useUIStore.getState().toggleSidebar(false);
      expect(useUIStore.getState().sidebarOpen).toBe(false);
    });
  });

  describe('modal actions', () => {
    it('should open modal with type and data', () => {
      const modalData = { id: '123' };
      useUIStore.getState().openModal('TEST_MODAL', modalData);
      
      expect(useUIStore.getState().modal).toEqual({
        isOpen: true,
        type: 'TEST_MODAL',
        data: modalData,
      });
    });

    it('should close modal', () => {
      useUIStore.setState({
        modal: {
          isOpen: true,
          type: 'TEST_MODAL',
          data: { foo: 'bar' },
        },
      });

      useUIStore.getState().closeModal();
      
      expect(useUIStore.getState().modal).toEqual({
        isOpen: false,
        type: null,
        data: null,
      });
    });
  });

  it('should set theme', () => {
    useUIStore.getState().setTheme('dark');
    expect(useUIStore.getState().theme).toBe('dark');
    
    useUIStore.getState().setTheme('light');
    expect(useUIStore.getState().theme).toBe('light');
  });

  describe('toast actions', () => {
    it('should add a toast with generated id', () => {
      useUIStore.getState().addToast({
        message: 'Success message',
        type: 'success',
      });

      const toasts = useUIStore.getState().toasts;
      expect(toasts).toHaveLength(1);
      expect(toasts[0]).toMatchObject({
        message: 'Success message',
        type: 'success',
      });
      expect(toasts[0]!.id).toBeDefined();
    });

    it('should remove a toast by id', () => {
      useUIStore.getState().addToast({ message: 'Toast 1', type: 'info' });
      const id = useUIStore.getState().toasts[0]!.id;
      
      useUIStore.getState().removeToast(id);
      expect(useUIStore.getState().toasts).toHaveLength(0);
    });

    it('should auto-dismiss toast after default duration', () => {
      useUIStore.getState().addToast({ message: 'Auto dismiss', type: 'info' });
      expect(useUIStore.getState().toasts).toHaveLength(1);

      vi.advanceTimersByTime(5000);
      expect(useUIStore.getState().toasts).toHaveLength(0);
    });

    it('should auto-dismiss toast after custom duration', () => {
      useUIStore.getState().addToast({ 
        message: 'Custom duration', 
        type: 'info',
        duration: 2000 
      });

      vi.advanceTimersByTime(1999);
      expect(useUIStore.getState().toasts).toHaveLength(1);

      vi.advanceTimersByTime(1);
      expect(useUIStore.getState().toasts).toHaveLength(0);
    });

    it('should not auto-dismiss if duration is 0', () => {
      useUIStore.getState().addToast({ 
        message: 'Persistent toast', 
        type: 'info',
        duration: 0 
      });

      vi.advanceTimersByTime(10000);
      expect(useUIStore.getState().toasts).toHaveLength(1);
    });
  });
});
