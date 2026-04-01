import { LocalizedPlaceholderWidget } from "@/widgets/common/ui/localized-placeholder-widget";

export default function AdminFeatureFlagsPage() {
  return (
    <LocalizedPlaceholderWidget
      descriptionKey="common.placeholders.featureFlags"
      titleKey="navigation.admin.featureFlags"
    />
  );
}
