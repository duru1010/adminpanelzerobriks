import React, { useState } from 'react';
import {
  Building2,
  Mail,
  Lock,
  Eye,
  EyeOff,
  LogIn,
  KeyRound,
  AlertCircle,
} from 'lucide-react';

// Update these credentials or wire them to your auth/backend check as needed
export const PORTAL_DEMO_CREDENTIALS = {
  email: 'owner@zerobriks.in',
  password: 'Password@123',
};

export default function PortalLoginGate({ onAuthenticated }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    if (!password.trim()) {
      setErrorMsg('Please enter your password.');
      return;
    }

    const validEmail = PORTAL_DEMO_CREDENTIALS.email.toLowerCase();
    const validPassword = PORTAL_DEMO_CREDENTIALS.password;

    if (trimmedEmail !== validEmail || password !== validPassword) {
      setErrorMsg(
        `Invalid credentials. Use ${PORTAL_DEMO_CREDENTIALS.email} and ${PORTAL_DEMO_CREDENTIALS.password} (or click Fill Demo Credentials).`
      );
      return;
    }

    setErrorMsg('');
    try {
      sessionStorage.setItem(
        'zerobriks_portal_auth_v1',
        JSON.stringify({ email: trimmedEmail, loggedInAt: Date.now() })
      );
    } catch {
      // Ignore sessionStorage restrictions
    }

    onAuthenticated({ email: trimmedEmail });
  };

  const handleFillDemo = () => {
    setEmail(PORTAL_DEMO_CREDENTIALS.email);
    setPassword(PORTAL_DEMO_CREDENTIALS.password);
    setErrorMsg('');
  };

  return (
    <div className="mx-auto flex min-h-[72vh] max-w-md items-center justify-center px-4 py-10">
      <div className="w-full overflow-hidden rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] shadow-sm">
        {/* Solid Maroon Header */}
        <div className="bg-[#731A15] px-6 py-6 text-white">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-white/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FAF7F2]">
            <Building2 className="h-3.5 w-3.5 text-[#9B7B34]" />
            <span>ZEROBRIKS PORTAL ACCESS</span>
          </div>
          <h1 className="mt-3 text-xl font-extrabold tracking-tight text-white">
            Sign In to List Property
          </h1>
          <p className="mt-1 text-xs text-white/80">
            Enter your login email and password to open the 5-step listing dashboard.
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4 p-6 text-xs">
          {errorMsg && (
            <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-[#731A15]">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <p className="font-semibold leading-relaxed">{errorMsg}</p>
            </div>
          )}

          <div>
            <label
              htmlFor="portal-login-email"
              className="block font-bold text-[#2B2B2A]"
            >
              Login Email
            </label>
            <div className="relative mt-1.5">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A7267]" />
              <input
                id="portal-login-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="owner@zerobriks.in"
                className="w-full rounded-xl border border-[#E8DFD1] bg-white py-2.5 pl-10 pr-3.5 text-xs font-medium text-[#2B2B2A] outline-none transition focus:border-[#731A15]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="portal-login-password"
              className="block font-bold text-[#2B2B2A]"
            >
              Password
            </label>
            <div className="relative mt-1.5">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A7267]" />
              <input
                id="portal-login-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-xl border border-[#E8DFD1] bg-white py-2.5 pl-10 pr-10 text-xs font-medium text-[#2B2B2A] outline-none transition focus:border-[#731A15]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7A7267] hover:text-[#731A15]"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {/* Demo Credential Box */}
          <div className="flex items-center justify-between gap-2 rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] px-3.5 py-2.5">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#9B7B34]">
                Test Login Credentials
              </p>
              <p className="truncate font-mono text-[11px] font-semibold text-[#2B2B2A]">
                {PORTAL_DEMO_CREDENTIALS.email} / {PORTAL_DEMO_CREDENTIALS.password}
              </p>
            </div>
            <button
              type="button"
              onClick={handleFillDemo}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#9B7B34]/40 bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#731A15] transition hover:border-[#9B7B34]"
            >
              <KeyRound className="h-3.5 w-3.5 text-[#9B7B34]" />
              <span>Fill</span>
            </button>
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#731A15] px-5 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-[#5A0311]"
          >
            <LogIn className="h-4 w-4 text-[#9B7B34]" />
            <span>Login to 5-Step Dashboard</span>
          </button>
        </form>
      </div>
    </div>
  );
}