// import React, { useState } from 'react';
// import { Lock, Mail, Eye, EyeOff, ShieldCheck, ArrowLeft, AlertCircle } from 'lucide-react';
// import { ADMIN_ACCOUNTS, authenticateAdmin } from '../../services/authService';

// export default function AdminLogin({ onLoginSuccess, onBackToPortal }) {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [error, setError] = useState('');

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setError('');
//     const result = authenticateAdmin(email, password);
//     if (!result.success) {
//       setError(result.error);
//       return;
//     }
//     onLoginSuccess(result.session);
//   };

//   const fillDemoAccount = (acc) => {
//     setEmail(acc.email);
//     setPassword(acc.password);
//     setError('');
//   };

//   return (
//     <main className="mx-auto flex min-h-[calc(100vh-80px)] max-w-md flex-col justify-center px-4 py-10">
//       <div className="overflow-hidden rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] shadow-lg">
//         {/* Top Banner */}
//         <div className="bg-gradient-to-br from-[#760517] to-[#5A0311] px-6 py-6 text-white">
//           <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-[#FAF7F2]">
//             <ShieldCheck className="h-3.5 w-3.5 text-[#A57F38]" />
//             <span>Restricted Access</span>
//           </div>
//           <h1 className="text-xl font-extrabold tracking-tight">ZEROBRIKS Admin Login</h1>
//           <p className="mt-1 text-xs text-[#FAF7F2]/80">
//             Sign in with authorized staff credentials to view and manage collected listings.
//           </p>
//         </div>

//         {/* Form */}
//         <form onSubmit={handleSubmit} className="space-y-4 p-6">
//           {error && (
//             <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-[#760517]">
//               <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
//               <span>{error}</span>
//             </div>
//           )}

//           <div>
//             <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
//               Admin Email
//             </label>
//             <div className="relative">
//               <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#595957]" />
//               <input
//                 type="email"
//                 required
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 placeholder="admin@zerobriks.com"
//                 className="w-full rounded-xl border border-[#E8DFD1] bg-white py-2.5 pl-10 pr-4 text-xs text-[#2B2B2A] outline-none focus:border-[#760517]"
//               />
//             </div>
//           </div>

//           <div>
//             <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
//               Password
//             </label>
//             <div className="relative">
//               <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#595957]" />
//               <input
//                 type={showPassword ? 'text' : 'password'}
//                 required
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 placeholder="Enter your password"
//                 className="w-full rounded-xl border border-[#E8DFD1] bg-white py-2.5 pl-10 pr-10 text-xs text-[#2B2B2A] outline-none focus:border-[#760517]"
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowPassword((prev) => !prev)}
//                 className="absolute right-3 top-1/2 -translate-y-1/2 text-[#595957] hover:text-[#760517]"
//                 aria-label="Toggle password visibility"
//               >
//                 {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
//               </button>
//             </div>
//           </div>

//           <button
//             type="submit"
//             className="w-full rounded-xl bg-[#760517] py-3 text-xs font-bold text-white shadow-sm transition hover:bg-[#5A0311]"
//           >
//             Sign In to Admin Panel
//           </button>

//           {/* Quick Role Credentials Helper */}
//           <div className="rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] p-3.5">
//             <p className="mb-2 text-[10px] font-extrabold uppercase tracking-wider text-[#A57F38]">
//               Staff Role Accounts (Click to Autofill)
//             </p>
//             <div className="space-y-1.5">
//               {ADMIN_ACCOUNTS.map((acc) => (
//                 <button
//                   key={acc.email}
//                   type="button"
//                   onClick={() => fillDemoAccount(acc)}
//                   className="flex w-full items-center justify-between rounded-lg border border-[#E8DFD1] bg-white px-2.5 py-1.5 text-left text-[11px] transition hover:border-[#760517]"
//                 >
//                   <span className="font-bold text-[#760517]">{acc.role}</span>
//                   <span className="text-[#595957]">{acc.email}</span>
//                 </button>
//               ))}
//             </div>
//           </div>
//         </form>
//       </div>

//       <button
//         type="button"
//         onClick={onBackToPortal}
//         className="mt-5 inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#595957] hover:text-[#760517]"
//       >
//         <ArrowLeft className="h-3.5 w-3.5" />
//         <span>Return to Public Property Listing Portal</span>
//       </button>
//     </main>
//   );
// }



import React, { useState } from 'react';
import {
  Building2,
  ShieldCheck,
  Users,
  ClipboardCheck,
  BarChart3,
  Lock,
  Mail,
  Eye,
  EyeOff,
  LogIn,
  ArrowLeft,
  AlertCircle,
} from 'lucide-react';
import { ADMIN_ACCOUNTS, authenticateAdmin } from '../../services/authService';

// Replace with your local image path in /public (e.g. '/images/portal-bg.jpg')
const ADMIN_BG_IMAGE =
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80';

const ADMIN_HIGHLIGHTS = [
  { label: 'Verify Listings', icon: ClipboardCheck },
  { label: 'Manage Staff', icon: Users },
  { label: 'Audit Logs', icon: ShieldCheck },
  { label: 'Insights', icon: BarChart3 },
];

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
    <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
      <div
        className="relative min-h-[78vh] w-full overflow-hidden rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2] bg-cover bg-center text-[#2B2B2A] shadow-md"
        style={{ backgroundImage: `url('${ADMIN_BG_IMAGE}')` }}
      >
        {/* Crisp directional scrim so text pops while keeping the property photo vivid */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(250,247,242,0.94) 0%, rgba(250,247,242,0.82) 48%, rgba(250,247,242,0.38) 100%)',
          }}
        />

        <div className="relative z-10 flex min-h-[78vh] flex-col justify-between">
          {/* Top Bar */}
          <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8DFD1]/90 bg-[#FFFDF9]/90 px-6 py-3.5 backdrop-blur-md sm:px-8">
            <div className="flex items-center gap-3">
              <div className="flex items-center text-lg font-black tracking-tight text-[#2B2B2A] sm:text-xl">
                <span>ZER</span>
                <span className="mx-0.5 inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#731A15] text-white shadow-2xs">
                  <Building2 className="h-3.5 w-3.5 text-[#9B7B34]" />
                </span>
                <span>BRIKS</span>
                <sup className="ml-0.5 text-[10px] font-bold text-[#731A15]">®</sup>
              </div>
              <span className="h-5 w-px bg-[#D9CFC1]" />
              <div className="text-[11px] leading-tight text-[#595957]">
                <span className="font-medium">A Brand of </span>
                <span className="font-bold text-[#2B2B2A]">Nowaybroker</span>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#E8DFD1] bg-[#FAF7F2] px-3 py-1 text-[11px] font-bold text-[#731A15]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#9B7B34]" />
              <span>Restricted Access</span>
            </div>
          </header>

          {/* Main Split Content */}
          <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-6 py-10 sm:px-8 lg:grid-cols-12 lg:py-12">
            {/* Left Hero Column */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-md bg-[#731A15] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-[#9B7B34]" />
                <span>ZEROBRIKS ADMIN</span>
              </div>

              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#1E1E1D] sm:text-4xl lg:text-[44px] lg:leading-[1.1]">
                Admin Control <span className="text-[#731A15]">Panel</span>
              </h1>

              <p className="mt-3 max-w-lg text-sm font-medium leading-relaxed text-[#4A4845] sm:text-base">
                Sign in with authorized staff credentials to view, verify, and manage collected property listings.
              </p>

              <div className="mt-5 flex items-center gap-2">
                <span className="h-1 w-12 rounded-full bg-[#9B7B34]" />
                <span className="h-1 w-3 rounded-full bg-[#731A15]" />
              </div>

              {/* Feature Tiles */}
              <div className="mt-7 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
                {ADMIN_HIGHLIGHTS.map(({ label, icon: Icon }) => (
                  <div
                    key={label}
                    className="group flex flex-col items-center rounded-xl border border-[#E8DFD1] bg-[#FFFDF9]/95 px-3 py-3.5 text-center shadow-xs backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-[#9B7B34]"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#731A15] text-white transition group-hover:bg-[#5A0311]">
                      <Icon className="h-5 w-5 text-[#FAF7F2]" />
                    </div>
                    <span className="mt-2.5 text-[11px] font-bold leading-tight text-[#2B2B2A]">
                      {label}
                    </span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={onBackToPortal}
                className="mt-7 inline-flex items-center gap-1.5 rounded-lg border border-[#E8DFD1] bg-[#FFFDF9]/90 px-3.5 py-2 text-xs font-bold text-[#595957] shadow-2xs backdrop-blur-sm transition hover:border-[#731A15] hover:text-[#731A15]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Return to Public Property Listing Portal</span>
              </button>
            </div>

            {/* Right Sign-In Card */}
            <div className="lg:col-span-5">
              <div className="mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-[#E8DFD1] border-t-4 border-t-[#9B7B34] bg-[#FFFDF9]/95 p-6 shadow-xl backdrop-blur-md sm:p-8">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="text-2xl font-extrabold tracking-tight text-[#1E1E1D]">
                      Admin Login
                    </h2>
                    <p className="mt-1 text-xs font-medium text-[#595957]">
                      Authorized Staff Portal
                    </p>
                  </div>
                  <span className="rounded-md bg-[#FAF7F2] px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#9B7B34] ring-1 ring-[#E8DFD1]">
                    Restricted
                  </span>
                </div>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4 text-xs">
                  {error && (
                    <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-[#731A15]">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span className="font-semibold leading-relaxed">{error}</span>
                    </div>
                  )}

                  <div>
                    <label className="inline-flex items-center gap-1.5 font-bold text-[#2B2B2A]">
                      <Mail className="h-3.5 w-3.5 text-[#731A15]" />
                      <span>Admin Email</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="admin@zerobriks.com"
                      className="mt-1.5 w-full rounded-xl border border-[#D9CFC1] bg-white px-3.5 py-2.5 text-xs font-medium text-[#2B2B2A] placeholder:text-[#8E8A82] outline-none transition focus:border-[#731A15] focus:ring-2 focus:ring-[#731A15]/10"
                    />
                  </div>

                  <div>
                    <label className="inline-flex items-center gap-1.5 font-bold text-[#2B2B2A]">
                      <Lock className="h-3.5 w-3.5 text-[#731A15]" />
                      <span>Password</span>
                    </label>
                    <div className="relative mt-1.5">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        className="w-full rounded-xl border border-[#D9CFC1] bg-white py-2.5 pl-3.5 pr-10 text-xs font-medium text-[#2B2B2A] placeholder:text-[#8E8A82] outline-none transition focus:border-[#731A15] focus:ring-2 focus:ring-[#731A15]/10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7A7267] transition hover:text-[#731A15]"
                        aria-label="Toggle password visibility"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#731A15] px-5 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-[#5A0311] active:scale-[0.99]"
                  >
                    <LogIn className="h-4 w-4 text-[#9B7B34]" />
                    <span>Sign In to Admin Panel</span>
                  </button>

                  {/* Quick Role Credentials Helper */}
                  <div className="rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] p-3.5">
                    <p className="mb-2 text-[10px] font-extrabold uppercase tracking-wider text-[#9B7B34]">
                      Staff Role Accounts (Click to Autofill)
                    </p>
                    <div className="space-y-1.5">
                      {ADMIN_ACCOUNTS.map((acc) => (
                        <button
                          key={acc.email}
                          type="button"
                          onClick={() => fillDemoAccount(acc)}
                          className="flex w-full items-center justify-between rounded-lg border border-[#E8DFD1] bg-white px-2.5 py-1.5 text-left text-[11px] transition hover:border-[#9B7B34]"
                        >
                          <span className="font-bold text-[#731A15]">{acc.role}</span>
                          <span className="truncate pl-2 text-[#595957]">{acc.email}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* Subtle Bottom Caption */}
          <div className="hidden px-8 pb-4 text-[11px] font-medium text-[#595957] sm:block">
            Authorized Admin &amp; Verification Workspace · ZeroBricks
          </div>
        </div>
      </div>
    </main>
  );
}