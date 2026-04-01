"use client";

import { Stack } from "@mantine/core";
import { useForm } from "@mantine/form";
import { notifications } from "@mantine/notifications";
import { useState } from "react";

import { authApi } from "@/infrastructure/http/auth-api";
import { useTranslation } from "@/shared/i18n/hooks/use-translation";
import { AppButton } from "@/shared/ui/app-button";
import { AppInput } from "@/shared/ui/app-input";

type ForgotPasswordValues = {
  email: string;
  phone: string;
};

export function ForgotPasswordForm() {
  const { t } = useTranslation("auth");
  const common = useTranslation("common");
  const [loading, setLoading] = useState(false);

  const form = useForm<ForgotPasswordValues>({
    initialValues: {
      email: "team@sana.local",
      phone: "+7 700 000 0000",
    },
  });

  return (
    <form
      onSubmit={form.onSubmit(async (values) => {
        setLoading(true);

        try {
          await authApi.requestPasswordReset(values.email, values.phone);

          notifications.show({
            color: "green",
            message: t("forgotPassword.subtitle"),
            title: common.t("states.success"),
          });
        } finally {
          setLoading(false);
        }
      })}
    >
      <Stack>
        <AppInput label={t("forgotPassword.email")} {...form.getInputProps("email")} />
        <AppInput label={t("forgotPassword.phone")} {...form.getInputProps("phone")} />
        <AppButton loading={loading} type="submit">
          {t("forgotPassword.submit")}
        </AppButton>
      </Stack>
    </form>
  );
}
