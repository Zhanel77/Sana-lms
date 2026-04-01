import { SimpleGrid, Stack } from "@mantine/core";

import { ScormPlayerPlaceholder } from "@/widgets/learning/ui/scorm-player-placeholder";
import { VideoPlayerPlaceholder } from "@/widgets/learning/ui/video-player-placeholder";

export function LearningFlowWidget() {
  return (
    <Stack gap="md">
      <SimpleGrid cols={{ base: 1, md: 2 }}>
        <ScormPlayerPlaceholder />
        <VideoPlayerPlaceholder />
      </SimpleGrid>
    </Stack>
  );
}
