/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from '@/src/components/layout/AppLayout';
import { AuthProvider } from '@/src/context/AuthContext';
import { ThemeProvider } from '@/src/context/ThemeContext';
import { CatalogPage } from '@/src/pages/CatalogPage';
import { CourseDetailPage } from '@/src/pages/CourseDetailPage';
import { HomePage } from '@/src/pages/HomePage';
import { LoginPage } from '@/src/pages/LoginPage';
import { PortalPreviewPage } from '@/src/pages/PortalPreviewPage';
import { RegisterPage } from '@/src/pages/RegisterPage';
import { TracksPage } from '@/src/pages/TracksPage';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <AppLayout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/courses" element={<CatalogPage />} />
              <Route path="/courses/:slug" element={<CourseDetailPage />} />
              <Route path="/tracks" element={<TracksPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />

              {/* Phase 2 Portal Routes (handled cleanly in Phase 1) */}
              <Route
                path="/student"
                element={
                  <PortalPreviewPage
                    portalName="Student Learning Portal"
                    targetRole="student"
                    summary="Your unified workspace for resuming active courses, launching interactive video and PDF lessons, completing module quizzes, and downloading verified certificates."
                    plannedModules={[
                      'Enrolled Courses & Continue Learning',
                      'Video Player & Lesson Sidebar',
                      'Interactive PDF Lab Resources',
                      'Quizzes, Scoring & Certificates',
                    ]}
                  />
                }
              />
              <Route
                path="/instructor"
                element={
                  <PortalPreviewPage
                    portalName="Instructor Authoring Studio"
                    targetRole="instructor"
                    summary="Design new courses, structure modules and lab lessons, build graded assessments, and monitor cohort completion across your published curriculum."
                    plannedModules={[
                      'Course Creation & Publishing',
                      'Module & Lesson Editor',
                      'Interactive Quiz Builder',
                      'Student Cohort Progress Analytics',
                    ]}
                  />
                }
              />
              <Route
                path="/admin"
                element={
                  <PortalPreviewPage
                    portalName="Academic Admin Console"
                    targetRole="admin"
                    summary="Institution-wide operations center for enrollment management, instructor & learner directory administration, quiz telemetry, and platform configuration."
                    plannedModules={[
                      'Platform Analytics Overview',
                      'Students & Instructors Directory',
                      'Enrollments & Certificates Audit',
                      'Quiz Results & Platform Settings',
                    ]}
                  />
                }
              />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AppLayout>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
