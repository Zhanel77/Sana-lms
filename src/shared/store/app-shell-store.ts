"use client";

import { create } from "zustand";

type AppShellState = {
  closeMobile: () => void;
  desktopOpened: boolean;
  mobileOpened: boolean;
  toggleDesktop: () => void;
  toggleMobile: () => void;
};

export const useAppShellStore = create<AppShellState>((set) => ({
  closeMobile: () => set({ mobileOpened: false }),
  desktopOpened: true,
  mobileOpened: false,
  toggleDesktop: () => set((state) => ({ desktopOpened: !state.desktopOpened })),
  toggleMobile: () => set((state) => ({ mobileOpened: !state.mobileOpened })),
}));
