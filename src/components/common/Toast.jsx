import React from 'react';
import { CheckCircle2, AlertTriangle, X } from 'lucide-react';

export default function Toast({ toast, onDismiss }) {
  if (!toast) return null;

  const isError = toast.type === 'error';

  return (
    <div className="fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3 rounded-xl border border-[#E8DFD1] bg-[#FFFDF9] px-4 py-3 shadow-xl">
      {isError ? (
        <AlertTriangle className="h-5 w-5 shrink-0 text-[#760517]" />
      ) : (
        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
      )}
      <p className="text-xs font-semibold text-[#2B2B2A]">{toast.msg}</p>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className="ml-1 rounded-lg p-1 text-[#595957] hover:bg-[#FAF7F2]"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}
