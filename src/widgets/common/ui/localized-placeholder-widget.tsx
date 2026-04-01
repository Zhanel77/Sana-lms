"use client";

import { useTranslation } from "@/shared/i18n/hooks/use-translation";
import { ModulePlaceholderWidget } from "@/widgets/common/ui/module-placeholder-widget";

type LocalizedPlaceholderWidgetProps = {
  bulletKeys?: string[];
  descriptionKey: string;
  titleKey: string;
};

export function LocalizedPlaceholderWidget({
  bulletKeys,
  descriptionKey,
  titleKey,
}: LocalizedPlaceholderWidgetProps) {
  const { t } = useTranslation();

  return (
    <ModulePlaceholderWidget
      bullets={bulletKeys?.map((key) => t(key))}
      description={t(descriptionKey)}
      title={t(titleKey)}
    />
  );
}
