import { mapCourseListDtoToModel } from "@/entities/course/lib/course.mapper";
import type { CourseListFilters } from "@/entities/course/model/course";
import type { CourseListResponseDto } from "@/entities/course/model/course.dto";
import { httpClient } from "@/shared/api/http-client";

function buildQuery(filters: CourseListFilters): string {
  const params = new URLSearchParams();

  if (filters.search) {
    params.set("search", filters.search);
  }

  if (filters.category) {
    params.set("category", filters.category);
  }

  if (filters.format !== "all") {
    params.set("format", filters.format);
  }

  if (filters.status !== "all") {
    params.set("status", filters.status);
  }

  const query = params.toString();
  return query ? `/api/courses?${query}` : "/api/courses";
}

export const coursesApi = {
  async list(filters: CourseListFilters) {
    const dto = await httpClient.get<CourseListResponseDto>(buildQuery(filters));
    return mapCourseListDtoToModel(dto);
  },
};
