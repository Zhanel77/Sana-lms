"use client";

import { Button, Menu } from "@mantine/core";
import { IconLanguage } from "@tabler/icons-react";

import { useTranslation } from "@/shared/i18n/hooks/use-translation";

export function LocaleSwitcher() {
  const { isChanging, locale, localeLabels, locales, setLocale, t } =
    useTranslation("common");

  return (
    <Menu position="bottom-end" shadow="md" width={180}>
      <Menu.Target>
        <Button
          leftSection={<IconLanguage size={16} />}
          loading={isChanging}
          size="sm"
          variant="subtle"
        >
          {t("shell.language")}: {locale.toUpperCase()}
        </Button>
      </Menu.Target>
      <Menu.Dropdown>
        {locales.map((item) => (
          <Menu.Item
            disabled={item === locale}
            key={item}
            onClick={() => {
              void setLocale(item);
            }}
          >
            {localeLabels[item]}
          </Menu.Item>
        ))}
      </Menu.Dropdown>
    </Menu>
  );
}
