"use client";

import { create } from "zustand";

type NotificationUiState = {
  close: () => void;
  isOpen: boolean;
  open: () => void;
  toggle: () => void;
};

export const useNotificationUiStore = create<NotificationUiState>((set) => ({
  close: () => set({ isOpen: false }),
  isOpen: false,
  open: () => set({ isOpen: true }),
  toggle: () => set((state) => ({ isOpen: !state.isOpen })),
}));
