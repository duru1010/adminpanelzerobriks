import React, { useState } from 'react';
import { Lock, Mail, Eye, EyeOff, ShieldCheck, ArrowLeft, AlertCircle } from 'lucide-react';
import { ADMIN_ACCOUNTS, authenticateAdmin } from '../../services/authService';

export default function AdminLogin({ onLoginSuccess, onBackToPortal }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const result = authenticateAdmin(email, password);
    if (!result.success) {
      setError(result.error);
      return;
    }
    onLoginSuccess(result.session);
  };

  const fillDemoAccount = (acc) => {
    setEmail(acc.email);
    setPassword(acc.password);
    setError('');
  };

  return (
    <main className="mx-auto flex min-h-[calc(100vh-80px)] max-w-md flex-col justify-center px-4 py-10">
      <div className="overflow-hidden rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] shadow-lg">
        {/* Top Banner */}
        <div className="bg-gradient-to-br from-[#760517] to-[#5A0311] px-6 py-6 text-white">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-[#FAF7F2]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#A57F38]" />
            <span>Restricted Access</span>
          </div>
          <h1 className="text-xl font-extrabold tracking-tight">ZEROBRIKS Admin Login</h1>
          <p className="mt-1 text-xs text-[#FAF7F2]/80">
            Sign in with authorized staff credentials to view and manage collected listings.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          {error && (
            <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-[#760517]">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
              Admin Email
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#595957]" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@zerobriks.com"
                className="w-full rounded-xl border border-[#E8DFD1] bg-white py-2.5 pl-10 pr-4 text-xs text-[#2B2B2A] outline-none focus:border-[#760517]"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
              Password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#595957]" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-xl border border-[#E8DFD1] bg-white py-2.5 pl-10 pr-10 text-xs text-[#2B2B2A] outline-none focus:border-[#760517]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#595957] hover:text-[#760517]"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#760517] py-3 text-xs font-bold text-white shadow-sm transition hover:bg-[#5A0311]"
          >
            Sign In to Admin Panel
          </button>

          {/* Quick Role Credentials Helper */}
          <div className="rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] p-3.5">
            <p className="mb-2 text-[10px] font-extrabold uppercase tracking-wider text-[#A57F38]">
              Staff Role Accounts (Click to Autofill)
            </p>
            <div className="space-y-1.5">
              {ADMIN_ACCOUNTS.map((acc) => (
                <button
                  key={acc.email}
                  type="button"
                  onClick={() => fillDemoAccount(acc)}
                  className="flex w-full items-center justify-between rounded-lg border border-[#E8DFD1] bg-white px-2.5 py-1.5 text-left text-[11px] transition hover:border-[#760517]"
                >
                  <span className="font-bold text-[#760517]">{acc.role}</span>
                  <span className="text-[#595957]">{acc.email}</span>
                </button>
              ))}
            </div>
          </div>
        </form>
      </div>

      <button
        type="button"
        onClick={onBackToPortal}
        className="mt-5 inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#595957] hover:text-[#760517]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Return to Public Property Listing Portal</span>
      </button>
    </main>
  );
}
