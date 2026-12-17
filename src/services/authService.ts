import { readStorage, STORAGE_KEYS, removeStorage } from '@/src/services/storage';
import type {
  UserDto,
  AuthSessionDto,
  LoginRequestDto,
  RegisterRequestDto,
  UserRole,
} from '@/src/types/lms';

type Account = { user: UserDto } & ({ salt: string; hash: string } | { password: string });
const accounts = () => readStorage<Account[]>(STORAGE_KEYS.REGISTERED_USERS, []);
const validRole = (role: unknown): role is UserRole => role === 'student' || role === 'instructor';
const hex = (bytes: Uint8Array) =>
  Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');

async function credentials(
  password: string,
  salt = hex(crypto.getRandomValues(new Uint8Array(16))),
) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, [
    'deriveBits',
  ]);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', iterations: 600000, salt: encoder.encode(salt) },
    key,
    256,
  );
  return { salt, hash: hex(new Uint8Array(bits)) };
}

export const authService = {
  getCurrentSession(): AuthSessionDto | null {
    const session = readStorage<AuthSessionDto | null>(STORAGE_KEYS.AUTH_SESSION, null);
    if (
      !session?.user ||
      !session.token?.startsWith('local-') ||
      !(Date.parse(session.expiresAt) > Date.now())
    )
      return null;
    const user = accounts().find((a) => a.user.id === session.user.id)?.user;
    return user && validRole(user.role) ? { ...session, user } : null;
  },
  async register(payload: RegisterRequestDto) {
    const email = payload.email.trim().toLowerCase();
    const fullName = payload.fullName.trim();
    if (
      !validRole(payload.role) ||
      !email.includes('@') ||
      fullName.length < 2 ||
      payload.password.length < 6
    )
      throw Error('Check your account details.');
    const proof = await credentials(payload.password);
    const stored = accounts();
    if (stored.some((a) => a.user.email === email))
      throw Error('This email is already registered. Sign in to continue.');
    const user: UserDto = {
      id: crypto.randomUUID(),
      role: payload.role,
      email,
      fullName,
      organization: payload.organization?.trim(),
      createdAt: new Date().toISOString(),
      initials: fullName
        .split(/\s+/)
        .slice(0, 2)
        .map((word) => word[0])
        .join('')
        .toUpperCase(),
    };
    localStorage.setItem(
      STORAGE_KEYS.REGISTERED_USERS,
      JSON.stringify([...stored, { user, ...proof }]),
    );
  },
  async login({ email, password }: LoginRequestDto) {
    const account = accounts().find((a) => a.user.email === email.trim().toLowerCase());
    const invalid = Error('Email or password is incorrect.');
    if (!account || !validRole(account.user.role)) throw invalid;
    if ('password' in account) {
      // Upgrade profiles created by the original local demo on successful login.
      if (account.password !== password) throw invalid;
      const proof = await credentials(password);
      localStorage.setItem(
        STORAGE_KEYS.REGISTERED_USERS,
        JSON.stringify(
          accounts().map((a) => (a.user.id === account.user.id ? { user: a.user, ...proof } : a)),
        ),
      );
    } else if ((await credentials(password, account.salt)).hash !== account.hash) throw invalid;
    const session = {
      user: account.user,
      token: 'local-' + crypto.randomUUID(),
      expiresAt: new Date(Date.now() + 604800000).toISOString(),
    };
    localStorage.setItem(STORAGE_KEYS.AUTH_SESSION, JSON.stringify(session));
    return session;
  },
  async logout() {
    removeStorage(STORAGE_KEYS.AUTH_SESSION);
  },
};
