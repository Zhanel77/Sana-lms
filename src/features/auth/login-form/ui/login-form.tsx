"use client";

import { PasswordInput, Stack } from "@mantine/core";
import { useForm } from "@mantine/form";
import { notifications } from "@mantine/notifications";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { authApi } from "@/infrastructure/http/auth-api";
import { useTranslation } from "@/shared/i18n/hooks/use-translation";
import { useAuthStore } from "@/shared/store/auth-store";
import type { Role } from "@/shared/types/common";
import { AppButton } from "@/shared/ui/app-button";
import { AppInput } from "@/shared/ui/app-input";
import { AppSelect } from "@/shared/ui/app-select";

type LoginFormValues = {
  email: string;
  password: string;
  role: Role;
};

export function LoginForm() {
  const router = useRouter();
  const { t } = useTranslation("auth");
  const common = useTranslation("common");
  const signInAs = useAuthStore((state) => state.signInAs);
  const [loading, setLoading] = useState(false);

  const form = useForm<LoginFormValues>({
    initialValues: {
      email: "team@sana.local",
      password: "Sana123!",
      role: "employee",
    },
    validate: {
      email: (value) => (value.includes("@") ? null : "Email is required"),
      password: (value) => (value.length >= 6 ? null : "Password is required"),
    },
  });

  return (
    <form
      onSubmit={form.onSubmit(async (values) => {
        setLoading(true);

        try {
          await authApi.login(values);
          signInAs(values.role, values.email);

          notifications.show({
            color: "green",
            message: common.t("shell.mockGuardNote"),
            title: t("login.title"),
          });

          router.push(`/${values.role}/dashboard`);
        } finally {
          setLoading(false);
        }
      })}
    >
      <Stack>
        <AppInput
          label={t("login.email")}
          placeholder="name@company.kz"
          {...form.getInputProps("email")}
        />
        <PasswordInput
          label={t("login.password")}
          placeholder="••••••••"
          radius="md"
          size="md"
          {...form.getInputProps("password")}
        />
        <AppSelect
          data={[
            {
              label: common.t("shell.roleTitles.employee"),
              value: "employee",
            },
            {
              label: common.t("shell.roleTitles.hr"),
              value: "hr",
            },
            {
              label: common.t("shell.roleTitles.admin"),
              value: "admin",
            },
          ]}
          label={t("login.role")}
          {...form.getInputProps("role")}
        />
        <AppButton loading={loading} type="submit">
          {t("login.submit")}
        </AppButton>
      </Stack>
    </form>
  );
}
