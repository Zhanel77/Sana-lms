import { LocalizedPlaceholderWidget } from "@/widgets/common/ui/localized-placeholder-widget";

export default function AdminUsersPage() {
  return (
    <LocalizedPlaceholderWidget
      descriptionKey="common.placeholders.users"
      titleKey="navigation.admin.users"
    />
  );
}
