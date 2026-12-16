export type UserRole = 'guest' | 'student' | 'instructor' | 'admin';

export type CourseLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type LessonType = 'video' | 'lab' | 'reading' | 'quiz';

export interface LessonDto {
  id: string;
  title: string;
  type: LessonType;
  durationMinutes: number;
  isFreePreview?: boolean;
  summary: string;
}

export interface ModuleDto {
  id: string;
  order: number;
  title: string;
  description: string;
  lessons: LessonDto[];
}

export interface InstructorDto {
  id: string;
  fullName: string;
  title: string;
  credentials: string;
  organization: string;
  bio: string;
  avatarUrl?: string;
  initials: string;
  coursesCount: number;
  learnersCount: number;
  rating: number;
}

export interface CourseReviewDto {
  id: string;
  authorName: string;
  authorRole: string;
  rating: number;
  date: string;
  comment: string;
}

export interface CourseDto {
  id: string;
  slug: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  categoryId: string;
  categoryName: string;
  level: CourseLevel;
  durationHours: number;
  modulesCount: number;
  lessonsCount: number;
  labsCount: number;
  rating: number;
  reviewCount: number;
  enrolledCount: number;
  priceUsd: number;
  isFeatured: boolean;
  certificateIncluded: boolean;
  lastUpdated: string;
  language: string;
  coverImageUrl?: string;
  visualPattern: 'network' | 'cloud' | 'security' | 'fullstack' | 'devops' | 'data';
  skills: string[];
  outcomes: string[];
  prerequisites: string[];
  instructorId: string;
  modules: ModuleDto[];
  reviews: CourseReviewDto[];
}

export interface CategoryDto {
  id: string;
  name: string;
  description: string;
  courseCount: number;
  trackCode: string;
}

export interface TestimonialDto {
  id: string;
  fullName: string;
  role: string;
  organization: string;
  courseTitle: string;
  outcomeMetric: string;
  quote: string;
  initials: string;
}

export interface UserDto {
  id: string;
  fullName: string;
  email: string;
  role: Exclude<UserRole, 'guest'>;
  organization?: string;
  initials: string;
  createdAt: string;
}

export interface AuthSessionDto {
  user: UserDto;
  token: string;
  expiresAt: string;
}

export interface EnrollmentDto {
  id: string;
  userId: string;
  courseId: string;
  enrolledAt: string;
  progressPercent: number;
  completedLessonIds: string[];
}

export type CourseSortOption = 'popular' | 'rating' | 'duration-asc' | 'newest';

export interface CourseFilterParams {
  search?: string;
  categoryId?: string;
  level?: CourseLevel | 'all';
  sortBy?: CourseSortOption;
  featuredOnly?: boolean;
}

export interface LoginRequestDto {
  email: string;
  password: string;
}

export interface RegisterRequestDto {
  fullName: string;
  email: string;
  password: string;
  role: Exclude<UserRole, 'guest'>;
  organization?: string;
}
