// import React from 'react';
// import {
//   Building2,
//   Maximize2,
//   IndianRupee,
//   Sparkles,
//   Image as ImageIcon,
//   Check,
// } from 'lucide-react';

// const DASHBOARD_STEPS = [
//   {
//     number: 1,
//     title: 'Property Details & Location',
//     subtitle: 'Type, society & floor info',
//     icon: Building2,
//   },
//   {
//     number: 2,
//     title: 'Property Specs & Layout',
//     subtitle: 'Area, BHK & configuration',
//     icon: Maximize2,
//   },
//   {
//     number: 3,
//     title: 'Pricing & Loan',
//     subtitle: 'Expected price & EMI details',
//     icon: IndianRupee,
//   },
//   {
//     number: 4,
//     title: 'Amenities & Insights',
//     subtitle: 'Features & WFH readiness',
//     icon: Sparkles,
//   },
//   {
//     number: 5,
//     title: 'Media & Publish',
//     subtitle: 'Photos, video & verification',
//     icon: ImageIcon,
//   },
// ];

// export default function PortalSidebar({
//   currentStep = 1,
//   onStepChange,
//   completedSteps = [],
//   readiness = 0,
// }) {
//   return (
//     <aside className="w-full lg:w-[320px] shrink-0">
//       <div className="sticky top-6 overflow-hidden rounded-2xl border border-[#E6DFD3] bg-white shadow-sm">
//         {/* Solid Maroon Header */}
//         <div className="bg-[#731A15] p-6 text-white">
//           <div className="inline-flex items-center gap-1.5 rounded-md bg-white/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#FAF7F2]">
//             <Building2 className="h-3.5 w-3.5 text-[#9B7B34]" />
//             <span>ZEROBRIKS</span>
//           </div>
//           <h2 className="mt-3 text-xl font-bold tracking-tight text-white">
//             Listing Dashboard
//           </h2>
//           <p className="mt-1 text-xs text-white/80">
//             Complete all 5 steps to publish your property.
//           </p>

//           {/* Readiness Progress Bar inside Header */}
//           <div className="mt-5 rounded-xl bg-black/20 p-3">
//             <div className="flex items-center justify-between text-xs">
//               <span className="font-medium text-white/85">Listing Readiness</span>
//               <span className="font-bold text-white">{readiness}%</span>
//             </div>
//             <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
//               <div
//                 className="h-full rounded-full bg-[#9B7B34] transition-all duration-300"
//                 style={{ width: `${Math.min(100, Math.max(0, readiness))}%` }}
//               />
//             </div>
//           </div>
//         </div>

//         {/* 5-Step Vertical Navigation List */}
//         <div className="space-y-2.5 bg-[#FAF7F2]/60 p-4">
//           {DASHBOARD_STEPS.map((step) => {
//             const Icon = step.icon;
//             const isActive = currentStep === step.number;
//             const isCompleted =
//               completedSteps.includes(step.number) || step.number < currentStep;

//             return (
//               <button
//                 key={step.number}
//                 type="button"
//                 onClick={() => onStepChange && onStepChange(step.number)}
//                 className={`group flex w-full items-center gap-3.5 rounded-xl border p-3.5 text-left transition-all ${
//                   isActive
//                     ? 'border-[#731A15] bg-[#731A15] text-white shadow-sm'
//                     : isCompleted
//                     ? 'border-[#9B7B34]/40 bg-white text-[#2B2520] hover:border-[#9B7B34]'
//                     : 'border-[#E6DFD3] bg-white text-[#2B2520] hover:border-[#731A15]/40'
//                 }`}
//               >
//                 {/* Step Number / Status Icon Badge */}
//                 <div
//                   className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border text-xs font-bold transition-colors ${
//                     isActive
//                       ? 'border-white/20 bg-white/15 text-white'
//                       : isCompleted
//                       ? 'border-[#9B7B34]/30 bg-[#FAF7F2] text-[#9B7B34]'
//                       : 'border-[#E6DFD3] bg-[#FAF7F2] text-[#731A15]'
//                   }`}
//                 >
//                   {isCompleted && !isActive ? (
//                     <Check className="h-4 w-4 stroke-[2.5]" />
//                   ) : (
//                     <Icon className="h-4 w-4" />
//                   )}
//                 </div>

//                 {/* Step Title & Subtitle */}
//                 <div className="min-w-0 flex-1">
//                   <div className="flex items-center justify-between gap-2">
//                     <span
//                       className={`text-[10px] font-bold uppercase tracking-wider ${
//                         isActive
//                           ? 'text-white/75'
//                           : isCompleted
//                           ? 'text-[#9B7B34]'
//                           : 'text-[#8C8275]'
//                       }`}
//                     >
//                       Step {step.number}
//                     </span>
//                     {isCompleted && !isActive && (
//                       <span className="rounded bg-[#FAF7F2] px-1.5 py-0.5 text-[10px] font-semibold text-[#9B7B34]">
//                         Done
//                       </span>
//                     )}
//                   </div>
//                   <p
//                     className={`truncate text-sm font-bold ${
//                       isActive ? 'text-white' : 'text-[#2B2520]'
//                     }`}
//                   >
//                     {step.title}
//                   </p>
//                   <p
//                     className={`truncate text-[11px] ${
//                       isActive ? 'text-white/80' : 'text-[#7A7267]'
//                     }`}
//                   >
//                     {step.subtitle}
//                   </p>
//                 </div>
//               </button>
//             );
//           })}
//         </div>
//       </div>
//     </aside>
//   );
// }



import React from 'react';
import {
  Building2,
  Maximize2,
  IndianRupee,
  Sparkles,
  Image as ImageIcon,
  Check,
} from 'lucide-react';

const DASHBOARD_STEPS = [
  {
    number: 1,
    title: 'Property Details & Location',
    subtitle: 'Type, society & floor info',
    icon: Building2,
  },
  {
    number: 2,
    title: 'Property Specs & Layout',
    subtitle: 'Area, BHK & configuration',
    icon: Maximize2,
  },
  {
    number: 3,
    title: 'Pricing & Loan',
    subtitle: 'Expected price & EMI details',
    icon: IndianRupee,
  },
  {
    number: 4,
    title: 'Amenities & Insights',
    subtitle: 'Features & WFH readiness',
    icon: Sparkles,
  },
  {
    number: 5,
    title: 'Media & Publish',
    subtitle: 'Photos, video & verification',
    icon: ImageIcon,
  },
];

export default function PortalSidebar({
  currentStep = 1,
  onStepChange,
  completedSteps = [],
  readiness = 0,
}) {
  const safeReadiness = Math.min(
    100,
    Math.max(0, Number(readiness) || 0)
  );

  return (
    // Hidden on mobile and tablet; visible on desktop
    <aside className="hidden lg:block lg:w-[320px] lg:shrink-0">
      <div className="sticky top-6 overflow-hidden rounded-2xl border border-[#E6DFD3] bg-white shadow-sm">

        {/* Maroon Header */}
        <div className="bg-[#731A15] p-6 text-white">

          <div className="inline-flex items-center gap-1.5 rounded-md bg-white/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#FAF7F2]">
            <Building2 className="h-3.5 w-3.5 text-[#9B7B34]" />
            <span>ZEROBRIKS</span>
          </div>

          <h2 className="mt-3 text-xl font-bold tracking-tight text-white">
            Listing Dashboard
          </h2>

          <p className="mt-1 text-xs text-white/80">
            Complete all 5 steps to publish your property.
          </p>

          {/* Listing Readiness */}
          <div className="mt-5 rounded-xl bg-black/20 p-3">

            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-white/85">
                Listing Readiness
              </span>

              <span className="font-bold text-white">
                {safeReadiness}%
              </span>
            </div>

            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-[#9B7B34] transition-all duration-300"
                style={{ width: `${safeReadiness}%` }}
              />
            </div>

          </div>
        </div>

        {/* Five-Step Navigation */}
        <div className="space-y-2.5 bg-[#FAF7F2]/60 p-4">

          {DASHBOARD_STEPS.map((step) => {
            const Icon = step.icon;

            const isActive = currentStep === step.number;

            const isCompleted =
              completedSteps.includes(step.number) ||
              step.number < currentStep;

            return (
              <button
                key={step.number}
                type="button"
                onClick={() =>
                  onStepChange?.(step.number)
                }
                aria-current={isActive ? 'step' : undefined}
                className={`group flex w-full items-center gap-3.5 rounded-xl border p-3.5 text-left transition-all ${
                  isActive
                    ? 'border-[#731A15] bg-[#731A15] text-white shadow-sm'
                    : isCompleted
                    ? 'border-[#9B7B34]/40 bg-white text-[#2B2520] hover:border-[#9B7B34]'
                    : 'border-[#E6DFD3] bg-white text-[#2B2520] hover:border-[#731A15]/40'
                }`}
              >

                {/* Step Icon */}
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border text-xs font-bold transition-colors ${
                    isActive
                      ? 'border-white/20 bg-white/15 text-white'
                      : isCompleted
                      ? 'border-[#9B7B34]/30 bg-[#FAF7F2] text-[#9B7B34]'
                      : 'border-[#E6DFD3] bg-[#FAF7F2] text-[#731A15]'
                  }`}
                >
                  {isCompleted && !isActive ? (
                    <Check className="h-4 w-4 stroke-[2.5]" />
                  ) : (
                    <Icon className="h-4 w-4" />
                  )}
                </div>

                {/* Step Information */}
                <div className="min-w-0 flex-1">

                  <div className="flex items-center justify-between gap-2">

                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider ${
                        isActive
                          ? 'text-white/75'
                          : isCompleted
                          ? 'text-[#9B7B34]'
                          : 'text-[#8C8275]'
                      }`}
                    >
                      Step {step.number}
                    </span>

                    {isCompleted && !isActive && (
                      <span className="rounded bg-[#FAF7F2] px-1.5 py-0.5 text-[10px] font-semibold text-[#9B7B34]">
                        Done
                      </span>
                    )}

                  </div>

                  <p
                    className={`truncate text-sm font-bold ${
                      isActive
                        ? 'text-white'
                        : 'text-[#2B2520]'
                    }`}
                  >
                    {step.title}
                  </p>

                  <p
                    className={`truncate text-[11px] ${
                      isActive
                        ? 'text-white/80'
                        : 'text-[#7A7267]'
                    }`}
                  >
                    {step.subtitle}
                  </p>

                </div>
              </button>
            );
          })}

        </div>
      </div>
    </aside>
  );
}
