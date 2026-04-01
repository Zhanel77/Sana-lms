import type { Course } from "@/entities/course/model/course";
import type {
  CourseDto,
  CourseListResponseDto,
} from "@/entities/course/model/course.dto";

export function mapCourseDtoToModel(dto: CourseDto): Course {
  return {
    category: dto.category,
    description: dto.description,
    durationHours: dto.duration_hours,
    format: dto.format,
    id: dto.id,
    nextSessionAt: dto.next_session_at,
    providerName: dto.provider_name,
    status: dto.status,
    tags: dto.tags,
    title: dto.title,
  };
}

export function mapCourseListDtoToModel(dto: CourseListResponseDto) {
  return {
    items: dto.items.map(mapCourseDtoToModel),
    total: dto.total,
  };
}
