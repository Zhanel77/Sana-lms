import { ModulePlaceholderWidget } from "@/widgets/common/ui/module-placeholder-widget";

export function SurveysOverviewWidget() {
  return (
    <ModulePlaceholderWidget
      bullets={[
        "Survey templates, question banks, and satisfaction reports should live here.",
        "Reusable analytics blocks can later feed reports and learner profiles.",
        "Role-specific visibility keeps HR and managers in separate scopes.",
      ]}
      description="Survey and feedback architecture placeholder."
      title="Survey workbench"
    />
  );
}
