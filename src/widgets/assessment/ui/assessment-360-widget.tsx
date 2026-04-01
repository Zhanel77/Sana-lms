import { SimpleGrid } from "@mantine/core";

import { ModulePlaceholderWidget } from "@/widgets/common/ui/module-placeholder-widget";

export function Assessment360Widget() {
  return (
    <SimpleGrid cols={{ base: 1, md: 2 }}>
      <ModulePlaceholderWidget
        bullets={[
          "Launch one survey to self, peers, and manager.",
          "Aggregate results into hidden, general, and explicit growth zones.",
          "Attach competency spider charts to the employee profile.",
        ]}
        description="Prepared for an iSpring-like 360 assessment flow."
        title="360 assessment workflow"
      />
      <ModulePlaceholderWidget
        bullets={[
          "Compare employees across competency maps.",
          "Filter by organization, department, and manager.",
          "Keep analytics role-scoped for HR and leadership views.",
        ]}
        description="Team-level competency comparison and growth analysis."
        title="Competency analytics"
      />
    </SimpleGrid>
  );
}
