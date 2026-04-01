import type { CourseDto } from "@/entities/course/model/course.dto";
import { courseSeed } from "@/infrastructure/mock/seed/courses.seed";

type MockDatabase = {
  courses: CourseDto[];
};

declare global {
  var __sanaMockDatabase: MockDatabase | undefined;
}

function createDatabase(): MockDatabase {
  return structuredClone({
    courses: courseSeed,
  });
}

export function getMockDatabase(): MockDatabase {
  if (!globalThis.__sanaMockDatabase) {
    globalThis.__sanaMockDatabase = createDatabase();
  }

  return globalThis.__sanaMockDatabase;
}
