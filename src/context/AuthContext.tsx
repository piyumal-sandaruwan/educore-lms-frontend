import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { authService } from '@/src/services/authService';
import { enrollmentService } from '@/src/services/enrollmentService';
import type {
  AuthSessionDto,
  EnrollmentDto,
  LoginRequestDto,
  RegisterRequestDto,
  UserDto,
  UserRole,
} from '@/src/types/lms';

interface AuthContextValue {
  session: AuthSessionDto | null;
  user: UserDto | null;
  activeRole: UserRole;
  enrollments: EnrollmentDto[];
  isAuthBusy: boolean;
  login: (payload: LoginRequestDto) => Promise<AuthSessionDto>;
  register: (payload: RegisterRequestDto) => Promise<AuthSessionDto>;
  switchRole: (role: UserRole) => Promise<void>;
  logout: () => Promise<void>;
  enrollInCourse: (courseId: string) => Promise<EnrollmentDto>;
  isEnrolledInCourse: (courseId: string) => boolean;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AuthSessionDto | null>(() =>
    authService.getCurrentSession()
  );
  const [enrollments, setEnrollments] = useState<EnrollmentDto[]>([]);
  const [isAuthBusy, setIsAuthBusy] = useState(false);

  const user = session?.user ?? null;
  const activeRole: UserRole = user?.role ?? 'guest';

  useEffect(() => {
    let active = true;
    if (!user) {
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
      const next = await authService.register(payload);
      setSession(next);
      return next;
    } finally {
      setIsAuthBusy(false);
    }
  };

  const switchRole = async (role: UserRole) => {
    setIsAuthBusy(true);
    try {
      const next = await authService.switchDemoRole(role);
      setSession(next);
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
    let currentUser = user;
    if (!currentUser) {
      const demoSession = await authService.switchDemoRole('student');
      setSession(demoSession);
      currentUser = demoSession!.user;
    }
    const created = await enrollmentService.enroll(currentUser.id, courseId);
    setEnrollments((prev) =>
      prev.some((e) => e.courseId === courseId) ? prev : [...prev, created]
    );
    return created;
  };

  const isEnrolledInCourse = (courseId: string) =>
    enrollments.some((e) => e.courseId === courseId);

  return (
    <AuthContext.Provider
      value={{
        session,
        user,
        activeRole,
        enrollments,
        isAuthBusy,
        login,
        register,
        switchRole,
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
