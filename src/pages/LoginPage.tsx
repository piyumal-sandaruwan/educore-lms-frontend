import { AlertCircle, Eye, EyeOff } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/src/components/ui/Button';
import { Card, CardContent } from '@/src/components/ui/Card';
import { Input, Label } from '@/src/components/ui/Input';
import { useAuth } from '@/src/context/AuthContext';
import type { UserRole } from '@/src/types/lms';

export function LoginPage() {
  const { login, switchRole, isAuthBusy } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    try {
      await login({ email, password });
      navigate('/courses');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in.');
    }
  };

  const handleQuickDemo = async (role: Exclude<UserRole, 'guest'>) => {
    setError(null);
    await switchRole(role);
    navigate(role === 'student' ? '/courses' : `/${role}`);
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-14rem)] max-w-5xl items-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid w-full grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Sign In Form */}
        <Card className="lg:col-span-7">
          <CardContent className="p-7 sm:p-9">
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Sign in to EduCore
            </h1>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Access your enrolled courses, lab checkpoints, and workspace role.
            </p>

            {error && (
              <div
                role="alert"
                className="mt-5 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="login-email">Work or Academic Email</Label>
                <Input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  placeholder="alex.mercer@educore.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Label htmlFor="login-password">Password</Label>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Min. 6 characters
                  </span>
                </div>
                <div className="relative">
                  <Input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pr-10"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <Button type="submit" disabled={isAuthBusy} size="lg" className="w-full">
                {isAuthBusy ? 'Signing In...' : 'Sign In'}
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
              New to EduCore?{' '}
              <Link
                to="/register"
                className="font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400"
              >
                Create a demo account
              </Link>
            </p>
          </CardContent>
        </Card>

        {/* Right: One-Click Demo Role Access */}
        <Card className="bg-slate-50/60 lg:col-span-5 dark:bg-slate-900/60">
          <CardContent className="flex h-full flex-col justify-between p-7">
            <div>
              <p className="font-mono-tabular text-xs font-semibold text-blue-600 dark:text-blue-400">
                Instant Demo Access
              </p>
              <h2 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                Explore with a preconfigured role
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                This frontend uses a local service layer persisted in browser localStorage. Select any persona below to test role switching immediately.
              </p>

              <div className="mt-6 space-y-3">
                <button
                  type="button"
                  disabled={isAuthBusy}
                  onClick={() => handleQuickDemo('student')}
                  className="flex w-full items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-3 text-left transition-colors hover:border-blue-400 dark:border-slate-700 dark:bg-slate-950 dark:hover:border-blue-600 cursor-pointer"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      Alex Mercer
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Student · Enrolled in NET-201
                    </p>
                  </div>
                  <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
                    Use Role
                  </span>
                </button>

                <button
                  type="button"
                  disabled={isAuthBusy}
                  onClick={() => handleQuickDemo('instructor')}
                  className="flex w-full items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-3 text-left transition-colors hover:border-blue-400 dark:border-slate-700 dark:bg-slate-950 dark:hover:border-blue-600 cursor-pointer"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      Dr. Henrik Lindqvist
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Instructor · Network Faculty
                    </p>
                  </div>
                  <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
                    Use Role
                  </span>
                </button>

                <button
                  type="button"
                  disabled={isAuthBusy}
                  onClick={() => handleQuickDemo('admin')}
                  className="flex w-full items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-3 text-left transition-colors hover:border-blue-400 dark:border-slate-700 dark:bg-slate-950 dark:hover:border-blue-600 cursor-pointer"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      Rachel Sterling
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Administrator · Academic Ops
                    </p>
                  </div>
                  <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
                    Use Role
                  </span>
                </button>
              </div>
            </div>

            <p className="mt-6 border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              Demo credentials stay strictly on your browser and never contact external servers.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
