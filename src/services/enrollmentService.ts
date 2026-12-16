import { simulateApiCall } from '@/src/services/apiClient';
import { readStorage, STORAGE_KEYS, writeStorage } from '@/src/services/storage';
import type { EnrollmentDto } from '@/src/types/lms';

const DEFAULT_SEED_ENROLLMENTS: EnrollmentDto[] = [
  {
    id: 'enr-seed-1',
    userId: 'usr-student-01',
    courseId: 'crs-net-101',
    enrolledAt: '2026-11-18T14:20:00Z',
    progressPercent: 35,
    completedLessonIds: ['les-net-101', 'les-net-102'],
  },
];

function getStoredEnrollments(): EnrollmentDto[] {
  const existing = readStorage<EnrollmentDto[] | null>(STORAGE_KEYS.ENROLLMENTS, null);
  if (existing && Array.isArray(existing)) {
    return existing;
  }
  writeStorage(STORAGE_KEYS.ENROLLMENTS, DEFAULT_SEED_ENROLLMENTS);
  return DEFAULT_SEED_ENROLLMENTS;
}

export const enrollmentService = {
  /**
   * Future ASP.NET Core endpoint: GET /api/v1/enrollments?userId={userId}
   */
  async getUserEnrollments(userId: string): Promise<EnrollmentDto[]> {
    return simulateApiCall(() => {
      return getStoredEnrollments().filter((e) => e.userId === userId);
    }, 60);
  },

  async isEnrolled(userId: string, courseId: string): Promise<boolean> {
    return simulateApiCall(() => {
      return getStoredEnrollments().some(
        (e) => e.userId === userId && e.courseId === courseId
      );
    }, 40);
  },

  /**
   * Future ASP.NET Core endpoint: POST /api/v1/enrollments
   */
  async enroll(userId: string, courseId: string): Promise<EnrollmentDto> {
    return simulateApiCall(() => {
      const enrollments = getStoredEnrollments();
      const existing = enrollments.find(
        (e) => e.userId === userId && e.courseId === courseId
      );
      if (existing) return existing;

      const created: EnrollmentDto = {
        id: `enr-${Date.now()}`,
        userId,
        courseId,
        enrolledAt: new Date().toISOString(),
        progressPercent: 0,
        completedLessonIds: [],
      };
      enrollments.push(created);
      writeStorage(STORAGE_KEYS.ENROLLMENTS, enrollments);
      return created;
    }, 140);
  },
};
