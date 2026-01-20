import { create } from 'zustand';

/**
 * Interface for the data passed when opening the demo modal.
 */
export interface DemoModalData {
  title: string;
  message: string;
  linkUrl?: string;
}

/**
 * State and actions for the DemoModal store.
 */
interface DemoModalState {
  isOpen: boolean;
  title: string;
  message: string;
  linkUrl?: string;
  openModal: (data: DemoModalData) => void;
  closeModal: () => void;
}

/**
 * Store for managing the DemoModal state.
 * Used to trigger the modal from anywhere in the application
 * when external links are clicked in the demo environment.
 */
export const useDemoModalStore = create<DemoModalState>((set) => ({
  isOpen: false,
  title: '',
  message: '',
  linkUrl: undefined,
  
  openModal: (data) => set({
    isOpen: true,
    title: data.title,
    message: data.message,
    linkUrl: data.linkUrl,
  }),
  
  closeModal: () => set({
    isOpen: false,
    // We clear the content on close to ensure it's reset for the next opening
    title: '',
    message: '',
    linkUrl: undefined,
  }),
}));

export default useDemoModalStore;
