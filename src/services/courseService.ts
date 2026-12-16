import {
  MOCK_CATEGORIES,
  MOCK_COURSES,
  MOCK_INSTRUCTORS,
  MOCK_TESTIMONIALS,
} from '@/src/data/mockLmsData';
import { simulateApiCall } from '@/src/services/apiClient';
import { readStorage, STORAGE_KEYS, writeStorage } from '@/src/services/storage';
import type {
  CategoryDto,
  CourseDto,
  CourseFilterParams,
  InstructorDto,
  TestimonialDto,
} from '@/src/types/lms';

function getStoredCourses(): CourseDto[] {
  const existing = readStorage<CourseDto[] | null>(STORAGE_KEYS.COURSES, null);
  if (existing && Array.isArray(existing) && existing.length > 0) {
    return existing;
  }
  writeStorage(STORAGE_KEYS.COURSES, MOCK_COURSES);
  return MOCK_COURSES;
}

export const courseService = {
  /**
   * Future ASP.NET Core endpoint: GET /api/v1/courses
   */
  async getCourses(filters?: CourseFilterParams): Promise<CourseDto[]> {
    return simulateApiCall(() => {
      let results = [...getStoredCourses()];

      if (filters?.featuredOnly) {
        results = results.filter((c) => c.isFeatured);
      }

      if (filters?.categoryId && filters.categoryId !== 'all') {
        results = results.filter((c) => c.categoryId === filters.categoryId);
      }

      if (filters?.level && filters.level !== 'all') {
        results = results.filter((c) => c.level === filters.level);
      }

      if (filters?.search && filters.search.trim().length > 0) {
        const q = filters.search.trim().toLowerCase();
        results = results.filter(
          (c) =>
            c.title.toLowerCase().includes(q) ||
            c.subtitle.toLowerCase().includes(q) ||
            c.code.toLowerCase().includes(q) ||
            c.categoryName.toLowerCase().includes(q) ||
            c.skills.some((s) => s.toLowerCase().includes(q))
        );
      }

      const sortBy = filters?.sortBy ?? 'popular';
      if (sortBy === 'popular') {
        results.sort((a, b) => b.enrolledCount - a.enrolledCount);
      } else if (sortBy === 'rating') {
        results.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
      } else if (sortBy === 'duration-asc') {
        results.sort((a, b) => a.durationHours - b.durationHours);
      } else if (sortBy === 'newest') {
        results.sort((a, b) => a.code.localeCompare(b.code));
      }

      return results;
    }, 120);
  },

  /**
   * Future ASP.NET Core endpoint: GET /api/v1/courses/{idOrSlug}
   */
  async getCourseByIdOrSlug(idOrSlug: string): Promise<CourseDto | null> {
    return simulateApiCall(() => {
      const courses = getStoredCourses();
      return (
        courses.find((c) => c.id === idOrSlug || c.slug === idOrSlug) ?? null
      );
    }, 90);
  },

  /**
   * Future ASP.NET Core endpoint: GET /api/v1/categories
   */
  async getCategories(): Promise<CategoryDto[]> {
    return simulateApiCall(() => MOCK_CATEGORIES, 60);
  },

  /**
   * Future ASP.NET Core endpoint: GET /api/v1/instructors
   */
  async getInstructors(): Promise<InstructorDto[]> {
    return simulateApiCall(() => MOCK_INSTRUCTORS, 60);
  },

  async getInstructorById(id: string): Promise<InstructorDto | null> {
    return simulateApiCall(
      () => MOCK_INSTRUCTORS.find((inst) => inst.id === id) ?? null,
      50
    );
  },

  /**
   * Future ASP.NET Core endpoint: GET /api/v1/testimonials
   */
  async getTestimonials(): Promise<TestimonialDto[]> {
    return simulateApiCall(() => MOCK_TESTIMONIALS, 60);
  },
};
