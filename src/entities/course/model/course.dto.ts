import type {
  CourseFormat,
  CourseStatus,
} from "@/entities/course/model/course";

export type CourseDto = {
  category: string;
  description: string;
  duration_hours: number;
  format: CourseFormat;
  id: string;
  next_session_at: string;
  provider_name: string;
  status: CourseStatus;
  tags: string[];
  title: string;
};

export type CourseListResponseDto = {
  items: CourseDto[];
  total: number;
};
