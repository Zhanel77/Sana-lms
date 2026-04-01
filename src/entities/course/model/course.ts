export type CourseFormat = "video" | "scorm" | "webinar" | "blended";

export type CourseStatus = "published" | "draft" | "archived";

export type Course = {
  category: string;
  description: string;
  durationHours: number;
  format: CourseFormat;
  id: string;
  nextSessionAt: string;
  providerName: string;
  status: CourseStatus;
  tags: string[];
  title: string;
};

export type CourseListFilters = {
  category: string;
  format: CourseFormat | "all";
  search: string;
  status: CourseStatus | "all";
};
