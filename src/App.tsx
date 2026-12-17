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
import { useAuth } from '@/src/context/AuthContext';
import { StudentDashboard, LecturerDashboard } from '@/src/pages/Dashboards';
import { RegisterPage } from '@/src/pages/RegisterPage';
import { TracksPage } from '@/src/pages/TracksPage';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <AppLayout>
            <SiteRoutes />
          </AppLayout>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
function SiteRoutes() {
  const { user } = useAuth();
  const home = <Navigate replace to={user ? '/' + user.role : '/login'} />;
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/courses" element={<CatalogPage />} />
      <Route path="/courses/:slug" element={<CourseDetailPage />} />
      <Route path="/tracks" element={<TracksPage />} />
      <Route path="/login" element={user ? home : <LoginPage />} />
      <Route path="/register" element={user ? home : <RegisterPage />} />
      <Route
        path="/student"
        element={user?.role === 'student' ? <StudentDashboard key={user.id} user={user} /> : home}
      />
      <Route
        path="/instructor"
        element={
          user?.role === 'instructor' ? <LecturerDashboard key={user.id} user={user} /> : home
        }
      />
      <Route path="/dashboard" element={home} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
