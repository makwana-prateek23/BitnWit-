'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { FiMail, FiLock, FiEye, FiEyeOff, FiAlertCircle, FiCheckCircle } from 'react-icons/fi';
import NeuThemeToggle from '@/components/ui/NeuThemeToggle';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [showForgotModal, setShowForgotModal] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, rememberMe }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMessage(data.error || 'Login failed. Please verify your credentials.');
        setIsLoading(false);
        return;
      }

      setSuccessMessage('Authentication successful! Redirecting to command center...');
      setTimeout(() => {
        router.push('/admin');
        router.refresh();
      }, 700);
    } catch {
      setErrorMessage('Network error occurred. Please verify your connection and try again.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-cream/35 dark:bg-ink text-navy dark:text-cream flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden font-sans transition-colors duration-300">
      {/* Top Controls */}
      <div className="absolute top-6 right-6">
        <NeuThemeToggle showLabel />
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center px-4">
        {/* Mascot & Logo Brand Mark */}
        <div className="inline-flex items-center justify-center p-3 mb-4 rounded-3xl bg-white dark:bg-navy/40 border border-navy/10 dark:border-cream/10 shadow-sm">
          <div className="relative w-14 h-14 rounded-2xl overflow-hidden bg-cream/70 dark:bg-navy/60 p-1 flex items-center justify-center">
            <Image
              src="/bitty-mascot.png"
              alt="Bitty — BITnWit Mascot"
              width={52}
              height={52}
              className="object-contain"
              priority
            />
          </div>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-navy dark:text-cream font-display">
          BITnWIT Admin Console
        </h1>
        <p className="mt-1 text-xs font-mono font-bold uppercase tracking-wider text-red">
          INNOVATE • BUILD • SOLVE
        </p>
        <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          Sign in to manage client inquiries, portfolio cases, services, and live telemetry.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4">
        <div className="py-8 px-6 sm:px-10 rounded-3xl bg-white dark:bg-navy/20 border border-navy/10 dark:border-cream/10 shadow-xl shadow-navy/5">
          {/* Error Alert */}
          {errorMessage && (
            <div className="mb-6 p-4 rounded-2xl bg-red/10 border border-red/30 text-red text-xs sm:text-sm flex items-start gap-3">
              <FiAlertCircle className="w-5 h-5 text-red shrink-0 mt-0.5" />
              <div className="leading-snug">{errorMessage}</div>
            </div>
          )}

          {/* Success Alert */}
          {successMessage && (
            <div className="mb-6 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs sm:text-sm flex items-start gap-3">
              <FiCheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <div className="leading-snug">{successMessage}</div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2"
              >
                Admin Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <FiMail className="w-4 h-4" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@bitnwit.com"
                  className="block w-full pl-10 pr-4 py-3 bg-cream/30 dark:bg-navy/40 border border-navy/15 dark:border-cream/15 rounded-xl text-sm text-navy dark:text-cream placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-red/40 focus:border-red transition-all"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="password"
                  className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400"
                >
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setShowForgotModal(true)}
                  className="text-xs font-semibold text-red hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <FiLock className="w-4 h-4" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="block w-full pl-10 pr-10 py-3 bg-cream/30 dark:bg-navy/40 border border-navy/15 dark:border-cream/15 rounded-xl text-sm text-navy dark:text-cream placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-red/40 focus:border-red transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-navy dark:hover:text-cream"
                >
                  {showPassword ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-600 dark:text-slate-400">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-navy/20 text-red focus:ring-red"
                />
                <span>Remember me for 30 days</span>
              </label>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 px-4 rounded-xl text-xs font-mono font-bold tracking-wider uppercase text-white bg-red hover:bg-[#c70018] shadow-md shadow-red/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isLoading ? 'Verifying Credentials...' : 'Sign In to Console'}
              </button>
            </div>
          </form>

          {/* Security Note */}
          <div className="mt-6 pt-5 border-t border-navy/10 dark:border-cream/10 text-center">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              <FiLock size={12} className="text-red" />
              <span>256-bit encrypted administrative session · IP logged</span>
            </span>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/80 backdrop-blur-sm">
          <div className="max-w-md w-full p-6 sm:p-8 rounded-3xl bg-white dark:bg-ink border border-navy/10 dark:border-cream/10 shadow-2xl space-y-4">
            <h2 className="text-lg font-bold text-navy dark:text-cream font-display">Reset Password</h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              For security governance, administrative credentials can be rotated via the server CLI script or through an existing Super Admin account in the Admin Profile section.
            </p>
            <div className="p-3.5 rounded-xl bg-navy/5 dark:bg-cream/10 border border-navy/10 dark:border-cream/10 text-xs font-mono text-red">
              node scripts/create-admin.mjs
            </div>
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-cream/10 hover:bg-slate-200 transition-colors"
                onClick={() => setShowForgotModal(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
