import { AlertCircle, Eye, EyeOff } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/src/components/ui/Button';
import { Card, CardContent } from '@/src/components/ui/Card';
import { Input, Label } from '@/src/components/ui/Input';
import { useAuth } from '@/src/context/AuthContext';

export function LoginPage() {
  const { login, isAuthBusy } = useAuth();
  const { state } = useLocation();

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
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in.');
    }
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-14rem)] max-w-5xl items-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid w-full grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Sign In Form */}
        <Card className="overflow-hidden border-t-4 border-t-blue-600 lg:col-span-7">
          <CardContent className="p-7 sm:p-9">
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Welcome back.
            </h1>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              {state?.registered
                ? 'Account created. Sign in to open your dashboard.'
                : 'Sign in with the email you used to register.'}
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
                <Label htmlFor="login-email">Email address</Label>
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
                Create an account
              </Link>
            </p>
          </CardContent>
        </Card>
        <aside className="lg:col-span-5 rounded-2xl overflow-hidden bg-slate-950 text-white">
          <img
            alt=""
            className="w-full h-44 object-cover"
            src="/src/assets/images/hero_educore_campus_1797445267884.jpg"
          />
          <div className="p-7 space-y-5 text-sm text-slate-300">
            <h2 className="font-semibold text-xl text-white">One campus, two workspaces</h2>
            <p>
              <strong className="block text-blue-300 mb-1">Students</strong>Enroll in courses and
              follow your progress from My learning.
            </p>
            <p>
              <strong className="block text-teal-300 mb-1">Lecturers</strong>Outline lessons and
              save course drafts in Teaching studio.
            </p>
            <p className="border-t border-slate-700 pt-4 text-xs">
              Accounts and work are saved in this browser only. Use a unique practice password.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
