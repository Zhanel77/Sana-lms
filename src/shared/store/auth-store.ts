"use client";

import { create } from "zustand";

import type { Role } from "@/shared/types/common";

export type AuthUser = {
  email: string;
  fullName: string;
  id: string;
  organization: string;
  role: Role;
  title: string;
};

const rolePresets: Record<Role, Omit<AuthUser, "email">> = {
  employee: {
    id: "employee-1",
    fullName: "Dana Saparova",
    organization: "Kazatomprom Learning Hub",
    role: "employee",
    title: "Process engineer",
  },
  hr: {
    id: "hr-1",
    fullName: "Aruzhan Bekova",
    organization: "Corporate HR Office",
    role: "hr",
    title: "Learning manager",
  },
  admin: {
    id: "admin-1",
    fullName: "Timur Akhmetov",
    organization: "Sana Platform Office",
    role: "admin",
    title: "Platform administrator",
  },
};

export function createMockUser(role: Role, email = "team@sana.local"): AuthUser {
  return {
    ...rolePresets[role],
    email,
  };
}

type AuthState = {
  isAuthenticated: boolean;
  signInAs: (role: Role, email: string) => void;
  signOut: () => void;
  user: AuthUser | null;
};

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  signInAs: (role, email) => {
    set({
      isAuthenticated: true,
      user: createMockUser(role, email),
    });
  },
  signOut: () => {
    set({
      isAuthenticated: false,
      user: null,
    });
  },
  user: null,
}));
