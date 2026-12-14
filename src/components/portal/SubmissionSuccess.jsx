import React from 'react';
import { CheckCircle2, RotateCcw, Download } from 'lucide-react';

export default function SubmissionSuccess({
  lastSubmittedId,
  formData,
  resolvedConfiguration,
  onResetForm,
}) {
  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify({ id: lastSubmittedId, ...formData }, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${lastSubmittedId || 'zerobriks_listing'}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] p-8 text-center shadow-sm">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
        <CheckCircle2 className="h-9 w-9" />
      </div>

      <span className="mt-4 inline-block rounded-full bg-[#A57F38]/15 px-3 py-1 text-xs font-bold text-[#A57F38]">
        Reference ID: {lastSubmittedId}
      </span>

      <h2 className="mt-3 text-2xl font-extrabold text-[#760517]">
        Property Listing Submitted Successfully!
      </h2>
      <p className="mt-2 text-sm text-[#595957]">
        Thank you! Your listing for{' '}
        <span className="font-bold text-[#2B2B2A]">
          {resolvedConfiguration} • {formData.projectName}
        </span>{' '}
        in{' '}
        <span className="font-bold text-[#2B2B2A]">
          {formData.locality}, {formData.city}
        </span>{' '}
        has been received by our verification team and will go live after review.
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onResetForm}
          className="inline-flex items-center gap-2 rounded-xl bg-[#760517] px-5 py-3 text-xs font-bold text-white shadow-sm hover:bg-[#5A0311]"
        >
          <RotateCcw className="h-4 w-4" />
          <span>List Another Property</span>
        </button>

       
      </div>
    </div>
  );
}
