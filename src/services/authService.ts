import { DEMO_USERS } from '@/src/data/mockLmsData';
import { simulateApiCall } from '@/src/services/apiClient';
import {
  readStorage,
  removeStorage,
  STORAGE_KEYS,
  writeStorage,
} from '@/src/services/storage';
import type {
  AuthSessionDto,
  LoginRequestDto,
  RegisterRequestDto,
  UserDto,
  UserRole,
} from '@/src/types/lms';

interface StoredAccount {
  user: UserDto;
  password: string;
}

function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export const authService = {
  /**
   * Future ASP.NET Core endpoint: GET /api/v1/auth/me
   */
  getCurrentSession(): AuthSessionDto | null {
    return readStorage<AuthSessionDto | null>(STORAGE_KEYS.AUTH_SESSION, null);
  },

  /**
   * Future ASP.NET Core endpoint: POST /api/v1/auth/login
   */
  async login(payload: LoginRequestDto): Promise<AuthSessionDto> {
    return simulateApiCall(() => {
      const normalizedEmail = payload.email.trim().toLowerCase();
      if (!normalizedEmail || !payload.password || payload.password.length < 6) {
        throw new Error('Please enter a valid email and a password of at least 6 characters.');
      }

      // Check built-in demo users first
      const demoMatch = Object.values(DEMO_USERS).find(
        (u) => u.email.toLowerCase() === normalizedEmail
      );
      if (demoMatch) {
        const session: AuthSessionDto = {
          user: demoMatch,
          token: `demo-jwt-${demoMatch.role}-${Date.now()}`,
          expiresAt: new Date(Date.now() + 86400_000 * 7).toISOString(),
        };
        writeStorage(STORAGE_KEYS.AUTH_SESSION, session);
        return session;
      }

      // Check locally registered accounts
      const registered = readStorage<StoredAccount[]>(STORAGE_KEYS.REGISTERED_USERS, []);
      const account = registered.find(
        (item) => item.user.email.toLowerCase() === normalizedEmail
      );

      if (account) {
        if (account.password !== payload.password) {
          throw new Error('Incorrect password for this demo account.');
        }
        const session: AuthSessionDto = {
          user: account.user,
          token: `demo-jwt-${account.user.role}-${Date.now()}`,
          expiresAt: new Date(Date.now() + 86400_000 * 7).toISOString(),
        };
        writeStorage(STORAGE_KEYS.AUTH_SESSION, session);
        return session;
      }

      // For seamless demo exploration, allow any valid email/password >= 6 chars as a student
      const fallbackUser: UserDto = {
        id: `usr-${Date.now()}`,
        fullName: normalizedEmail.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
        email: normalizedEmail,
        role: 'student',
        organization: 'Independent Learner',
        initials: getInitials(normalizedEmail.split('@')[0]),
        createdAt: new Date().toISOString(),
      };
      const session: AuthSessionDto = {
        user: fallbackUser,
        token: `demo-jwt-student-${Date.now()}`,
        expiresAt: new Date(Date.now() + 86400_000 * 7).toISOString(),
      };
      writeStorage(STORAGE_KEYS.AUTH_SESSION, session);
      return session;
    }, 180);
  },

  /**
   * Future ASP.NET Core endpoint: POST /api/v1/auth/register
   */
  async register(payload: RegisterRequestDto): Promise<AuthSessionDto> {
    return simulateApiCall(() => {
      const normalizedEmail = payload.email.trim().toLowerCase();
      if (payload.fullName.trim().length < 2) {
        throw new Error('Full name must be at least 2 characters.');
      }
      if (!normalizedEmail.includes('@')) {
        throw new Error('Please provide a valid email address.');
      }
      if (payload.password.length < 6) {
        throw new Error('Password must be at least 6 characters.');
      }

      const registered = readStorage<StoredAccount[]>(STORAGE_KEYS.REGISTERED_USERS, []);
      if (registered.some((item) => item.user.email.toLowerCase() === normalizedEmail)) {
        throw new Error('An account with this email is already registered.');
      }

      const newUser: UserDto = {
        id: `usr-${Date.now()}`,
        fullName: payload.fullName.trim(),
        email: normalizedEmail,
        role: payload.role,
        organization: payload.organization?.trim() || 'EduCore Cohort',
        initials: getInitials(payload.fullName),
        createdAt: new Date().toISOString(),
      };

      registered.push({ user: newUser, password: payload.password });
      writeStorage(STORAGE_KEYS.REGISTERED_USERS, registered);

      const session: AuthSessionDto = {
        user: newUser,
        token: `demo-jwt-${newUser.role}-${Date.now()}`,
        expiresAt: new Date(Date.now() + 86400_000 * 7).toISOString(),
      };
      writeStorage(STORAGE_KEYS.AUTH_SESSION, session);
      return session;
    }, 200);
  },

  /**
   * Instant role switching for testing Student, Instructor, and Admin flows
   */
  async switchDemoRole(role: UserRole): Promise<AuthSessionDto | null> {
    return simulateApiCall(() => {
      if (role === 'guest') {
        removeStorage(STORAGE_KEYS.AUTH_SESSION);
        return null;
      }
      const demoUser = DEMO_USERS[role];
      const session: AuthSessionDto = {
        user: demoUser,
        token: `demo-jwt-${role}-${Date.now()}`,
        expiresAt: new Date(Date.now() + 86400_000 * 7).toISOString(),
      };
      writeStorage(STORAGE_KEYS.AUTH_SESSION, session);
      return session;
    }, 80);
  },

  async logout(): Promise<void> {
    return simulateApiCall(() => {
      removeStorage(STORAGE_KEYS.AUTH_SESSION);
    }, 60);
  },
};
