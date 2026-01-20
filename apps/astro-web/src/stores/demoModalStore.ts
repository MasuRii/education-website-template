import { atom } from 'nanostores';

export const isDemoModalOpen = atom(false);

export function openDemoModal() {
  isDemoModalOpen.set(true);
}

export function closeDemoModal() {
  isDemoModalOpen.set(false);
}
