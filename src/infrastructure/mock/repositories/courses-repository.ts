import type { CourseListResponseDto } from "@/entities/course/model/course.dto";
import { getMockDatabase } from "@/infrastructure/mock/mock-database";

type CourseRepositoryFilters = {
  category?: string;
  format?: string;
  search?: string;
  status?: string;
};

export const coursesRepository = {
  list(filters: CourseRepositoryFilters = {}): CourseListResponseDto {
    const database = getMockDatabase();
    const search = filters.search?.trim().toLowerCase();

    const items = database.courses.filter((course) => {
      const matchesSearch = search
        ? [course.title, course.description, course.provider_name, ...course.tags]
            .join(" ")
            .toLowerCase()
            .includes(search)
        : true;

      const matchesCategory = filters.category
        ? course.category === filters.category
        : true;
      const matchesFormat = filters.format ? course.format === filters.format : true;
      const matchesStatus = filters.status ? course.status === filters.status : true;

      return matchesSearch && matchesCategory && matchesFormat && matchesStatus;
    });

    return {
      items,
      total: items.length,
    };
  },
};
