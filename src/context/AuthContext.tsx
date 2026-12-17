import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { authService } from '@/src/services/authService';
import { enrollmentService } from '@/src/services/enrollmentService';
import type {
  AuthSessionDto,
  EnrollmentDto,
  LoginRequestDto,
  RegisterRequestDto,
  UserDto,
} from '@/src/types/lms';

interface AuthContextValue {
  session: AuthSessionDto | null;
  user: UserDto | null;

  enrollments: EnrollmentDto[];
  isAuthBusy: boolean;
  login: (payload: LoginRequestDto) => Promise<AuthSessionDto>;
  register: (payload: RegisterRequestDto) => Promise<void>;
  logout: () => Promise<void>;
  enrollInCourse: (courseId: string) => Promise<EnrollmentDto>;
  isEnrolledInCourse: (courseId: string) => boolean;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AuthSessionDto | null>(() =>
    authService.getCurrentSession(),
  );
  const [enrollments, setEnrollments] = useState<EnrollmentDto[]>([]);
  const [isAuthBusy, setIsAuthBusy] = useState(false);

  useEffect(() => {
    const sync = () => setSession(authService.getCurrentSession());
    window.addEventListener('storage', sync);
    const timer = session
      ? window.setTimeout(sync, Math.max(0, Date.parse(session.expiresAt) - Date.now()))
      : undefined;
    return () => {
      window.removeEventListener('storage', sync);
      window.clearTimeout(timer);
    };
  }, [session]);
  const user = session?.user ?? null;
  useEffect(() => {
    let active = true;
    if (user?.role !== 'student') {
      setEnrollments([]);
      return;
    }
    enrollmentService.getUserEnrollments(user.id).then((items) => {
      if (active) setEnrollments(items);
    });
    return () => {
      active = false;
    };
  }, [user]);

  const login = async (payload: LoginRequestDto) => {
    setIsAuthBusy(true);
    try {
      const next = await authService.login(payload);
      setSession(next);
      return next;
    } finally {
      setIsAuthBusy(false);
    }
  };

  const register = async (payload: RegisterRequestDto) => {
    setIsAuthBusy(true);
    try {
      await authService.register(payload);
    } finally {
      setIsAuthBusy(false);
    }
  };

  const logout = async () => {
    setIsAuthBusy(true);
    try {
      await authService.logout();
      setSession(null);
    } finally {
      setIsAuthBusy(false);
    }
  };

  const enrollInCourse = async (courseId: string) => {
    if (user?.role !== 'student' || authService.getCurrentSession()?.user.id !== user.id)
      throw Error('Sign in as a student to enroll.');
    const created = await enrollmentService.enroll(user.id, courseId);
    setEnrollments((prev) =>
      prev.some((e) => e.courseId === courseId) ? prev : [...prev, created],
    );
    return created;
  };

  const isEnrolledInCourse = (courseId: string) =>
    enrollments.some((e) => e.userId === user?.id && e.courseId === courseId);

  return (
    <AuthContext.Provider
      value={{
        session,
        user,

        enrollments: enrollments.filter((e) => e.userId === user?.id),
        isAuthBusy,
        login,
        register,

        logout,
        enrollInCourse,
        isEnrolledInCourse,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
