// // // import React, { useState } from 'react';
// // // import {
// // //   Building2,
// // //   Mail,
// // //   Lock,
// // //   Eye,
// // //   EyeOff,
// // //   LogIn,
// // //   KeyRound,
// // //   AlertCircle,
// // // } from 'lucide-react';

// // // // Update these credentials or wire them to your auth/backend check as needed
// // // export const PORTAL_DEMO_CREDENTIALS = {
// // //   email: 'owner@zerobriks.in',
// // //   password: 'Password@123',
// // // };

// // // export default function PortalLoginGate({ onAuthenticated }) {
// // //   const [email, setEmail] = useState('');
// // //   const [password, setPassword] = useState('');
// // //   const [showPassword, setShowPassword] = useState(false);
// // //   const [errorMsg, setErrorMsg] = useState('');

// // //   const handleSubmit = (e) => {
// // //     e.preventDefault();
// // //     const trimmedEmail = email.trim().toLowerCase();

// // //     if (!trimmedEmail || !trimmedEmail.includes('@')) {
// // //       setErrorMsg('Please enter a valid email address.');
// // //       return;
// // //     }

// // //     if (!password.trim()) {
// // //       setErrorMsg('Please enter your password.');
// // //       return;
// // //     }

// // //     const validEmail = PORTAL_DEMO_CREDENTIALS.email.toLowerCase();
// // //     const validPassword = PORTAL_DEMO_CREDENTIALS.password;

// // //     if (trimmedEmail !== validEmail || password !== validPassword) {
// // //       setErrorMsg(
// // //         `Invalid credentials. Use ${PORTAL_DEMO_CREDENTIALS.email} and ${PORTAL_DEMO_CREDENTIALS.password} (or click Fill Demo Credentials).`
// // //       );
// // //       return;
// // //     }

// // //     setErrorMsg('');
// // //     try {
// // //       sessionStorage.setItem(
// // //         'zerobriks_portal_auth_v1',
// // //         JSON.stringify({ email: trimmedEmail, loggedInAt: Date.now() })
// // //       );
// // //     } catch {
// // //       // Ignore sessionStorage restrictions
// // //     }

// // //     onAuthenticated({ email: trimmedEmail });
// // //   };

// // //   const handleFillDemo = () => {
// // //     setEmail(PORTAL_DEMO_CREDENTIALS.email);
// // //     setPassword(PORTAL_DEMO_CREDENTIALS.password);
// // //     setErrorMsg('');
// // //   };

// // //   return (
// // //     <div className="mx-auto flex min-h-[72vh] max-w-md items-center justify-center px-4 py-10">
// // //       <div className="w-full overflow-hidden rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] shadow-sm">
// // //         {/* Solid Maroon Header */}
// // //         <div className="bg-[#731A15] px-6 py-6 text-white">
// // //           <div className="inline-flex items-center gap-1.5 rounded-md bg-white/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FAF7F2]">
// // //             <Building2 className="h-3.5 w-3.5 text-[#9B7B34]" />
// // //             <span>ZEROBRIKS PORTAL ACCESS</span>
// // //           </div>
// // //           <h1 className="mt-3 text-xl font-extrabold tracking-tight text-white">
// // //             Sign In to List Property
// // //           </h1>
// // //           <p className="mt-1 text-xs text-white/80">
// // //             Enter your login email and password to open the 5-step listing dashboard.
// // //           </p>
// // //         </div>

// // //         {/* Login Form */}
// // //         <form onSubmit={handleSubmit} className="space-y-4 p-6 text-xs">
// // //           {errorMsg && (
// // //             <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-[#731A15]">
// // //               <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
// // //               <p className="font-semibold leading-relaxed">{errorMsg}</p>
// // //             </div>
// // //           )}

// // //           <div>
// // //             <label
// // //               htmlFor="portal-login-email"
// // //               className="block font-bold text-[#2B2B2A]"
// // //             >
// // //               Login Email
// // //             </label>
// // //             <div className="relative mt-1.5">
// // //               <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A7267]" />
// // //               <input
// // //                 id="portal-login-email"
// // //                 type="email"
// // //                 autoComplete="email"
// // //                 value={email}
// // //                 onChange={(e) => setEmail(e.target.value)}
// // //                 placeholder="owner@zerobriks.in"
// // //                 className="w-full rounded-xl border border-[#E8DFD1] bg-white py-2.5 pl-10 pr-3.5 text-xs font-medium text-[#2B2B2A] outline-none transition focus:border-[#731A15]"
// // //               />
// // //             </div>
// // //           </div>

// // //           <div>
// // //             <label
// // //               htmlFor="portal-login-password"
// // //               className="block font-bold text-[#2B2B2A]"
// // //             >
// // //               Password
// // //             </label>
// // //             <div className="relative mt-1.5">
// // //               <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A7267]" />
// // //               <input
// // //                 id="portal-login-password"
// // //                 type={showPassword ? 'text' : 'password'}
// // //                 autoComplete="current-password"
// // //                 value={password}
// // //                 onChange={(e) => setPassword(e.target.value)}
// // //                 placeholder="Enter your password"
// // //                 className="w-full rounded-xl border border-[#E8DFD1] bg-white py-2.5 pl-10 pr-10 text-xs font-medium text-[#2B2B2A] outline-none transition focus:border-[#731A15]"
// // //               />
// // //               <button
// // //                 type="button"
// // //                 onClick={() => setShowPassword((prev) => !prev)}
// // //                 aria-label={showPassword ? 'Hide password' : 'Show password'}
// // //                 className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7A7267] hover:text-[#731A15]"
// // //               >
// // //                 {showPassword ? (
// // //                   <EyeOff className="h-4 w-4" />
// // //                 ) : (
// // //                   <Eye className="h-4 w-4" />
// // //                 )}
// // //               </button>
// // //             </div>
// // //           </div>

// // //           {/* Demo Credential Box */}
// // //           <div className="flex items-center justify-between gap-2 rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] px-3.5 py-2.5">
// // //             <div className="min-w-0">
// // //               <p className="text-[10px] font-bold uppercase tracking-wider text-[#9B7B34]">
// // //                 Test Login Credentials
// // //               </p>
// // //               <p className="truncate font-mono text-[11px] font-semibold text-[#2B2B2A]">
// // //                 {PORTAL_DEMO_CREDENTIALS.email} / {PORTAL_DEMO_CREDENTIALS.password}
// // //               </p>
// // //             </div>
// // //             <button
// // //               type="button"
// // //               onClick={handleFillDemo}
// // //               className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#9B7B34]/40 bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#731A15] transition hover:border-[#9B7B34]"
// // //             >
// // //               <KeyRound className="h-3.5 w-3.5 text-[#9B7B34]" />
// // //               <span>Fill</span>
// // //             </button>
// // //           </div>

// // //           <button
// // //             type="submit"
// // //             className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#731A15] px-5 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-[#5A0311]"
// // //           >
// // //             <LogIn className="h-4 w-4 text-[#9B7B34]" />
// // //             <span>Login to 5-Step Dashboard</span>
// // //           </button>
// // //         </form>
// // //       </div>
// // //     </div>
// // //   );
// // // }


// // import React, { useState } from 'react';
// // import {
// //   Building2,
// //   Users,
// //   Filter,
// //   BarChart3,
// //   Mail,
// //   Lock,
// //   Eye,
// //   EyeOff,
// //   LogIn,
// //   KeyRound,
// //   AlertCircle,
// // } from 'lucide-react';

// // // Update these credentials or wire them to your auth/backend check as needed
// // export const PORTAL_DEMO_CREDENTIALS = {
// //   email: 'owner@zerobriks.in',
// //   password: 'Password@123',
// // };

// // // Replace this with your local image path in /public (e.g. '/images/portal-bg.jpg')
// // const LOGIN_BG_IMAGE =
// //   'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80';

// // export default function PortalLoginGate({ onAuthenticated }) {
// //   const [email, setEmail] = useState('');
// //   const [password, setPassword] = useState('');
// //   const [showPassword, setShowPassword] = useState(false);
// //   const [errorMsg, setErrorMsg] = useState('');

// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     const trimmedEmail = email.trim().toLowerCase();

// //     if (!trimmedEmail || !trimmedEmail.includes('@')) {
// //       setErrorMsg('Please enter a valid email address.');
// //       return;
// //     }

// //     if (!password.trim()) {
// //       setErrorMsg('Please enter your password.');
// //       return;
// //     }

// //     const validEmail = PORTAL_DEMO_CREDENTIALS.email.toLowerCase();
// //     const validPassword = PORTAL_DEMO_CREDENTIALS.password;

// //     if (trimmedEmail !== validEmail || password !== validPassword) {
// //       setErrorMsg(
// //         `Invalid credentials. Use ${PORTAL_DEMO_CREDENTIALS.email} and ${PORTAL_DEMO_CREDENTIALS.password} (or click Fill Demo Credentials).`
// //       );
// //       return;
// //     }

// //     setErrorMsg('');
// //     try {
// //       sessionStorage.setItem(
// //         'zerobriks_portal_auth_v1',
// //         JSON.stringify({ email: trimmedEmail, loggedInAt: Date.now() })
// //       );
// //     } catch {
// //       // Ignore sessionStorage restrictions
// //     }

// //     onAuthenticated({ email: trimmedEmail });
// //   };

// //   const handleFillDemo = () => {
// //     setEmail(PORTAL_DEMO_CREDENTIALS.email);
// //     setPassword(PORTAL_DEMO_CREDENTIALS.password);
// //     setErrorMsg('');
// //   };

// //   return (
// //     <div
// //       className="relative min-h-[78vh] w-full overflow-hidden rounded-2xl border border-[#E8DFD1] bg-cover bg-center text-[#2B2B2A] shadow-sm"
// //       style={{ backgroundImage: `url('${LOGIN_BG_IMAGE}')` }}
// //     >
// //       {/* Subtle light overlay for readability over the background image */}
// //       <div className="absolute inset-0 bg-[#FAF7F2]/80" />

// //       <div className="relative z-10">
// //         {/* Top Header Bar */}
// //         <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8DFD1] bg-white/95 px-6 py-4 backdrop-blur-sm sm:px-8">
// //           <div className="flex items-center gap-3">
// //             <div className="flex items-center text-lg font-black tracking-tight text-[#2B2B2A] sm:text-xl">
// //               <span>ZER</span>
// //               <span className="mx-0.5 inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#731A15] text-white">
// //                 <Building2 className="h-3.5 w-3.5 text-[#9B7B34]" />
// //               </span>
// //               <span>BRIKS</span>
// //               <sup className="ml-0.5 text-[10px] font-bold">®</sup>
// //             </div>
// //             <span className="h-6 w-px bg-[#E8DFD1]" />
// //             <div className="text-[11px] leading-tight text-[#595957]">
// //               <p className="font-medium">A Brand of</p>
// //               <p className="font-semibold text-[#2B2B2A]">Nowaybroker</p>
// //             </div>
// //           </div>

// //           <div className="flex items-center gap-2 text-xs font-semibold text-[#2B2B2A]">
// //             <Users className="h-4 w-4 text-[#731A15]" />
// //             <span>Executive / Agent Portal</span>
// //           </div>
// //         </header>

// //         {/* Main Split Content */}
// //         <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 py-10 sm:px-8 lg:grid-cols-12 lg:py-14">
// //           {/* Left Hero Column */}
// //           <div className="lg:col-span-7">
// //             <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#595957]">
// //               ZEROBRIKS PORTAL
// //             </p>
// //             <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#1E1E1D] sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
// //               Executive / Agent Access
// //             </h1>
// //             <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#595957] sm:text-base">
// //               List properties, manage clients, track leads, and grow your business
// //               with ZeroBricks.
// //             </p>

// //             <div className="mt-5 h-1 w-10 rounded-full bg-[#9B7B34]" />

// //             {/* Feature Tiles */}
// //             <div className="mt-7 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
// //               <div className="flex flex-col items-center rounded-xl border border-[#E8DFD1]/80 bg-white/90 px-3 py-3.5 text-center shadow-2xs backdrop-blur-sm">
// //                 <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#731A15]/10 text-[#731A15]">
// //                   <Building2 className="h-5 w-5" />
// //                 </div>
// //                 <span className="mt-2 text-[11px] font-semibold leading-tight text-[#2B2B2A]">
// //                   List Properties
// //                 </span>
// //               </div>

// //               <div className="flex flex-col items-center rounded-xl border border-[#E8DFD1]/80 bg-white/90 px-3 py-3.5 text-center shadow-2xs backdrop-blur-sm">
// //                 <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#731A15]/10 text-[#731A15]">
// //                   <Users className="h-5 w-5" />
// //                 </div>
// //                 <span className="mt-2 text-[11px] font-semibold leading-tight text-[#2B2B2A]">
// //                   Manage Clients
// //                 </span>
// //               </div>

// //               <div className="flex flex-col items-center rounded-xl border border-[#E8DFD1]/80 bg-white/90 px-3 py-3.5 text-center shadow-2xs backdrop-blur-sm">
// //                 <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#731A15]/10 text-[#731A15]">
// //                   <Filter className="h-5 w-5" />
// //                 </div>
// //                 <span className="mt-2 text-[11px] font-semibold leading-tight text-[#2B2B2A]">
// //                   Track Leads
// //                 </span>
// //               </div>

// //               <div className="flex flex-col items-center rounded-xl border border-[#E8DFD1]/80 bg-white/90 px-3 py-3.5 text-center shadow-2xs backdrop-blur-sm">
// //                 <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#731A15]/10 text-[#731A15]">
// //                   <BarChart3 className="h-5 w-5" />
// //                 </div>
// //                 <span className="mt-2 text-[11px] font-semibold leading-tight text-[#2B2B2A]">
// //                   Performance Insights
// //                 </span>
// //               </div>
// //             </div>
// //           </div>

// //           {/* Right Sign-In Card */}
// //           <div className="lg:col-span-5">
// //             <div className="mx-auto w-full max-w-md rounded-2xl border border-[#E8DFD1] bg-white/95 p-6 shadow-md backdrop-blur-sm sm:p-8">
// //               <div>
// //                 <h2 className="text-2xl font-extrabold tracking-tight text-[#1E1E1D]">
// //                   Sign In
// //                 </h2>
// //                 <p className="mt-1 text-xs font-medium text-[#595957]">
// //                   Executive / Agent Portal
// //                 </p>
// //               </div>

// //               <form onSubmit={handleSubmit} className="mt-6 space-y-4 text-xs">
// //                 {errorMsg && (
// //                   <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-[#731A15]">
// //                     <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
// //                     <p className="font-semibold leading-relaxed">{errorMsg}</p>
// //                   </div>
// //                 )}

// //                 <div>
// //                   <label
// //                     htmlFor="portal-login-email"
// //                     className="inline-flex items-center gap-1.5 font-bold text-[#2B2B2A]"
// //                   >
// //                     <Mail className="h-3.5 w-3.5 text-[#731A15]" />
// //                     <span>Login Email</span>
// //                   </label>
// //                   <input
// //                     id="portal-login-email"
// //                     type="email"
// //                     autoComplete="email"
// //                     value={email}
// //                     onChange={(e) => setEmail(e.target.value)}
// //                     placeholder="Enter your official email"
// //                     className="mt-1.5 w-full rounded-xl border border-[#D9CFC1] bg-white px-3.5 py-2.5 text-xs font-medium text-[#2B2B2A] placeholder:text-[#8E8A82] outline-none transition focus:border-[#731A15]"
// //                   />
// //                 </div>

// //                 <div>
// //                   <label
// //                     htmlFor="portal-login-password"
// //                     className="inline-flex items-center gap-1.5 font-bold text-[#2B2B2A]"
// //                   >
// //                     <Lock className="h-3.5 w-3.5 text-[#731A15]" />
// //                     <span>Password</span>
// //                   </label>
// //                   <div className="relative mt-1.5">
// //                     <input
// //                       id="portal-login-password"
// //                       type={showPassword ? 'text' : 'password'}
// //                       autoComplete="current-password"
// //                       value={password}
// //                       onChange={(e) => setPassword(e.target.value)}
// //                       placeholder="Enter your password"
// //                       className="w-full rounded-xl border border-[#D9CFC1] bg-white py-2.5 pl-3.5 pr-10 text-xs font-medium text-[#2B2B2A] placeholder:text-[#8E8A82] outline-none transition focus:border-[#731A15]"
// //                     />
// //                     <button
// //                       type="button"
// //                       onClick={() => setShowPassword((prev) => !prev)}
// //                       aria-label={showPassword ? 'Hide password' : 'Show password'}
// //                       className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7A7267] hover:text-[#731A15]"
// //                     >
// //                       {showPassword ? (
// //                         <EyeOff className="h-4 w-4" />
// //                       ) : (
// //                         <Eye className="h-4 w-4" />
// //                       )}
// //                     </button>
// //                   </div>
// //                 </div>

// //                 {/* Demo Credential Box */}
// //                 <div className="flex items-center justify-between gap-2 rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] px-3.5 py-2.5">
// //                   <div className="min-w-0">
// //                     <p className="text-[10px] font-bold uppercase tracking-wider text-[#9B7B34]">
// //                       Test Login Credentials
// //                     </p>
// //                     <p className="truncate font-mono text-[11px] font-semibold text-[#2B2B2A]">
// //                       {PORTAL_DEMO_CREDENTIALS.email} /{' '}
// //                       {PORTAL_DEMO_CREDENTIALS.password}
// //                     </p>
// //                   </div>
// //                   <button
// //                     type="button"
// //                     onClick={handleFillDemo}
// //                     className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#9B7B34]/40 bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#731A15] transition hover:border-[#9B7B34]"
// //                   >
// //                     <KeyRound className="h-3.5 w-3.5 text-[#9B7B34]" />
// //                     <span>Fill</span>
// //                   </button>
// //                 </div>

// //                 <button
// //                   type="submit"
// //                   className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#731A15] px-5 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-[#5A0311]"
// //                 >
// //                   <LogIn className="h-4 w-4 text-[#9B7B34]" />
// //                   <span>Sign In to Dashboard</span>
// //                 </button>
// //               </form>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }


// import React, { useState } from 'react';
// import {
//   Building2,
//   Users,
//   Filter,
//   BarChart3,
//   Mail,
//   Lock,
//   Eye,
//   EyeOff,
//   LogIn,
//   KeyRound,
//   AlertCircle,
//   Sparkles,
// } from 'lucide-react';

// // Update these credentials or wire them to your auth/backend check as needed
// export const PORTAL_DEMO_CREDENTIALS = {
//   email: 'owner@zerobriks.in',
//   password: 'Password@123',
// };

// // Replace this with your local image path in /public (e.g. '/images/portal-bg.jpg')
// const LOGIN_BG_IMAGE =
//   'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80';

// const PORTAL_HIGHLIGHTS = [
//   { label: 'List Properties', icon: Building2 },
//   { label: 'Manage Clients', icon: Users },
//   { label: 'Track Leads', icon: Filter },
//   { label: 'Performance Insights', icon: BarChart3 },
// ];

// export default function PortalLoginGate({ onAuthenticated }) {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [errorMsg, setErrorMsg] = useState('');

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const trimmedEmail = email.trim().toLowerCase();

//     if (!trimmedEmail || !trimmedEmail.includes('@')) {
//       setErrorMsg('Please enter a valid email address.');
//       return;
//     }

//     if (!password.trim()) {
//       setErrorMsg('Please enter your password.');
//       return;
//     }

//     const validEmail = PORTAL_DEMO_CREDENTIALS.email.toLowerCase();
//     const validPassword = PORTAL_DEMO_CREDENTIALS.password;

//     if (trimmedEmail !== validEmail || password !== validPassword) {
//       setErrorMsg(
//         `Invalid credentials. Use ${PORTAL_DEMO_CREDENTIALS.email} and ${PORTAL_DEMO_CREDENTIALS.password} (or click Fill Demo Credentials).`
//       );
//       return;
//     }

//     setErrorMsg('');
//     try {
//       sessionStorage.setItem(
//         'zerobriks_portal_auth_v1',
//         JSON.stringify({ email: trimmedEmail, loggedInAt: Date.now() })
//       );
//     } catch {
//       // Ignore sessionStorage restrictions
//     }

//     onAuthenticated({ email: trimmedEmail });
//   };

//   const handleFillDemo = () => {
//     setEmail(PORTAL_DEMO_CREDENTIALS.email);
//     setPassword(PORTAL_DEMO_CREDENTIALS.password);
//     setErrorMsg('');
//   };

//   return (
//     <div
//       className="relative min-h-[78vh] w-full overflow-hidden rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2] bg-cover bg-center text-[#2B2B2A] shadow-md"
//       style={{ backgroundImage: `url('${LOGIN_BG_IMAGE}')` }}
//     >
//       {/* Crisp directional scrim so text pops while keeping the property photo vivid */}
//       <div
//         className="absolute inset-0"
//         style={{
//           background:
//             'linear-gradient(90deg, rgba(250,247,242,0.94) 0%, rgba(250,247,242,0.82) 48%, rgba(250,247,242,0.38) 100%)',
//         }}
//       />

//       <div className="relative z-10 flex min-h-[78vh] flex-col justify-between">
//         {/* Top Bar */}
//         <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8DFD1]/90 bg-[#FFFDF9]/90 px-6 py-3.5 backdrop-blur-md sm:px-8">
//           <div className="flex items-center gap-3">
//             <div className="flex items-center text-lg font-black tracking-tight text-[#2B2B2A] sm:text-xl">
//               <span>ZER</span>
//               <span className="mx-0.5 inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#731A15] text-white shadow-2xs">
//                 <Building2 className="h-3.5 w-3.5 text-[#9B7B34]" />
//               </span>
//               <span>BRIKS</span>
//               <sup className="ml-0.5 text-[10px] font-bold text-[#731A15]">®</sup>
//             </div>
//             <span className="h-5 w-px bg-[#D9CFC1]" />
//             <div className="text-[11px] leading-tight text-[#595957]">
//               <span className="font-medium">A Brand of </span>
//               <span className="font-bold text-[#2B2B2A]">Nowaybroker</span>
//             </div>
//           </div>

//           <div className="inline-flex items-center gap-2 rounded-full border border-[#E8DFD1] bg-[#FAF7F2] px-3 py-1 text-[11px] font-bold text-[#731A15]">
//             <Sparkles className="h-3.5 w-3.5 text-[#9B7B34]" />
//             <span>Executive / Agent Portal</span>
//           </div>
//         </header>

//         {/* Main Split Content */}
//         <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-6 py-10 sm:px-8 lg:grid-cols-12 lg:py-12">
//           {/* Left Hero Column */}
//           <div className="lg:col-span-7">
//             <div className="inline-flex items-center gap-2 rounded-md bg-[#731A15] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white">
//               <span className="h-1.5 w-1.5 rounded-full bg-[#9B7B34]" />
//               <span>ZEROBRIKS PORTAL</span>
//             </div>

//             <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#1E1E1D] sm:text-4xl lg:text-[44px] lg:leading-[1.1]">
//               Executive / Agent <span className="text-[#731A15]">Access</span>
//             </h1>

//             <p className="mt-3 max-w-lg text-sm font-medium leading-relaxed text-[#4A4845] sm:text-base">
//               List properties, manage clients, track leads, and grow your business
//               with ZeroBricks.
//             </p>

//             <div className="mt-5 flex items-center gap-2">
//               <span className="h-1 w-12 rounded-full bg-[#9B7B34]" />
//               <span className="h-1 w-3 rounded-full bg-[#731A15]" />
//             </div>

//             {/* Feature Tiles */}
//             <div className="mt-7 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
//               {PORTAL_HIGHLIGHTS.map(({ label, icon: Icon }) => (
//                 <div
//                   key={label}
//                   className="group flex flex-col items-center rounded-xl border border-[#E8DFD1] bg-[#FFFDF9]/95 px-3 py-3.5 text-center shadow-xs backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-[#9B7B34]"
//                 >
//                   <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#731A15] text-white transition group-hover:bg-[#5A0311]">
//                     <Icon className="h-5 w-5 text-[#FAF7F2]" />
//                   </div>
//                   <span className="mt-2.5 text-[11px] font-bold leading-tight text-[#2B2B2A]">
//                     {label}
//                   </span>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Right Sign-In Card */}
//           <div className="lg:col-span-5">
//             <div className="mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-[#E8DFD1] border-t-4 border-t-[#9B7B34] bg-[#FFFDF9]/95 p-6 shadow-xl backdrop-blur-md sm:p-8">
//               <div className="flex items-start justify-between gap-2">
//                 <div>
//                   <h2 className="text-2xl font-extrabold tracking-tight text-[#1E1E1D]">
//                     Sign In
//                   </h2>
//                   <p className="mt-1 text-xs font-medium text-[#595957]">
//                     Executive / Agent Portal
//                   </p>
//                 </div>
//                 <span className="rounded-md bg-[#FAF7F2] px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#9B7B34] ring-1 ring-[#E8DFD1]">
//                   5-Step Suite
//                 </span>
//               </div>

//               <form onSubmit={handleSubmit} className="mt-6 space-y-4 text-xs">
//                 {errorMsg && (
//                   <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-[#731A15]">
//                     <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
//                     <p className="font-semibold leading-relaxed">{errorMsg}</p>
//                   </div>
//                 )}

//                 <div>
//                   <label
//                     htmlFor="portal-login-email"
//                     className="inline-flex items-center gap-1.5 font-bold text-[#2B2B2A]"
//                   >
//                     <Mail className="h-3.5 w-3.5 text-[#731A15]" />
//                     <span>Login Email</span>
//                   </label>
//                   <input
//                     id="portal-login-email"
//                     type="email"
//                     autoComplete="email"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     placeholder="Enter your official email"
//                     className="mt-1.5 w-full rounded-xl border border-[#D9CFC1] bg-white px-3.5 py-2.5 text-xs font-medium text-[#2B2B2A] placeholder:text-[#8E8A82] outline-none transition focus:border-[#731A15] focus:ring-2 focus:ring-[#731A15]/10"
//                   />
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="portal-login-password"
//                     className="inline-flex items-center gap-1.5 font-bold text-[#2B2B2A]"
//                   >
//                     <Lock className="h-3.5 w-3.5 text-[#731A15]" />
//                     <span>Password</span>
//                   </label>
//                   <div className="relative mt-1.5">
//                     <input
//                       id="portal-login-password"
//                       type={showPassword ? 'text' : 'password'}
//                       autoComplete="current-password"
//                       value={password}
//                       onChange={(e) => setPassword(e.target.value)}
//                       placeholder="Enter your password"
//                       className="w-full rounded-xl border border-[#D9CFC1] bg-white py-2.5 pl-3.5 pr-10 text-xs font-medium text-[#2B2B2A] placeholder:text-[#8E8A82] outline-none transition focus:border-[#731A15] focus:ring-2 focus:ring-[#731A15]/10"
//                     />
//                     <button
//                       type="button"
//                       onClick={() => setShowPassword((prev) => !prev)}
//                       aria-label={showPassword ? 'Hide password' : 'Show password'}
//                       className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7A7267] transition hover:text-[#731A15]"
//                     >
//                       {showPassword ? (
//                         <EyeOff className="h-4 w-4" />
//                       ) : (
//                         <Eye className="h-4 w-4" />
//                       )}
//                     </button>
//                   </div>
//                 </div>

//                 {/* Demo Credential Box */}
//                 <div className="flex items-center justify-between gap-2 rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] px-3.5 py-2.5">
//                   <div className="min-w-0">
//                     <p className="text-[10px] font-bold uppercase tracking-wider text-[#9B7B34]">
//                       Test Login Credentials
//                     </p>
//                     <p className="truncate font-mono text-[11px] font-semibold text-[#2B2B2A]">
//                       {PORTAL_DEMO_CREDENTIALS.email} /{' '}
//                       {PORTAL_DEMO_CREDENTIALS.password}
//                     </p>
//                   </div>
//                   <button
//                     type="button"
//                     onClick={handleFillDemo}
//                     className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#9B7B34]/50 bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#731A15] shadow-2xs transition hover:border-[#9B7B34] hover:bg-[#FAF7F2]"
//                   >
//                     <KeyRound className="h-3.5 w-3.5 text-[#9B7B34]" />
//                     <span>Fill</span>
//                   </button>
//                 </div>

//                 <button
//                   type="submit"
//                   className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#731A15] px-5 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-[#5A0311] active:scale-[0.99]"
//                 >
//                   <LogIn className="h-4 w-4 text-[#9B7B34]" />
//                   <span>Sign In to Dashboard</span>
//                 </button>
//               </form>
//             </div>
//           </div>
//         </div>

//         {/* Subtle Bottom Caption */}
//         <div className="hidden px-8 pb-4 text-[11px] font-medium text-[#595957] sm:block">
//           Verified Owner &amp; Agent Listing Workspace · ZeroBricks
//         </div>
//       </div>
//     </div>
//   );
// }





// import React, { useState } from 'react';
// import {
//   Building2,
//   Users,
//   Filter,
//   BarChart3,
//   Mail,
//   Lock,
//   Eye,
//   EyeOff,
//   LogIn,
//   KeyRound,
//   AlertCircle,
//   Sparkles,
// } from 'lucide-react';
// import { authenticateEmployee } from '../../services/authService';

// // Update these credentials or wire them to your auth/backend check as needed
// export const PORTAL_DEMO_CREDENTIALS = {
//   email: 'owner@zerobriks.in',
//   password: 'Password@123',
// };

// // Replace this with your local image path in /public (e.g. '/images/portal-bg.jpg')
// const LOGIN_BG_IMAGE =
//   'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80';

// const PORTAL_HIGHLIGHTS = [
//   { label: 'List Properties', icon: Building2 },
//   { label: 'Manage Clients', icon: Users },
//   { label: 'Track Leads', icon: Filter },
//   { label: 'Performance Insights', icon: BarChart3 },
// ];

// export default function PortalLoginGate({ onAuthenticated }) {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [errorMsg, setErrorMsg] = useState('');

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const trimmedEmail = email.trim().toLowerCase();

//     if (!trimmedEmail || !trimmedEmail.includes('@')) {
//       setErrorMsg('Please enter a valid email address.');
//       return;
//     }

//     if (!password.trim()) {
//       setErrorMsg('Please enter your password.');
//       return;
//     }

//     const validEmail = PORTAL_DEMO_CREDENTIALS.email.toLowerCase();
//     const validPassword = PORTAL_DEMO_CREDENTIALS.password;

//     // 1. Check demo credentials
//     if (trimmedEmail === validEmail && password === validPassword) {
//       setErrorMsg('');
//       const demoSession = { email: trimmedEmail, loggedInAt: Date.now() };
//       try {
//         sessionStorage.setItem(
//           'zerobriks_portal_auth_v1',
//           JSON.stringify(demoSession)
//         );
//       } catch {
//         // Ignore sessionStorage restrictions
//       }
//       onAuthenticated(demoSession);
//       return;
//     }

//     // 2. Check employees created by Super Admin
//     const empResult = authenticateEmployee(trimmedEmail, password);
//     if (empResult.success) {
//       setErrorMsg('');
//       try {
//         sessionStorage.setItem(
//           'zerobriks_portal_auth_v1',
//           JSON.stringify(empResult.session)
//         );
//       } catch {
//         // Ignore sessionStorage restrictions
//       }
//       onAuthenticated(empResult.session);
//       return;
//     }

//     setErrorMsg(
//       empResult.error ||
//         `Invalid credentials. Use ${PORTAL_DEMO_CREDENTIALS.email} and ${PORTAL_DEMO_CREDENTIALS.password} (or click Fill Demo Credentials).`
//     );
//   };

//   const handleFillDemo = () => {
//     setEmail(PORTAL_DEMO_CREDENTIALS.email);
//     setPassword(PORTAL_DEMO_CREDENTIALS.password);
//     setErrorMsg('');
//   };

//   return (
//     <div
//       className="relative min-h-[78vh] w-full overflow-hidden rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2] bg-cover bg-center text-[#2B2B2A] shadow-md"
//       style={{ backgroundImage: `url('${LOGIN_BG_IMAGE}')` }}
//     >
//       {/* Crisp directional scrim so text pops while keeping the property photo vivid */}
//       <div
//         className="absolute inset-0"
//         style={{
//           background:
//             'linear-gradient(90deg, rgba(250,247,242,0.94) 0%, rgba(250,247,242,0.82) 48%, rgba(250,247,242,0.38) 100%)',
//         }}
//       />

//       <div className="relative z-10 flex min-h-[78vh] flex-col justify-between">
//         {/* Top Bar */}
//         <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8DFD1]/90 bg-[#FFFDF9]/90 px-6 py-3.5 backdrop-blur-md sm:px-8">
//           <div className="flex items-center gap-3">
//             <div className="flex items-center text-lg font-black tracking-tight text-[#2B2B2A] sm:text-xl">
//               <span>ZER</span>
//               <span className="mx-0.5 inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#731A15] text-white shadow-2xs">
//                 <Building2 className="h-3.5 w-3.5 text-[#9B7B34]" />
//               </span>
//               <span>BRIKS</span>
//               <sup className="ml-0.5 text-[10px] font-bold text-[#731A15]">®</sup>
//             </div>
//             <span className="h-5 w-px bg-[#D9CFC1]" />
//             <div className="text-[11px] leading-tight text-[#595957]">
//               <span className="font-medium">A Brand of </span>
//               <span className="font-bold text-[#2B2B2A]">Nowaybroker</span>
//             </div>
//           </div>

//           <div className="inline-flex items-center gap-2 rounded-full border border-[#E8DFD1] bg-[#FAF7F2] px-3 py-1 text-[11px] font-bold text-[#731A15]">
//             <Sparkles className="h-3.5 w-3.5 text-[#9B7B34]" />
//             <span>Executive / Agent Portal</span>
//           </div>
//         </header>

//         {/* Main Split Content */}
//         <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-6 py-10 sm:px-8 lg:grid-cols-12 lg:py-12">
//           {/* Left Hero Column */}
//           <div className="lg:col-span-7">
//             <div className="inline-flex items-center gap-2 rounded-md bg-[#731A15] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white">
//               <span className="h-1.5 w-1.5 rounded-full bg-[#9B7B34]" />
//               <span>ZEROBRIKS PORTAL</span>
//             </div>

//             <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#1E1E1D] sm:text-4xl lg:text-[44px] lg:leading-[1.1]">
//               Executive / Agent <span className="text-[#731A15]">Access</span>
//             </h1>

//             <p className="mt-3 max-w-lg text-sm font-medium leading-relaxed text-[#4A4845] sm:text-base">
//               List properties, manage clients, track leads, and grow your business
//               with ZeroBricks.
//             </p>

//             <div className="mt-5 flex items-center gap-2">
//               <span className="h-1 w-12 rounded-full bg-[#9B7B34]" />
//               <span className="h-1 w-3 rounded-full bg-[#731A15]" />
//             </div>

//             {/* Feature Tiles */}
//             <div className="mt-7 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
//               {PORTAL_HIGHLIGHTS.map(({ label, icon: Icon }) => (
//                 <div
//                   key={label}
//                   className="group flex flex-col items-center rounded-xl border border-[#E8DFD1] bg-[#FFFDF9]/95 px-3 py-3.5 text-center shadow-xs backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-[#9B7B34]"
//                 >
//                   <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#731A15] text-white transition group-hover:bg-[#5A0311]">
//                     <Icon className="h-5 w-5 text-[#FAF7F2]" />
//                   </div>
//                   <span className="mt-2.5 text-[11px] font-bold leading-tight text-[#2B2B2A]">
//                     {label}
//                   </span>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Right Sign-In Card */}
//           <div className="lg:col-span-5">
//             <div className="mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-[#E8DFD1] border-t-4 border-t-[#9B7B34] bg-[#FFFDF9]/95 p-6 shadow-xl backdrop-blur-md sm:p-8">
//               <div className="flex items-start justify-between gap-2">
//                 <div>
//                   <h2 className="text-2xl font-extrabold tracking-tight text-[#1E1E1D]">
//                     Sign In
//                   </h2>
//                   <p className="mt-1 text-xs font-medium text-[#595957]">
//                     Executive / Agent Portal
//                   </p>
//                 </div>
//                 <span className="rounded-md bg-[#FAF7F2] px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#9B7B34] ring-1 ring-[#E8DFD1]">
//                   5-Step Suite
//                 </span>
//               </div>

//               <form onSubmit={handleSubmit} className="mt-6 space-y-4 text-xs">
//                 {errorMsg && (
//                   <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-[#731A15]">
//                     <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
//                     <p className="font-semibold leading-relaxed">{errorMsg}</p>
//                   </div>
//                 )}

//                 <div>
//                   <label
//                     htmlFor="portal-login-email"
//                     className="inline-flex items-center gap-1.5 font-bold text-[#2B2B2A]"
//                   >
//                     <Mail className="h-3.5 w-3.5 text-[#731A15]" />
//                     <span>Login Email</span>
//                   </label>
//                   <input
//                     id="portal-login-email"
//                     type="email"
//                     autoComplete="email"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     placeholder="Enter your official email"
//                     className="mt-1.5 w-full rounded-xl border border-[#D9CFC1] bg-white px-3.5 py-2.5 text-xs font-medium text-[#2B2B2A] placeholder:text-[#8E8A82] outline-none transition focus:border-[#731A15] focus:ring-2 focus:ring-[#731A15]/10"
//                   />
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="portal-login-password"
//                     className="inline-flex items-center gap-1.5 font-bold text-[#2B2B2A]"
//                   >
//                     <Lock className="h-3.5 w-3.5 text-[#731A15]" />
//                     <span>Password</span>
//                   </label>
//                   <div className="relative mt-1.5">
//                     <input
//                       id="portal-login-password"
//                       type={showPassword ? 'text' : 'password'}
//                       autoComplete="current-password"
//                       value={password}
//                       onChange={(e) => setPassword(e.target.value)}
//                       placeholder="Enter your password"
//                       className="w-full rounded-xl border border-[#D9CFC1] bg-white py-2.5 pl-3.5 pr-10 text-xs font-medium text-[#2B2B2A] placeholder:text-[#8E8A82] outline-none transition focus:border-[#731A15] focus:ring-2 focus:ring-[#731A15]/10"
//                     />
//                     <button
//                       type="button"
//                       onClick={() => setShowPassword((prev) => !prev)}
//                       aria-label={showPassword ? 'Hide password' : 'Show password'}
//                       className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7A7267] transition hover:text-[#731A15]"
//                     >
//                       {showPassword ? (
//                         <EyeOff className="h-4 w-4" />
//                       ) : (
//                         <Eye className="h-4 w-4" />
//                       )}
//                     </button>
//                   </div>
//                 </div>

//                 {/* Demo Credential Box */}
//                 <div className="flex items-center justify-between gap-2 rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] px-3.5 py-2.5">
//                   <div className="min-w-0">
//                     <p className="text-[10px] font-bold uppercase tracking-wider text-[#9B7B34]">
//                       Test Login Credentials
//                     </p>
//                     <p className="truncate font-mono text-[11px] font-semibold text-[#2B2B2A]">
//                       {PORTAL_DEMO_CREDENTIALS.email} /{' '}
//                       {PORTAL_DEMO_CREDENTIALS.password}
//                     </p>
//                   </div>
//                   <button
//                     type="button"
//                     onClick={handleFillDemo}
//                     className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#9B7B34]/50 bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#731A15] shadow-2xs transition hover:border-[#9B7B34] hover:bg-[#FAF7F2]"
//                   >
//                     <KeyRound className="h-3.5 w-3.5 text-[#9B7B34]" />
//                     <span>Fill</span>
//                   </button>
//                 </div>

//                 <button
//                   type="submit"
//                   className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#731A15] px-5 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-[#5A0311] active:scale-[0.99]"
//                 >
//                   <LogIn className="h-4 w-4 text-[#9B7B34]" />
//                   <span>Sign In to Dashboard</span>
//                 </button>
//               </form>
//             </div>
//           </div>
//         </div>

//         {/* Subtle Bottom Caption */}
//         <div className="hidden px-8 pb-4 text-[11px] font-medium text-[#595957] sm:block">
//           Verified Owner &amp; Agent Listing Workspace · ZeroBricks
//         </div>
//       </div>
//     </div>
//   );
// }



import React, { useState } from 'react';
import {
  Building2,
  Users,
  Filter,
  BarChart3,
  Mail,
  Lock,
  Eye,
  EyeOff,
  LogIn,
  KeyRound,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { STORAGE_KEY_PORTAL_SESSION } from '../../constants/storageKeys';
import { authenticateEmployee } from '../../services/authService';

// Update these credentials or wire them to your auth/backend check as needed
export const PORTAL_DEMO_CREDENTIALS = {
  email: 'owner@zerobriks.in',
  password: 'Password@123',
};

// Replace this with your local image path in /public (e.g. '/images/portal-bg.jpg')
const LOGIN_BG_IMAGE =
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80';

const PORTAL_HIGHLIGHTS = [
  { label: 'List Properties', icon: Building2 },
  { label: 'Manage Clients', icon: Users },
  { label: 'Track Leads', icon: Filter },
  { label: 'Performance Insights', icon: BarChart3 },
];

const persistPortalSession = (session) => {
  try {
    sessionStorage.setItem(STORAGE_KEY_PORTAL_SESSION, JSON.stringify(session));
  } catch {
    // Ignore sessionStorage restrictions
  }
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

    // 1. Check demo credentials
    if (trimmedEmail === validEmail && password === validPassword) {
      setErrorMsg('');
      const demoSession = {
        id: 'DEMO-OWNER',
        name: 'Portal Owner',
        email: trimmedEmail,
        role: 'Executive',
        loggedInAt: Date.now(),
      };
      persistPortalSession(demoSession);
      onAuthenticated(demoSession);
      return;
    }

    // 2. Check employees created by Super Admin
    const empResult = authenticateEmployee(trimmedEmail, password);
    if (empResult.success) {
      setErrorMsg('');
      const normalizedSession = {
        ...empResult.session,
        email: (empResult.session?.email || trimmedEmail).trim().toLowerCase(),
        loggedInAt: Date.now(),
      };
      persistPortalSession(normalizedSession);
      onAuthenticated(normalizedSession);
      return;
    }

    setErrorMsg(
      empResult.error ||
        `Invalid credentials. Use ${PORTAL_DEMO_CREDENTIALS.email} and ${PORTAL_DEMO_CREDENTIALS.password} (or click Fill Demo Credentials).`
    );
  };

  const handleFillDemo = () => {
    setEmail(PORTAL_DEMO_CREDENTIALS.email);
    setPassword(PORTAL_DEMO_CREDENTIALS.password);
    setErrorMsg('');
  };

  return (
    <div
      className="relative min-h-[78vh] w-full overflow-hidden rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2] bg-cover bg-center text-[#2B2B2A] shadow-md"
      style={{ backgroundImage: `url('${LOGIN_BG_IMAGE}')` }}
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
            <Sparkles className="h-3.5 w-3.5 text-[#9B7B34]" />
            <span>Executive / Agent Portal</span>
          </div>
        </header>

        {/* Main Split Content */}
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-6 py-10 sm:px-8 lg:grid-cols-12 lg:py-12">
          {/* Left Hero Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-md bg-[#731A15] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-[#9B7B34]" />
              <span>ZEROBRIKS PORTAL</span>
            </div>

            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#1E1E1D] sm:text-4xl lg:text-[44px] lg:leading-[1.1]">
              Executive / Agent <span className="text-[#731A15]">Access</span>
            </h1>

            <p className="mt-3 max-w-lg text-sm font-medium leading-relaxed text-[#4A4845] sm:text-base">
              List properties, manage clients, track leads, and grow your business
              with ZeroBricks.
            </p>

            <div className="mt-5 flex items-center gap-2">
              <span className="h-1 w-12 rounded-full bg-[#9B7B34]" />
              <span className="h-1 w-3 rounded-full bg-[#731A15]" />
            </div>

            {/* Feature Tiles */}
            <div className="mt-7 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
              {PORTAL_HIGHLIGHTS.map(({ label, icon: Icon }) => (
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
          </div>

          {/* Right Sign-In Card */}
          <div className="lg:col-span-5">
            <div className="mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-[#E8DFD1] border-t-4 border-t-[#9B7B34] bg-[#FFFDF9]/95 p-6 shadow-xl backdrop-blur-md sm:p-8">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-2xl font-extrabold tracking-tight text-[#1E1E1D]">
                    Sign In
                  </h2>
                  <p className="mt-1 text-xs font-medium text-[#595957]">
                    Executive / Agent Portal
                  </p>
                </div>
                <span className="rounded-md bg-[#FAF7F2] px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#9B7B34] ring-1 ring-[#E8DFD1]">
                  5-Step Suite
                </span>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4 text-xs">
                {errorMsg && (
                  <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-[#731A15]">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <p className="font-semibold leading-relaxed">{errorMsg}</p>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="portal-login-email"
                    className="inline-flex items-center gap-1.5 font-bold text-[#2B2B2A]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#731A15]" />
                    <span>Login Email</span>
                  </label>
                  <input
                    id="portal-login-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your official email"
                    className="mt-1.5 w-full rounded-xl border border-[#D9CFC1] bg-white px-3.5 py-2.5 text-xs font-medium text-[#2B2B2A] placeholder:text-[#8E8A82] outline-none transition focus:border-[#731A15] focus:ring-2 focus:ring-[#731A15]/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="portal-login-password"
                    className="inline-flex items-center gap-1.5 font-bold text-[#2B2B2A]"
                  >
                    <Lock className="h-3.5 w-3.5 text-[#731A15]" />
                    <span>Password</span>
                  </label>
                  <div className="relative mt-1.5">
                    <input
                      id="portal-login-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full rounded-xl border border-[#D9CFC1] bg-white py-2.5 pl-3.5 pr-10 text-xs font-medium text-[#2B2B2A] placeholder:text-[#8E8A82] outline-none transition focus:border-[#731A15] focus:ring-2 focus:ring-[#731A15]/10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7A7267] transition hover:text-[#731A15]"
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
                      {PORTAL_DEMO_CREDENTIALS.email} /{' '}
                      {PORTAL_DEMO_CREDENTIALS.password}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleFillDemo}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#9B7B34]/50 bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#731A15] shadow-2xs transition hover:border-[#9B7B34] hover:bg-[#FAF7F2]"
                  >
                    <KeyRound className="h-3.5 w-3.5 text-[#9B7B34]" />
                    <span>Fill</span>
                  </button>
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#731A15] px-5 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-[#5A0311] active:scale-[0.99]"
                >
                  <LogIn className="h-4 w-4 text-[#9B7B34]" />
                  <span>Sign In to Dashboard</span>
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Subtle Bottom Caption */}
        <div className="hidden px-8 pb-4 text-[11px] font-medium text-[#595957] sm:block">
          Verified Owner &amp; Agent Listing Workspace · ZeroBricks
        </div>
      </div>
    </div>
  );
}