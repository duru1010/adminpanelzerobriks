import React from 'react';
import { Check } from 'lucide-react';
import { STEPS } from '../../constants/portalOptions';

export default function StepProgressBar({
  currentStep,
  onSelectStep,
  completionPercent,
}) {
  return (
    <div className="mb-6 rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] p-4 shadow-sm sm:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#A57F38]">
            Step {currentStep} of {STEPS.length}
          </span>
          <h2 className="text-base font-extrabold text-[#760517] sm:text-lg">
            {STEPS[currentStep - 1].title}
          </h2>
          <p className="text-xs text-[#595957]">{STEPS[currentStep - 1].subtitle}</p>
        </div>

        <div className="rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] px-3.5 py-2 text-right">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#595957]">
            Listing Readiness
          </p>
          <p className="text-sm font-extrabold text-[#760517]">{completionPercent}% Complete</p>
        </div>
      </div>

      {/* Step Pills */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
        {STEPS.map((step) => {
          const Icon = step.icon;
          const isActive = currentStep === step.id;
          const isDone = currentStep > step.id;

          return (
            <button
              key={step.id}
              type="button"
              onClick={() => onSelectStep(step.id)}
              className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left transition ${
                isActive
                  ? 'border-[#760517] bg-[#760517] text-white shadow-sm'
                  : isDone
                  ? 'border-[#A57F38]/50 bg-[#A57F38]/10 text-[#760517]'
                  : 'border-[#E8DFD1] bg-white text-[#595957] hover:border-[#A57F38]'
              }`}
            >
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold ${
                  isActive
                    ? 'bg-white/20 text-white'
                    : isDone
                    ? 'bg-[#A57F38] text-white'
                    : 'bg-[#FAF7F2] text-[#595957]'
                }`}
              >
                {isDone ? <Check className="h-3.5 w-3.5" /> : <Icon className="h-3.5 w-3.5" />}
              </span>
              <div className="min-w-0">
                <p className="truncate text-[11px] font-bold">
                  {step.id}. {step.title.split('&')[0].trim()}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
