import { ModulePlaceholderWidget } from "@/widgets/common/ui/module-placeholder-widget";

export function QuestsWidget() {
  return (
    <ModulePlaceholderWidget
      bullets={[
        "Platform onboarding quests guide new employees through key actions.",
        "Daily and weekly engagement chains can be configured by HR teams.",
        "A later AI layer can personalize quest difficulty and nudges.",
      ]}
      description="Quest mechanics are reserved for onboarding, engagement, and HR campaigns."
      title="Quest engine"
    />
  );
}
