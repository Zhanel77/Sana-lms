import type { Role } from "@/shared/types/common";
import { delay } from "@/shared/lib/mock/delay";

type AuthUserSnapshot = {
  email: string;
  fullName: string;
  role: Role;
};

type LoginPayload = {
  email: string;
  password: string;
  role: Role;
};

export const authApi = {
  async login(payload: LoginPayload) {
    await delay(350);

    const userNames: Record<Role, string> = {
      employee: "Dana Saparova",
      hr: "Aruzhan Bekova",
      admin: "Timur Akhmetov",
    };

    return {
      accessToken: "mock-access-token",
      refreshTokenMode: "httpOnly-cookie-placeholder",
      user: {
        email: payload.email,
        fullName: userNames[payload.role],
        role: payload.role,
      } satisfies AuthUserSnapshot,
    };
  },

  async requestPasswordReset(email: string, phone: string) {
    await delay(400);

    return {
      accepted: true,
      email,
      mode: "email-and-phone-placeholder",
      phone,
    };
  },
};
